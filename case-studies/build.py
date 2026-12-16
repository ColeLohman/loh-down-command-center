"""Build the reading views from the three reviewed Markdown sources."""
from pathlib import Path
from html import escape
import markdown

HERE = Path(__file__).resolve().parent
ARTICLES = [
    ("who-tests-the-tests", "Test isolation", "Two decisions I never made turned up in my investment history. How could I prove the cleanup removed only those two?", "agent-evaluation-framework"),
    ("agent-coordinator", "Agent coordination", "I was the link between every conversation. Eventually, keeping track of the assignments became a job of its own.", "agentic-council"),
    ("refreshing-the-data", "Data integrity", "The dashboard said two o’clock. The last confirmed read was at one. Which time belonged next to my account balance?", "portfolio-analytics-engine"),
]
BASE = "https://github.com/ColeLohman/"
HOME = "https://colelohman.github.io/loh-down-command-center/case-studies/"


def diagram(i):
    if i == 2:
        return """<figure><figcaption>Try it / Three fictional events</figcaption>
<div class="timeline"><button aria-pressed="false">12:00 · Read A</button><button aria-pressed="false">1:00 · Read B</button><button aria-pressed="true">2:00 · Replay A</button></div>
<div class="clocks" aria-live="polite"><div>Processed at<b id="processed">2:00</b></div><div>Last confirmed read<b id="confirmed">1:00</b></div></div>
<p id="why">A was already seen. Processing it again does not make it a new read.</p></figure>"""
    if i == 0:
        return """<figure><figcaption>Write paths / Before and after isolation</figcaption>
<div class="flow danger"><span>Before</span><b>Test decision</b><i>→</i><b>Real history</b></div>
<div class="flow"><span>After</span><b>Test decision</b><i>→</i><b>Temporary store</b></div>
<div class="flow"><span>Unchanged</span><b>My decision</b><i>→</i><b>Real history</b></div>
<p>The test still checks that a decision was saved. Its destination is now isolated.</p></figure>"""
    return """<figure><figcaption>Division of work / An earnings release</figcaption>
<div class="flow"><span>Before</span><b>Separate agents</b><i>→</i><b>I relay every update</b></div>
<div class="hub">Coordinator · route a reviewed source and a question</div>
<div class="branches"><div><b>Model builder</b>What changed?</div><div><b>Portfolio manager</b>Does it matter?</div><div><b>Publishing</b>What can I explain?</div></div>
<p>One source, three separate judgments. I keep the investment decision.</p></figure>"""


def page(title, body, script=False):
    js = '<script src="timeline.js" defer></script>' if script else ""
    return f"""<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{escape(title)} | The Loh-Down</title><link rel="stylesheet" href="notes.css">{js}</head>
<body><header><nav><a href="index.html">The Loh-Down <em>/</em> Engineering Notes</a>
<a href="../index.html">Command Center ↗</a></nav></header>
<main>{body}</main><footer>Written by Cole · The Loh-Down <a href="{BASE}">All six projects ↗</a></footer></body></html>
"""


def build():
    cards, links, pages = [], [], {}
    for i, (slug, topic, intro, repo) in enumerate(ARTICLES):
        title, body = (HERE/(slug+".md")).read_text().strip().split("\n",1)
        title = title.removeprefix("# ")
        subtitle, copy = body.strip().split("\n\n",1)
        cards.append(f'<a class="card" href="{slug}.html"><small>0{i+1} / {topic}</small><h2>{title}</h2><p>{intro}</p><strong>Read the note →</strong></a>')
        links.append(f"- [{title}]({HOME}{slug}.html) · [Markdown]({slug}.md)")
        html = markdown.markdown(copy, extensions=["tables"])
        insert_at = html.index("<h2>") if i < 2 else html.index("</table>")+8
        nxt = ARTICLES[(i+1)%len(ARTICLES)]
        text = f"""<article><small>0{i+1} / {topic}</small><h1>{title}</h1><p class="deck">{subtitle.strip('*')}</p>
{html[:insert_at]}{diagram(i)}{html[insert_at:]}
<aside>Related public demonstration, not the private implementation:
<a href="{BASE}{repo}">{repo}</a></aside>
<a class="next" href="{nxt[0]}.html">Next: {nxt[1]} →</a></article>"""
        pages[slug+".html"] = page(title,text,i==2)
    pages["index.html"] = page("Engineering Notes", """<section class="lead"><small>Cobra Investments / Field notes</small>
<h1>Engineering Notes</h1><p>What I learned building an investment office with a team of AI agents. Three things I had to rethink along the way.</p></section>"""+"".join(cards))
    pages["README.md"] = "# Engineering Notes\n\n" + "\n".join(links) + "\n\nEdit the Markdown sources, then run `python3 case-studies/build.py` with Markdown 3.8.2 installed. The illustrations use HTML and CSS. The clock example runs in the browser with fictional events only.\n"
    return pages


if __name__ == "__main__":
    for name, content in build().items():
        (HERE/name).write_text(content)
