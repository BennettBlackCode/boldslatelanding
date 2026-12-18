# Bold Slate · Round 04

## Preview and editing

Run `python3 -B build.py` with Python 3.9+ to refresh the secondary pages. From this directory, run `node preview.mjs` with Node.js 22+ and open <http://127.0.0.1:8744/>. This preview uses test verification and never sends email.

- Edit the homepage, common header, closing section and footer in `index.html`. Edit the other page templates in `build.py`. All nested index files are generated.
- The six industry pages use `content/industries.py`. Each references a blog post by its filename without the extension.
- Add an article by copying a file in `content/posts/`. The first line is the title, the second is the topic, illustration and ISO date separated by a space on either side of a pipe, and the third is the summary. Available illustration keys are `portfolio`, `flight`, `signal` and `handoff`. Use blank lines between paragraphs, second-level headings, lists and quotes. The template creates the reading time, contents and related articles. The newest article leads the index, with the first 100 days article taking priority on a tie.
- Bennett Black is the default article author. Review article dates and bylines when editing. Keep the privacy and terms notices in `content/` consistent with the site. Careers currently lists no openings.
- Run `python3 -B package.py` to rebuild and export into the parent folder. Extract `Bold-Slate-04-site.zip` and open `index.html` for offline review. The separate `Bold-Slate-04.html` embeds the homepage assets and links to the adjacent `Bold-Slate-04-site/` directory. The editable version with the local server and templates is in `Bold-Slate-04-source.zip`.

## Preview behavior

The loopback server supplies Cloudflare's public test keys and checks the dummy token with Siteverify. It discards the inquiry and sends no email. Run the preview while online for that last step. The rest of the page and the illustrations are self-contained.

## Production

The Next.js app at the repository root serves the site on [www.boldslate.com](https://www.boldslate.com/). After editing, regenerate the secondary pages with the Python command above and commit the resulting HTML alongside the source. Both `npm run dev` and `npm run build` run `scripts/prepare-site.mjs` to stage browser assets, canonical URLs and static documents. Preview files keep their noindex tag. Vercel builds production from the main branch of boldslatelanding.

The form uses `/api/contact` on the same domain. Vercel production needs `TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY`, `INQUIRY_DELIVERY_URL` and `INQUIRY_DELIVERY_TOKEN`. The server verifies the host and Turnstile action before calling the Bold Slate email Worker at its `/deliver` path. The Worker sends to contact@boldslate.com and sets Reply-To to the visitor's address.

Cloudflare deploys separately from the website. The deployed Worker source and binding configuration are in `inquiries/` at the repository root. Preserve the matching `INQUIRY_DELIVERY_TOKEN` Worker secret when updating it. The sending domain is inquiries.boldslate.com. Run `npm test` from the repository root with Node 22.18+ for local verification and simulated email tests.

Cloudflare provides [test keys](https://developers.cloudflare.com/turnstile/troubleshooting/testing/) and documents [server validation](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/). Font licenses are in the assets folder.

## Platform marks and founder metrics

The five local SVGs pair monochrome symbols and wordmarks from [Lobe Icons](https://github.com/lobehub/lobe-icons) 1.107.0. See `assets/LobeIcons-LICENSE.txt`. These identify tools only. Confirm which platforms are in use before launch.

The December 2026 figures refer to Bennett Black’s software products. The [1ClickWebsite homepage](https://www.1clickwebsite.ai/) reports 5,000+ websites generated. The 600+ figure rounds down the combined December 15 paying account counts for 1ClickWebsite and Local Prospects. Accounts are counted separately across products. Refresh the date and figures together.
