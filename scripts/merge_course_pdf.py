#!/usr/bin/env python3
"""
Merges the chapter PDFs into one: the whole course, with continuous page numbers.

Called by scripts/build_pdfs.mjs, which renders the pieces (cover with index, chapters
without page numbers) and describes them in <dir>/pieces.json:

  {"out": [paths], "title": ..., "front": "front.pdf",
   "chapters": [{"title", "part", "pdf", "public_url"}, ...]}

Here the pieces are joined, every page gets its number, each chapter gets a bookmark with
its headings below, and the links between chapters (and from the index), which in the
pieces point to the website, jump to the right page of this PDF. Links to anything that is
not in the PDF still open the site.
"""
import json
import sys
from pathlib import Path
from urllib.parse import unquote

from pypdf import PdfReader, PdfWriter
from pypdf.generic import (ArrayObject, DecodedStreamObject, DictionaryObject, Fit, FloatObject,
                           NameObject, NullObject, TextStringObject)

MM = 72 / 25.4
# Advance widths of Times-Roman (1/1000 em), for the characters of «Pagina 12 di 345».
WIDTHS = {**dict.fromkeys("0123456789", 500), " ": 250, "P": 556, "a": 444, "g": 500, "i": 278, "n": 500, "d": 500}


def links(page):
    for annot in page.get("/Annots") or []:
        annot = annot.get_object()
        if annot.get("/Subtype") == "/Link":
            yield annot


def anchors_to_urls(reader: PdfReader, public_url: str) -> None:
    """Links inside a chapter use anchor names, which can repeat in another chapter: give
    them the full address, so that they are resolved like the links between chapters."""
    for page in reader.pages:
        for annot in links(page):
            if "/Dest" in annot and not isinstance(annot["/Dest"], ArrayObject):
                url = f"{public_url}#{str(annot['/Dest']).lstrip('/')}"
                del annot["/Dest"]
                annot[NameObject("/A")] = DictionaryObject({
                    NameObject("/S"): NameObject("/URI"), NameObject("/URI"): TextStringObject(url)})


def add_headings(writer, reader, items, parent, base, depth=1) -> None:
    """The headings of a chapter (two levels) as bookmarks below it."""
    last = None
    for item in items:
        if isinstance(item, list):
            if last is not None and depth < 2:
                add_headings(writer, reader, item, last, base, depth + 1)
            continue
        page = reader.get_destination_page_number(item)
        if page is not None and page >= 0:
            last = writer.add_outline_item(item.title, base + page, parent=parent, is_open=False,
                                           fit=Fit.xyz(top=item.top))


def urls_to_pages(writer: PdfWriter, start: dict, anchors: dict) -> int:
    done = 0
    for page in writer.pages:
        for annot in links(page):
            url, _, name = str((annot.get("/A") or {}).get("/URI", "")).partition("#")
            if url not in start:
                continue
            n, top = anchors.get((url, unquote(name)), (start[url], None))
            del annot["/A"]
            annot[NameObject("/Dest")] = ArrayObject([
                writer.pages[n].indirect_reference, NameObject("/XYZ"), NullObject(),
                NullObject() if top is None else FloatObject(top), NullObject()])
            done += 1
    return done


def number_pages(writer: PdfWriter) -> None:
    """«Pagina N di M» on the right of the footer, where each chapter PDF has its own count."""
    font = writer._add_object(DictionaryObject({
        NameObject("/Type"): NameObject("/Font"), NameObject("/Subtype"): NameObject("/Type1"),
        NameObject("/BaseFont"): NameObject("/Times-Roman")}))

    def stream(code: str):
        s = DecodedStreamObject()
        s.set_data(code.encode())
        return writer._add_object(s)

    opening, size, total = stream("q\n"), 7, len(writer.pages)
    for n, page in enumerate(writer.pages, 1):
        if n == 1:                      # the cover
            continue
        text = f"Pagina {n} di {total}"
        x = float(page.mediabox.width) - 15 * MM - sum(WIDTHS[c] for c in text) * size / 1000
        old = page["/Contents"]
        old = list(old) if isinstance(old, ArrayObject) else [page.raw_get("/Contents")]
        page[NameObject("/Contents")] = ArrayObject([opening, *old, stream(
            f"\nQ q 0.4 g BT /PsiNum {size} Tf {x:.2f} {NUMBER_Y:.2f} Td ({text}) Tj ET Q\n")])
        fonts = page["/Resources"].get_object().setdefault(NameObject("/Font"), DictionaryObject())
        fonts.get_object()[NameObject("/PsiNum")] = font


NUMBER_Y = 11.2 * MM                    # the baseline of the footer written by build_pdfs.mjs


def main(folder: Path) -> int:
    job = json.loads((folder / "pieces.json").read_text(encoding="utf-8"))
    writer = PdfWriter()
    writer.append(PdfReader(folder / job["front"]), import_outline=False)
    writer.add_outline_item("Copertina e indice", 0)

    start: dict[str, int] = {}                          # address of a chapter -> its first page
    anchors: dict[tuple[str, str], tuple] = {}          # (address, anchor) -> (page, height)
    part = parent = None
    for ch in job["chapters"]:
        reader = PdfReader(folder / ch["pdf"])
        base = start[ch["public_url"]] = len(writer.pages)
        for name, dest in reader.named_destinations.items():
            page = reader.get_destination_page_number(dest)
            if page is not None and page >= 0:
                anchors[ch["public_url"], unquote(name.lstrip("/"))] = (base + page, dest.top)
        anchors_to_urls(reader, ch["public_url"])
        writer.append(reader, import_outline=False)
        if ch["part"] != part:
            part = ch["part"]
            parent = writer.add_outline_item(part, base, is_open=True)
        chapter = writer.add_outline_item(ch["title"], base, parent=parent, is_open=False)
        # the only first-level heading is the title of the chapter: its headings are one level below
        top = reader.outline
        nested = [x for x in top if isinstance(x, list)]
        add_headings(writer, reader, nested[0] if len(nested) == 1 else top, chapter, base)

    jumps = urls_to_pages(writer, start, anchors)
    number_pages(writer)
    writer.root_object.pop("/Dests", None)
    writer.add_metadata({"/Title": job["title"], "/Subject": "Dispense del corso", "/Producer": "pypdf"})
    writer.page_mode = "/UseOutlines"
    writer.compress_identical_objects(remove_identicals=True, remove_orphans=True)
    for out in job["out"]:
        Path(out).parent.mkdir(parents=True, exist_ok=True)
        writer.write(out)
    print(f"{len(writer.pages)} pagine, {len(job['chapters'])} capitoli, {jumps} link interni")
    return 0


if __name__ == "__main__":
    sys.exit(main(Path(sys.argv[1])))
