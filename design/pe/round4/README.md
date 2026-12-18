# Bold Slate · Round 04

## Preview and editing

Run `python3 -B build.py` with Python 3.9+ to refresh the secondary pages. From this directory, run `node preview.mjs` with Node.js 22+ and open <http://127.0.0.1:8744/>. Only the local preview server supports the verification step.

- Edit the homepage, common header, closing section and footer in `index.html`. Edit the other page templates in `build.py`. All nested index files are generated.
- The six industry pages use `content/industries.py`. Each references a blog post by its filename without the extension.
- Add an article by copying a file in `content/posts/`. The first line is the title, the second is the topic, illustration and ISO date separated by a space on either side of a pipe, and the third is the summary. Available illustration keys are `portfolio`, `flight`, `signal` and `handoff`. Use blank lines between paragraphs, second-level headings, lists and quotes. The template creates the reading time, contents and related articles. The newest article leads the index, with the first 100 days article taking priority on a tie.
- Bennett Black is the default article author. Review the four sample articles, dates and bylines before publishing. Check the privacy and terms drafts in `content/` against the final business and site practices. Careers currently lists no openings.
- Run `python3 -B package.py` to rebuild and export into the parent folder. Extract `Bold-Slate-04-site.zip` and open `index.html` for offline review. The separate `Bold-Slate-04.html` embeds the homepage assets and links to the adjacent `Bold-Slate-04-site/` directory. The editable version with the local server and templates is in `Bold-Slate-04-source.zip`.

## Preview behavior

The loopback server supplies Cloudflare's public test keys and checks the dummy token with Siteverify. It discards the inquiry and sends no email. Run the preview while online for that last step. The rest of the page and the illustrations are self-contained.

## Connecting the form later

- Serve the root and generated index files, both CSS files, the four browser scripts and `assets/` from the domain root. Keep server code outside the static root. The prototype is marked noindex.
- Route GET and POST on `/api/contact` to the Worker handler in `contact.mjs`. Its default export also supports a static `ASSETS` binding.
- Use a production Turnstile widget for the approved hostnames. Supply `TURNSTILE_SITE_KEY` and the server secret `TURNSTILE_SECRET_KEY`. The handler checks the hostname and the `conversation` action. Never deploy the preview server.
- Bind Cloudflare Email Sending as `EMAIL`, and set a verified `CONTACT_FROM` address and the approved `CONTACT_TO` inbox. Test delivery to an authorized inbox before launch. The prototype uses contact@boldslate.com as the visible email link.

Cloudflare provides [test keys](https://developers.cloudflare.com/turnstile/troubleshooting/testing/) and documents [server validation](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/). Font licenses are in the assets folder.

## Platform marks and founder metrics

The five local SVGs pair monochrome symbols and wordmarks from [Lobe Icons](https://github.com/lobehub/lobe-icons) 1.107.0. See `assets/LobeIcons-LICENSE.txt`. These identify tools only. Confirm which platforms are in use before launch.

The December 2026 figures refer to Bennett Black’s software products. The [1ClickWebsite homepage](https://www.1clickwebsite.ai/) reports 5,000+ websites generated. The 600+ figure rounds down the combined December 15 paying account counts for 1ClickWebsite and Local Prospects. Accounts are counted separately across products. Refresh the date and figures together.
