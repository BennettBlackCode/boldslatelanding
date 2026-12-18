"""Generate the secondary pages from the approved homepage shell and local content."""
from datetime import date
from html import escape
from pathlib import Path
import math
import re

from content.industries import industries

ROOT = Path(__file__).resolve().parent
HOME = (ROOT / 'index.html').read_text()
CONTENT = ROOT / 'content'
HEAD, rest = HOME.split('<main>', 1)
closing = '<section class="ruled closing navy"'
CLOSING = closing + rest.split(closing, 1)[1].split('</main>', 1)[0]
TAIL = HOME[HOME.index('</main>'):]
CTA = re.search(r'<button class="action" data-start>.*?</button>', HEAD).group()
HATCH = '<div class="hatch ruled" aria-hidden="true"></div>'
AUSTIN = re.search(r'<svg class="austin .*?</svg>', HOME).group()
FOUNDER = re.search(r'<figure class="founder">.*?</figure>', HOME, re.S).group()
TRACK = re.search(r'<figure class="track-record .*?</figure>', HOME, re.S).group()
ARROW = '<svg aria-hidden="true"><use href="#arrow"/></svg>'
PAGES = {}


def link(href, label, back=False):
    return f'<a class="page-link{" back-link" if back else ""}" href="{href}">{escape(label)}{ARROW}</a>'


def page(path, title, description, body, *, section=None, industry='', cta=True):
    prefix = '../' * len(path.split('/'))
    html = HEAD + '<main>\n' + body + (CLOSING if cta else '') + TAIL
    html = re.sub(r'<title>.*?</title>', f'<title>{escape(title)} — Bold Slate</title>', html)
    html = re.sub(r'<meta name="description".*?>',
                  f'<meta name="description" content="{escape(description)}">', html)
    html = html.replace('<body id="top">', f'<body id="top" class="inner-page" data-industry="{escape(industry)}">')
    html = html.replace('href="#top" class="brand"', 'href="/" class="brand"')
    html = html.replace('class="brand" href="#top"', 'class="brand" href="/"')
    html = re.sub(r'href="#(approach|faq|capabilities)"', r'href="/#\1"', html)
    if section=='blog' and path!='blog':
        html = html.replace('</title>', '</title>\n<meta name="author" content="Bennett Black">')
    if section:
        destination = path if section=='industries' else section
        current = 'page' if destination==path else 'true'
        html = html.replace(f'href="/{destination}/"', f'aria-current="{current}" href="/{destination}/"', 1)
    if 'data-cover' in body:
        html = html.replace('<script src="page.js">', '<script src="covers.js"></script>\n<script src="page.js">')
    html = re.sub(r'(?:src|href)="(?:assets/|style.css|pages.css|[a-z]+\.js)', lambda m: m[0].replace('"','"'+prefix), html)
    PAGES[path+'/index.html'] = html


def building(i):
    return f'<div class="edifice" data-district="{i}" aria-hidden="true"></div>'


def cover(post):
    return f'''<div class="cover-plate"><svg class="cover-art"
      viewBox="0 0 640 492" aria-hidden="true" data-cover="{post['cover']}"></svg></div>'''


def rich(text):
    return re.sub(r'\[([^\]]+)\]\(((?:https://|mailto:|/)[^ )]+)\)', r'<a href="\2">\1</a>', escape(text))


def read_content(path):
    title, summary, content = path.read_text().strip().split('\n', 2)
    meta = dict(title=title.removeprefix('# '), slug=path.stem)
    if path.parent.name == 'posts':
        topic, image, published = summary.split(' | ')
        summary, content = content.split('\n', 1)
        meta.update(topic=topic, cover=image, date=date.fromisoformat(published),
                    minutes=max(1, math.ceil(len(content.split())/210)))
    meta.update(summary=summary, content=content.strip())
    return meta


def reading(item, legal=False):
    parts, links = [], []
    for block in item['content'].split('\n\n'):
        if block.startswith('## '):
            text = block[3:].strip()
            anchor = re.sub('[^a-z0-9]+', '-', text.lower()).strip('-')
            links.append(f'<li><a href="#{anchor}">{escape(text)}</a></li>')
            parts.append(f'<h2 id="{anchor}">{escape(text)}</h2>')
        elif block.startswith('- '):
            parts.append('<ul>'+''.join('<li>'+rich(row[2:])+'</li>' for row in block.splitlines())+'</ul>')
        elif block.startswith('> '):
            parts.append('<blockquote>'+rich(block[2:])+'</blockquote>')
        else:
            parts.append('<p>'+rich(block)+'</p>')
    return f'''
    <div class="reading">
     <aside class="contents">
      <details open><summary>On this page</summary>
       <ol>{''.join(links)}</ol>
      </details>
     </aside>
     <div class="prose">{''.join(parts)}
      {link('/blog/', 'All articles', True) if not legal else link('/terms/', 'Website terms') if item['slug']=='privacy' else link('/privacy/', 'Privacy policy')}
     </div>
    </div>'''


def stamp(post):
    day = post['date']
    return f'<time datetime="{day.isoformat()}">{day.strftime("%b")} {day.day}, {day.year}</time><span>{post["minutes"]} min read</span>'


def post_card(post, feature=False):
    tag = 'h2' if feature else 'h3'
    return f'''<a class="post-card{' feature-post' if feature else ''}" href="/blog/{post['slug']}/">
      {cover(post)}
      <div class="post-teaser">
       <span class="eyeline">{escape(post['topic'])}</span>
       <{tag}>{escape(post['title'])}</{tag}>
       <p>{escape(post['summary'])}</p>
       <div class="post-meta">{stamp(post)}{ARROW}</div>
      </div>
     </a>'''


def more_posts(label, posts):
    return f'''<section class="ruled recommendations"><h2>{label}<span>.</span></h2>
      <div class="post-grid">{''.join(post_card(p) for p in posts)}</div></section>'''


def blog(posts):
    headline = 'Practical notes on AI implementation for operating partners and the teams running portfolio companies.'
    body = f'''<section class="intro-page"><h1>Blog<span>.</span></h1><p>{headline}</p></section>
        <section class="ruled featured" aria-label="Featured article">{post_card(posts[0], True)}</section>'''
    if len(posts)>1:
        body += more_posts('More articles', posts[1:])
    page('blog','Blog',headline,body,section='blog')
    for post in posts:
        article = f'''<article>
         <div class="article-head split-intro">
          <div>{link('/blog/','Back to blog',True)}
           <h1>{escape(post['title'])}</h1>
           <p>{escape(post['summary'])}</p>
           <div class="byline">
            <img src="assets/bennettblack.jpg" alt="" width="48" height="48">
            <div><a rel="author" href="/about/">Bennett Black</a><div class="post-meta">{stamp(post)}</div></div>
           </div>
          </div>
          {cover(post)}
         </div>
         {HATCH}{reading(post)}
        </article>'''
        others = [p for p in posts if p != post]
        if others:
            article += more_posts('Related articles', others[:3])
        page('blog/'+post['slug'], post['title'], post['summary'], article,section='blog')


def industry_card(entry):
    return f'''<a class="industry-card" href="/industries/{entry['slug']}/">
       {building(entry['building'])}
       <h2>{entry['name']}{ARROW}</h2>
       <p>{entry['intro']}</p>
    </a>'''


def industry_pages(posts):
    headline = 'Explore where AI can take recurring work off your team’s plate, from the first sales call to the monthly close.'
    body = f'''<section class="intro-page"><h1>Industries<span>.</span></h1><p>{headline}</p></section>
        {HATCH}<section class="industry-grid" aria-label="Industries we serve">
         {''.join(map(industry_card,industries))}
        </section>
        <div class="other-industries ruled"><h2>Working in another industry?</h2>
         <p>Tell us what slows the team down. We can start with one task and the tools you already use.</p>
         {CTA}</div>'''
    page('industries','Industries',headline,body,section='industries',cta=False)
    for entry in industries:
        name=entry['name']
        notes = ''.join(f'<div><span class="eyeline">0{i}</span><h3>{heading}</h3><p>{copy}</p></div>'
                        for i,(heading,copy) in enumerate(entry['work'],1))
        steps = ''.join(f'<div><dt>{label}</dt><dd>{entry[key]}</dd></div>' for label,key in
                        [('Trigger','trigger'),('Automation','decision'),('Human review','review'),('What to measure','metric')])
        post = posts[entry['post']]
        body = f'''<section class="industry-head split-intro">
         <div>{link('/industries/','All industries',True)}
         <h1>AI for {name.lower()}<span>.</span></h1>
         <p>{entry['intro']}</p>{CTA}</div>
         {building(entry['building'])}
        </section>
        {HATCH}
        <section class="possibilities">
         <h2>Where we’d start<span>.</span></h2>
         <div class="opportunities">{notes}</div>
        </section>
        <section class="example-section ruled">
         <div><div class="eyeline">Example workflow</div><h2>{entry['example']}</h2></div>
         <dl>{steps}</dl>
        </section>
        <div class="related-guide ruled"><span class="eyeline">From the blog</span>
          {link('/blog/'+post['slug']+'/',post['title'])}</div>'''
        page('industries/'+entry['slug'], 'AI for '+name.lower(),entry['intro'],body,
             section='industries',industry=name)

def company_pages():
    summary='We build AI workflows for private equity firms and the people running their portfolio companies.'
    body=f'''<section class="split-intro about-head">
       <div><div class="eyeline">Austin, Texas</div>
        <h1>About Bold Slate<span>.</span></h1><p>{summary}</p>{FOUNDER}
       </div>
       <div class="river-panel">{AUSTIN}</div>
      </section>
      {HATCH}
      <section class="company-story">
       <h2>It started in a marketing agency<span>.</span></h2>
       <div class="prose">
        <p>Before Bold Slate, Bennett Black ran a marketing agency. Every new client meant a familiar set of jobs. Research the business. Gather the copy. Build the website. Get it ready for review.</p>
        <p>He started helping other agencies speed up website production. Two of the most repetitive parts of agency work went on to become software products. <a href="https://www.1clickwebsite.ai/">1ClickWebsite</a> turns a brief into an editable website. <a href="https://localprospects.ai/">Local Prospects</a> helps teams find and research businesses.</p>
        <p>That experience shapes how we work today. We sit with the team doing the job, follow a real example through their systems and build around the decisions they need to keep.</p>
       </div>
      </section>
      {TRACK}
      <section class="company-story ruled">
       <h2>One company at a time<span>.</span></h2>
       <div class="prose">
        <p>An operating partner might see the same delay across several businesses. The cause can be different in each one. We start with a single team and agree on how we’ll measure the change before we build.</p>
        <p>The team gets the working system, training and a way to handle exceptions. The operating partner gets a clear account of what changed and what it would take to repeat the work elsewhere.</p>
        {link('/industries/','Explore our industries')}
       </div>
      </section>'''
    page('about','About',summary,body,section='about')
    body=f'''<section class="split-intro careers-head">
       <div><div class="eyeline">Bold Slate · Austin, Texas</div>
        <h1>Careers<span>.</span></h1>
        <p>We work directly with operators to understand where work gets stuck, then build software that takes those tasks off their plate.</p>
        {link('/about/','Get to know Bold Slate')}
       </div>
       {building(5)}
      </section>
      {HATCH}
      <section class="openings company-story">
       <h2>Open roles<span>.</span></h2>
       <div class="prose">
        <h3>We have no open roles right now.</h3>
        <p>When we’re hiring, we’ll share the role, location and how to apply on this page.</p>
        {link('/blog/','Read about our work')}
       </div>
      </section>'''
    page('careers','Careers','Explore careers at Bold Slate in Austin, Texas. There are currently no open roles.',body,cta=False)
    for name in ['privacy','terms']:
        doc=read_content(CONTENT/(name+'.md'))
        body=f'''<article>
         <div class="intro-page legal-intro">
          <div class="eyeline">Updated December 17, 2026</div>
          <h1>{doc['title']}<span>.</span></h1>
          <p>{doc['summary']}</p>
         </div>
         {HATCH}{reading(doc,True)}
        </article>'''
        page(name,doc['title'],doc['summary'],body,cta=False)


def build():
    files=sorted((CONTENT/'posts').glob('*.md'))
    posts=sorted(map(read_content,files),key=lambda p:(p['date'],p['slug']=='first-100-days'),reverse=True)
    blog(posts)
    industry_pages({p['slug']:p for p in posts})
    company_pages()
    for path,html in PAGES.items():
        output=ROOT/path
        output.parent.mkdir(exist_ok=True,parents=True)
        output.write_text(html)
    return list(PAGES)


if __name__=='__main__':
    print(f'Built {len(build())} pages plus the homepage.')
