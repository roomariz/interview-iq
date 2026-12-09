import { test, expect } from "@playwright/test";
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { manifest } from "../lib/docs/manifest";
import { isProduction, productionOrigin } from "../lib/indexing";

const root=resolve(process.env.DOCS_EVIDENCE_ROOT || "../.verification-local/release-readiness");
test("short reflow viewports retain readable content beyond the header",async({page})=>{
  for(const height of [197,256]){
    await page.setViewportSize({width:320,height});
    await page.goto("/docs");
    await expect(page.locator(".docs-header")).toHaveCSS("position","static");
    await page.locator(".docs-prose p").first().scrollIntoViewIfNeeded();
    expect(await page.locator(".docs-header").evaluate(e=>e.getBoundingClientRect().bottom)).toBeLessThan(0);
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
    await page.getByRole("button",{name:/Search docs/}).click();
    await expect(page.getByRole("dialog",{name:"Search documentation"})).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("button",{name:/Search docs/})).toBeFocused();
  }
});

test("homepage arrow contrast is measurable in both actual themes",async({page})=>{
  mkdirSync(root,{recursive:true});const rows=[];
  for(const theme of ["light","dark"]){
    await page.goto("/docs");await page.getByLabel("Documentation theme").selectOption(theme);
    const values=await page.locator(".docs-start a").evaluateAll(links=>links.map(link=>{
      const style=getComputedStyle(link);
      let node:Element|null=link,background="";
      while(node){const value=getComputedStyle(node).backgroundColor;if(value!=="transparent"&&value!=="rgba(0, 0, 0, 0)"){background=value;break;}node=node.parentElement;}
      const luminance=(value:string)=>{const c=value.match(/[\d.]+/g)!.slice(0,3).map(Number).map(v=>v/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return c[0]*.2126+c[1]*.7152+c[2]*.0722;};
      const a=luminance(style.color),b=luminance(background);
      return {text:link.textContent,foreground:style.color,background,ratio:(Math.max(a,b)+.05)/(Math.min(a,b)+.05)};
    }));
    rows.push({theme,values});writeFileSync(`${root}/homepage-contrast.json`,JSON.stringify(rows,null,2));
    for(const value of values)expect(value.ratio).toBeGreaterThanOrEqual(4.5);
  }
});

test("all approved routes have unique SEO metadata and environment-specific indexing",async({request})=>{
  const rows=[];const titles=new Set<string>();
  for(const entry of manifest){
    const url=`/docs${entry.slug?`/${entry.slug}`:""}`,response=await request.get(url),html=await response.text();
    expect(response.status()).toBe(200);const title=html.match(/<title>([^<]+)<\/title>/)![1];
    expect(titles.has(title)).toBe(false);titles.add(title);
    expect(html).toContain('name="description"');
    expect(html.includes('name="robots" content="noindex')).toBe(!isProduction());
    if(isProduction())expect(html).toContain(`rel="canonical" href="${productionOrigin}${url}"`);
    else expect(html).not.toContain('rel="canonical"');
    rows.push({url,title,description:entry.description,noindex:!isProduction(),canonical:isProduction()?productionOrigin+url:null});
  }
  writeFileSync(`${root}/seo-routes.json`,JSON.stringify(rows,null,2));
});
