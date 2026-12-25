# Seoul Index

[Try the live demo](https://callmeheinhtet.github.io/seoul-index/)

A static, independent search prototype for four Gangnam Beauty Guide articles. The site’s homepage linked “DES” to a long guide. Its full-name search result led to a separate short definition. [The short listing](https://gangnambeautyguide.com/en/procedures/double-eyelid-surgery/) and [the full guide](https://gangnambeautyguide.com/en/procedures/des/) show the difference. This demo groups the two names under the longer guide and keeps revision articles separate.

## Run locally

From this folder run `python -m http.server 4187 --bind 127.0.0.1 --directory docs` and open [the preview](http://127.0.0.1:4187/). Only the contents of `docs` are needed for hosting.

## Verify

Run `node --test` with Node 22 or newer. The tests check every name in the list, spacing, Unicode input, ambiguous revisions and unrelated words.

| Search | Result |
| --- | --- |
| double eyelid, DES, 쌍꺼풀 수술 | [DES](https://gangnambeautyguide.com/en/procedures/des/) |
| DES revision, 쌍꺼풀 재수술 | [DES Revision](https://gangnambeautyguide.com/en/procedures/des-revision/) |
| nose job, 코성형 | [Rhinoplasty](https://gangnambeautyguide.com/en/procedures/rhinoplasty/) |
| revision nose job, 코 재수술 | [Revision Rhinoplasty](https://gangnambeautyguide.com/en/procedures/rhinoplasty-revision/) |
| revision, 재수술 | Both revision articles |
| polynucleotides | No matches in this demo |

Codex helped build and test the lookup. The app runs the curated list in the browser. It sends no search queries to a server. Opening an external guide navigates to the publisher’s site. This is a limited vocabulary lookup with no clinical recommendations or free-text translation.

DM Sans and Fraunces are bundled locally with their font licenses.
