import { cache } from "react";
import { loadCatalogue } from "./content";
import { manifest } from "./manifest";

// Reuse validation and parsing within a render; CLI publication gates remain fresh.
export const getCatalogue = cache(() => loadCatalogue(manifest));
