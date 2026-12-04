"""Check compiled public assets without disclosing any private inputs."""

import json
from pathlib import Path
import sys

MARKERS = (b"BACKEND_API_SECRET", b"BACKEND_VISITOR_SIGNING_KEY", b"BACKEND_PROTECTION_BYPASS_SECRET",
           b"UPSTASH_REDIS_REST_TOKEN")


def check(directory, values):
    assets = [path for path in directory.rglob("*") if path.is_file()]
    if not assets:
        raise ValueError("missing_public_assets")
    forbidden = [*MARKERS, *(value.encode() for value in values if value)]
    for path in assets:
        content = path.read_bytes()
        if any(value in content for value in forbidden):
            raise ValueError("private_configuration_in_public_assets")
    return len(assets)


if __name__ == "__main__":
    inputs = json.load(sys.stdin)
    try:
        count = check(Path(sys.argv[1]), inputs.values())
        print(json.dumps({"passed": True, "public_assets_scanned": count}))
    except Exception:
        print(json.dumps({"passed": False, "category": "public_asset_privacy"}))
        sys.exit(1)
    finally:
        inputs.clear()
