import unittest
from unittest.mock import patch
from subprocess import CompletedProcess
from discover_com import discover, fetch_pages


def obj(number, body, **extra):
    return dict(id=number, number=number, body=body, updated_at="2026-09-17T19:44:18Z", **extra)


class DiscoveryTests(unittest.TestCase):
    def test_transport_failure_discards_partial_stdout(self):
        with patch("discover_com.subprocess.run", return_value=CompletedProcess([], 1, "[[{}]]", "page failed")):
            with self.assertRaises(RuntimeError):
                fetch_pages("repos/example/repo/issues")

    def test_transport_requires_at_least_one_complete_array_page(self):
        for payload in ("[]", "{}", "[{}]", "[[", "null"):
            with self.subTest(payload=payload), patch("discover_com.subprocess.run", return_value=CompletedProcess([], 0, payload, "")):
                with self.assertRaises(ValueError):
                    fetch_pages("repos/example/repo/issues")
        with patch("discover_com.subprocess.run", return_value=CompletedProcess([], 0, "[[]]", "")):
            self.assertEqual(fetch_pages("repos/example/repo/issues"), [[]])

    def test_zero_comment_issue_on_second_page_is_delivered(self):
        def fetch(route):
            return [[]] if "issues/comments?" in route else [[obj(364, "old")], [obj(365, "CODEX: task", comments=0)]]
        result = discover("markgoodbody-bit/COM", "2026-09-17T19:00:00Z", fetch)
        self.assertEqual(result["surfaces"]["issues"]["objects"][1]["body"], "CODEX: task")
        self.assertEqual(result["surfaces"]["issues"]["pages"], 2)
        self.assertEqual(result["body_read_status"], "NOT_ESTABLISHED")

    def test_closed_and_pr_bodies_are_not_filtered(self):
        seen = []
        def fetch(route):
            seen.append(route)
            return [[]] if "comments?" in route else [[obj(1, "edited closed task", state="closed"), obj(2, "PR task", pull_request={})]]
        result = discover("markgoodbody-bit/COM", "2026-09-17T19:00:00Z", fetch)
        self.assertIn("state=all", seen[0])
        self.assertEqual(len(result["surfaces"]["issues"]["objects"]), 2)
        self.assertIn("18:58:00", result["effective_since"])

    def test_comment_failure_is_partial_not_empty_success(self):
        def fetch(route):
            if "comments?" in route:
                raise RuntimeError("page 2 failed")
            return [[obj(365, "task")]]
        result = discover("markgoodbody-bit/COM", "2026-09-17T19:00:00Z", fetch)
        self.assertEqual(result["status"], "PARTIAL")
        self.assertIn("issues", result["surfaces"])

    def test_missing_body_is_partial(self):
        result = discover("markgoodbody-bit/COM", fetch=lambda _: [[{"id": 365}]])
        self.assertEqual(result["status"], "PARTIAL")

    def test_bootstrap_does_not_claim_closed_history_or_reading(self):
        result = discover("markgoodbody-bit/COM", fetch=lambda _: [[]])
        self.assertEqual(result["closed_history"], "NOT_ESTABLISHED")
        self.assertEqual(result["status"], "DISCOVERY_RETRIEVED_NOT_READ")


class MailboxTests(unittest.TestCase):
    def setUp(self):
        url = "https://api.github.com/repos/example/project/issues/973"
        self.before = obj(973, "opening", url=url, comments=14)
        self.after = self.before.copy()
        self.rows = [obj(n, f"message {n}", issue_url=url, user={"login": "shared"})
                     for n in range(1, 15)]
        self.pages = [self.rows[:10], self.rows[10:]]
        self.delta = list(self.rows)
        self.queries = []
        self.listed = [self.before]

    def scan(self, since="2026-09-17T19:00:00Z", mailboxes=(973,)):
        snapshots = iter([self.before, self.after])

        def fetch(query):
            self.queries.append(query)
            if "/973/comments?" in query:
                return self.pages
            if "/issues/comments?" in query:
                return [self.delta]
            return [self.listed]

        return discover("example/project", since, fetch, mailboxes=mailboxes,
                        issue=lambda _: next(snapshots))

    def test_fourteen_distinct_across_pages_one_account(self):
        result = self.scan(mailboxes=(973, 973))
        self.assertEqual(result["status"], "DISCOVERY_RETRIEVED_NOT_READ")
        check = result["mailboxes"]["973"]
        self.assertEqual((check["pages"], check["distinct"], check["last_id"]), (2, 14, 14))
        self.assertEqual(check["status"], "COUNTS_MATCH_NOT_READ")
        self.assertEqual(result["body_read_status"], "NOT_ESTABLISHED")
        self.assertEqual(len(self.queries), 3)
        self.assertNotIn("since=", self.queries[-1])

    def test_truncation_middle_gap_and_duplicate_are_partial(self):
        for rows in (self.rows[:10], self.rows[:10] + self.rows[11:],
                     self.rows[:10] + self.rows[9:10] + self.rows[11:],
                     self.rows + self.rows[:1]):
            with self.subTest(ids=[r["id"] for r in rows]):
                self.pages = [rows]
                result = self.scan()
                self.assertEqual(result["status"], "PARTIAL")
                self.assertIn("comment IDs", result["error"])
                self.assertEqual(result["mailboxes"]["973"]["returned"], len(rows))

    def test_same_count_same_ids_conflicting_version(self):
        self.delta[3] = dict(self.rows[3], body="a correction")
        self.assertIn("differs from changed comment", self.scan()["error"])

    def test_missed_edit_in_window(self):
        self.delta.pop(0)
        self.assertIn("missing from repository window", self.scan()["error"])

    def test_partial_window_must_not_be_compared_with_lifetime_total(self):
        self.rows[0]["updated_at"] = "2026-09-15T00:00:00Z"
        self.delta.pop(0)
        self.assertEqual(self.scan()["status"], "DISCOVERY_RETRIEVED_NOT_READ")

    def test_changing_snapshot_including_same_count(self):
        for change in (dict(comments=15), dict(updated_at="2026-09-17T20:00:00Z"),
                       dict(body="new opening")):
            self.after = dict(self.before, **change)
            self.assertIn("changed during retrieval", self.scan()["error"])

    def test_changed_issue_missing_from_window(self):
        self.listed = []
        self.assertIn("Changed issue missing", self.scan()["error"])

    def test_older_issue_outside_window(self):
        self.before["updated_at"] = self.after["updated_at"] = "2026-09-15T00:00:00Z"
        self.listed = self.delta = []
        for comment in self.rows:
            comment["updated_at"] = self.before["updated_at"]
        self.assertEqual(self.scan()["status"], "DISCOVERY_RETRIEVED_NOT_READ")

    def test_bad_sources(self):
        for patch in (dict(url="wrong"), dict(comments=None), dict(comments=False)):
            self.after = dict(self.before, **patch)
            self.assertEqual(self.scan()["status"], "PARTIAL")
        self.after = self.before.copy()
        for patch in (dict(issue_url="other"), dict(body=None), dict(id=None)):
            self.pages = [[dict(self.rows[0], **patch)] + self.rows[1:]]
            self.assertEqual(self.scan()["status"], "PARTIAL")

    def test_zero_comments_bootstrap_retains_opening_and_limits(self):
        self.before["comments"] = self.after["comments"] = 0
        self.pages = [[]]
        result = self.scan(None)
        self.assertEqual(result["status"], "DISCOVERY_RETRIEVED_NOT_READ")
        self.assertEqual(result["mailboxes"]["973"]["before"]["body"], "opening")
        self.assertEqual(result["closed_history"], "NOT_ESTABLISHED")
        self.assertNotIn("issues/comments", result["surfaces"])

    def test_missing_pages_or_failed_issue_request(self):
        self.pages = []
        self.assertEqual(self.scan()["status"], "PARTIAL")
        with patch("discover_com.subprocess.run", return_value=CompletedProcess([], 1, "", "denied")):
            result = discover("example/project", fetch=lambda _: [[]], mailboxes=[973])
        self.assertIn("denied", result["error"])
        self.assertEqual(result["status"], "PARTIAL")

    def test_unchecked_identical_stale_views_still_do_not_prove_reading(self):
        self.delta[2] = self.rows[2] = dict(self.rows[2], body="same cached text")
        self.pages = [self.rows]
        self.assertEqual(self.scan()["body_read_status"], "NOT_ESTABLISHED")


if __name__ == "__main__":
    unittest.main()
