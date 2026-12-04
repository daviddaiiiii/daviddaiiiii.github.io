"""Fetch and validate a Google Scholar snapshot before publishing it."""

import argparse
from datetime import datetime, timezone
import json
import os
from pathlib import Path
import re

DEFAULT_SCHOLAR_ID = "2Of6xZUAAAAJ"


def make_snapshot(author, scholar_id):
    if author.get("scholar_id") != scholar_id or not author.get("name"):
        raise ValueError("Google Scholar returned an unexpected profile")

    citedby = author.get("citedby")
    if type(citedby) is not int or citedby < 0:
        raise ValueError("Google Scholar did not return a valid citation total")

    publications = {}
    for paper in author.get("publications", []):
        paper_id = paper.get("author_pub_id")
        count = paper.get("num_citations")
        if not isinstance(paper_id, str) or not paper_id or type(count) is not int or count < 0:
            raise ValueError("Google Scholar returned an incomplete publication")
        publications[paper_id] = paper
    if not publications:
        raise ValueError("Google Scholar returned no publications")

    snapshot = {
        **author,
        "publications": publications,
        "updated": datetime.now(timezone.utc).isoformat(),
    }
    badge = {"schemaVersion": 1, "label": "citations", "message": str(citedby)}
    return snapshot, badge


def main(argv=None, provider=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output-dir", type=Path, default=Path("results"))
    args = parser.parse_args(argv)
    scholar_id = os.environ.get("GOOGLE_SCHOLAR_ID", "").strip() or DEFAULT_SCHOLAR_ID
    if not re.fullmatch(r"[\w-]{12}", scholar_id, flags=re.ASCII):
        raise ValueError("GOOGLE_SCHOLAR_ID is not a valid profile ID")

    if provider is None:
        from scholarly import scholarly
        provider = scholarly
    author = provider.search_author_id(scholar_id)
    author = provider.fill(author, sections=["basics", "indices", "counts", "publications"])
    snapshot, badge = make_snapshot(author, scholar_id)
    payloads = {
        "gs_data.json": json.dumps(snapshot, ensure_ascii=False, allow_nan=False) + "\n",
        "gs_data_shieldsio.json": json.dumps(badge, ensure_ascii=False) + "\n",
    }
    args.output_dir.mkdir(parents=True, exist_ok=True)
    for name, payload in payloads.items():
        (args.output_dir / name).write_text(payload, encoding="utf-8")


if __name__ == "__main__":
    main()
