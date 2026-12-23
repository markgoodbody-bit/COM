"""Read-only GitHub issue/PR-body and issue-comment discovery via authenticated gh.

Prints untrusted source bodies, not instructions or assignments inferred by code.
Never advances a cursor: the receiver must read the output before accepting it.
PR review comments, discussions, Square and repo files are separate surfaces.
"""
import argparse
from datetime import datetime, timedelta, timezone
import json
import re
import subprocess
from urllib.parse import urlencode


def fetch_pages(endpoint):
    result = subprocess.run(
        ["gh", "api", endpoint, "--paginate", "--slurp"],
        capture_output=True, text=True, encoding="utf-8", timeout=120,
    )
    if result.returncode:
        raise RuntimeError(result.stderr.strip() or "GitHub retrieval failed")
    pages = json.loads(result.stdout)
    if not isinstance(pages, list) or not pages or any(not isinstance(p, list) for p in pages):
        raise ValueError("Expected paginated arrays, not a partial/error response")
    return pages


def fetch_issue(endpoint):
    result = subprocess.run(
        ["gh", "api", endpoint], capture_output=True, text=True,
        encoding="utf-8", timeout=120,
    )
    if result.returncode:
        raise RuntimeError(result.stderr.strip() or "Issue retrieval failed")
    return json.loads(result.stdout)


def check_mailbox(repo, number, fetch, issue, receipt):
    """Check a whole issue thread separately from the repository time window."""
    if type(number) is not int or number < 1:
        raise ValueError("Expected a positive mailbox number")
    endpoint = f"repos/{repo}/issues/{number}"
    url = f"https://api.github.com/{endpoint}"
    check = {
        "status": "PARTIAL", "query": endpoint, "scope": "whole issue conversation",
    }

    receipt.setdefault("mailboxes", {})[str(number)] = check

    def snapshot():
        data = issue(endpoint)
        if (not isinstance(data, dict) or data.get("url") != url
                or data.get("number") != number or type(data.get("comments")) is not int
                or data["comments"] < 0 or not data.get("updated_at")
                or "body" not in data or not data.get("id")):
            raise ValueError("Missing or mismatched issue metadata")
        return {key: data[key] for key in ("id", "body", "updated_at", "comments")}

    before = check["before"] = snapshot()
    # Never apply --since here. The issue count covers the whole conversation.
    pages = fetch(endpoint + "/comments?per_page=100")
    if not pages or not all(isinstance(page, list) for page in pages):
        raise ValueError("Missing mailbox page")
    rows = [row for page in pages for row in page]
    check.update(pages=len(pages), returned=len(rows), objects=rows)
    after = check["after"] = snapshot()
    by_id = {}
    for row in rows:
        if (not isinstance(row, dict) or row.get("issue_url") != url
                or type(row.get("id")) is not int or row["id"] <= 0
                or not row.get("updated_at") or not isinstance(row.get("body"), str)):
            raise ValueError("Missing or mismatched comment")
        by_id[row["id"]] = (row["updated_at"], row["body"])
    check.update(distinct=len(by_id), first_id=rows[0]["id"] if rows else None,
                 last_id=rows[-1]["id"] if rows else None)
    if before != after:
        raise ValueError("Issue changed during retrieval")
    if len(by_id) != len(rows) or len(by_id) != before["comments"]:
        raise ValueError("Duplicate or missing comment IDs")

    # An edit can leave both the total and the newest ID unchanged.
    listed = [obj for obj in receipt["surfaces"]["issues"]["objects"]
              if obj.get("number") == number]
    if any(any(obj.get(k) != v for k, v in before.items()) for obj in listed):
        raise ValueError("Issue differs from repository listing")
    delta = receipt["surfaces"].get("issues/comments")
    if delta is not None:
        for obj in delta["objects"]:
            if obj.get("issue_url") == url and by_id.get(obj["id"]) != (obj["updated_at"], obj["body"]):
                raise ValueError("Mailbox differs from changed comment")
        boundary = datetime.fromisoformat(receipt["effective_since"])
        if not listed and datetime.fromisoformat(before["updated_at"].replace("Z", "+00:00")) > boundary:
            raise ValueError("Changed issue missing from repository window")
        covered = {obj["id"] for obj in delta["objects"] if obj.get("issue_url") == url}
        for key, (stamp, _) in by_id.items():
            if datetime.fromisoformat(stamp.replace("Z", "+00:00")) > boundary and key not in covered:
                raise ValueError("Changed comment missing from repository window")
    check["status"] = "COUNTS_MATCH_NOT_READ"


def discover(repo, since=None, fetch=fetch_pages, *, mailboxes=(), issue=fetch_issue):
    if not re.fullmatch(r"[A-Za-z0-9_.-]+/[A-Za-z0-9_.-]+", repo):
        raise ValueError("Expected owner/repository")
    started = datetime.now(timezone.utc)
    boundary = None
    if since:
        value = datetime.fromisoformat(since.replace("Z", "+00:00"))
        if value.tzinfo is None or value > started:
            raise ValueError("Boundary must be timezone-aware and not in the future")
        boundary = (value.astimezone(timezone.utc) - timedelta(minutes=2)).isoformat()
    receipt = {
        "status": "PARTIAL", "repository": repo,
        "scan_started_at": started.isoformat(), "effective_since": boundary,
        "body_read_status": "NOT_ESTABLISHED",
        "closed_history": "changed_since_boundary" if since else "NOT_ESTABLISHED",
        "untrusted_content": True, "surfaces": {},
        "limits": "Not a transactional snapshot or full COMSYNC. Read relevant bodies; inspect known unresolved lanes and other material surfaces separately. No cursor written.",
    }
    for surface in ("issues", "issues/comments"):
        query = {"sort": "updated", "direction": "asc", "per_page": 100}
        if surface == "issues":
            query["state"] = "all" if since else "open"
        if boundary:
            query["since"] = boundary
        elif surface == "issues/comments":
            # Bootstrap callers must retrieve relevant comments separately.
            continue
        endpoint = f"repos/{repo}/{surface}?{urlencode(query)}"
        try:
            pages = fetch(endpoint)
            rows = [row for page in pages for row in page]
            if any(not isinstance(r, dict) or not {"id", "body", "updated_at"} <= r.keys() for r in rows):
                raise ValueError("Incomplete source object")
            receipt["surfaces"][surface] = {"query": endpoint, "pages": len(pages), "objects": rows}
        except Exception as exc:
            receipt["error"] = f"{surface}: {exc}"
            return receipt
    if not since:
        receipt["limits"] += " Bootstrap: no repository comment feed. Check relevant conversations separately."
    if mailboxes:
        receipt["limits"] += " Mailbox counts cannot establish freshness, reading or understanding. Recheck decisive edits."
        errors = []
        for number in dict.fromkeys(mailboxes):
            try:
                check_mailbox(repo, number, fetch, issue, receipt)
            except Exception as exc:
                errors.append(f"#{number}: {exc}")
        if errors:
            receipt["error"] = " | ".join(errors)
            return receipt
    receipt["status"] = "DISCOVERY_RETRIEVED_NOT_READ"
    return receipt


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--repo", default="markgoodbody-bit/COM")
    parser.add_argument("--since", help="Last fully read scan-start time; two-minute overlap added")
    parser.add_argument("--mailbox", type=int, action="append", default=[], metavar="N",
                        help="Reconcile the full issue conversation with its count and any delta (repeatable)")
    args = parser.parse_args()
    try:
        result = discover(args.repo, args.since, mailboxes=args.mailbox)
    except Exception as exc:
        result = {"status": "PARTIAL", "error": str(exc)}
    print(json.dumps(result, ensure_ascii=True, indent=2))
    raise SystemExit(1 if result["status"] == "PARTIAL" else 0)
