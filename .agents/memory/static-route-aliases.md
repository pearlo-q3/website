---
name: Static route aliases
description: How clean URLs are handled by static deployment and the local preview server.
---

Clean URL aliases need entries in both `.replit` static deployment rewrites and the `server.py` preview route map.

**Why:** Static deployment rewrites only take effect after publishing, while the current preview serves through the Python server and ignores those deployment rules.

**How to apply:** When adding or changing a canonical alias, update both route maps and test the URL in preview. The deployment rewrite takes effect on the next publish.
