import json
import re
from pathlib import Path
from docx import Document

doc_path = Path(__file__).resolve().parent / "first-chapters.docx"
output_path = Path(__file__).resolve().parent.parent / "src" / "data" / "firstChapters.json"

doc = Document(doc_path)
chapters = []
current = None


def run_to_html(run):
    text = run.text
    if not text:
        return ""
    if run.italic:
        text = f"<em>{text}</em>"
    if run.bold:
        text = f"<strong>{text}</strong>"
    return text


def clean_html(html: str) -> str:
    # Merge adjacent identical tags caused by Word drop-caps (e.g. M<strong><em>y -> <strong><em>My)
    html = re.sub(r"^([A-Za-z])<strong><em>", r"<strong><em>\1", html)
    html = re.sub(r"</em></strong>\s*<strong><em>", " ", html)
    html = re.sub(r"</strong>\s*<strong>", "", html)
    html = re.sub(r"</em>\s*<em>", "", html)
    return html.strip()


for p in doc.paragraphs:
    raw = p.text.strip()
    if not raw:
        continue

    # Match headings like "1 SAMUEL", "2 LUCINDA", or Heading 1 styles
    heading_match = re.match(r"^(\d+)\s+([A-Z]+)$", raw)
    if p.style.name.startswith("Heading 1") or heading_match:
        if current:
            chapters.append(current)
        if len(chapters) >= 5:
            break

        num = int(heading_match.group(1)) if heading_match else len(chapters) + 1
        pov = heading_match.group(2).title() if heading_match else raw
        current = {
            "number": num,
            "title": f"Chapter {num}",
            "subtitle": pov,
            "paragraphs": [],
        }
    elif current is not None:
        formatted = clean_html("".join(run_to_html(r) for r in p.runs))
        # Detect single-word bold chapter-ending motif (e.g. <strong>HAZE</strong>)
        motif_match = re.fullmatch(r"<strong>([A-Z\s]+)</strong>", formatted)
        if motif_match:
            current["closingWord"] = motif_match.group(1).strip()
        else:
            current["paragraphs"].append(formatted)

if current and len(chapters) < 5:
    chapters.append(current)

output_path.parent.mkdir(parents=True, exist_ok=True)
with open(output_path, "w", encoding="utf-8") as f:
    json.dump(chapters, f, ensure_ascii=False, indent=2)

print(f"Exported {len(chapters)} chapters cleanly.")
