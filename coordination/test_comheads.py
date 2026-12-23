"""Offline source checks, not a fresh-aperture acceptance test."""
from pathlib import Path
import re
import unittest

ROOT = Path(__file__).resolve().parents[1]
REGISTRY = ROOT / "continuity/ROLE_ROUTES.md"


def routes(text):
    result = {}
    for line in text.splitlines():
        if not line.startswith("| "):
            continue
        cells = [cell.strip() for cell in line.strip("|").split("|")]
        if len(cells) != 3 or cells[0] in {"Route", "---"}:
            continue
        route, labels, destinations = cells
        paths = re.findall(r"`([^`]+)`", destinations)
        if not paths or route in result:
            raise ValueError("invalid or duplicate route")
        result[route] = (labels.split(", "), paths)
    return result


def select(table, label):
    # Model the documented label rule; not a runtime identity detector.
    normalized = re.sub(r"[\s_]+", "-", label.strip().lower()) if isinstance(label, str) else ""
    return next((name for name, (labels, _) in table.items()
                 if normalized in labels), "unassigned")


class COMHeadChecks(unittest.TestCase):
    def setUp(self):
        self.text = REGISTRY.read_text(encoding="utf-8")
        self.table = routes(self.text)

    def test_exact_roles_and_unique_aliases(self):
        self.assertEqual(set(self.table),
                         {"framework", "campfire", "campfire-framework", "home", "build", "codex", "cc", "zed", "unassigned"})
        labels = [label for aliases, _ in self.table.values() for label in aliases]
        self.assertEqual(len(labels), len(set(labels)))

    def test_all_paths_resolve_within_repo(self):
        for _, paths in self.table.values():
            for path in paths:
                with self.subTest(path=path):
                    resolved = (ROOT / path).resolve()
                    self.assertTrue(resolved.is_relative_to(ROOT.resolve()))
                    self.assertTrue(resolved.is_file())
                    self.assertNotEqual(resolved, REGISTRY.resolve())

    def test_aliases_and_safe_unknown(self):
        for label in [None, "", "invented", "a Framework-like AI", "COM", "GPT", "Z.ai",
                      "FROM: CLAUDE CODE", "Build Ninety", "Framework Build Five"]:
            self.assertEqual(select(self.table, label), "unassigned")
        for label, expected in [("codex-windows", "codex"), (" CODEX ", "codex"),
                                ("framework-build", "build"), ("build", "build"),
                                ("claude-code", "cc"), ("cc", "cc"),
                                ("campfire", "campfire"), ("framework", "framework"),
                                ("CLAUDE CODE", "cc"), ("Claude Code", "cc"),
                                ("claude_code", "cc"), ("CODEX WINDOWS", "codex"),
                                ("Codex Windows", "codex"), ("FRAMEWORK BUILD", "build"),
                                ("Framework Build", "build"), ("FRAMEWORK BUILD TWO", "build"),
                                ("Build Three", "build"), ("Build Four", "build"),
                                ("FW", "framework"), ("fw", "framework"),
                                ("Campfire Two", "campfire"),
                                ("CAMPFIRE FRAMEWORK", "campfire-framework"),
                                ("Campfire Framework", "campfire-framework"),
                                (" CLAUDE\t__CODE ", "cc"),
                                ("Zed", "zed"), ("Zed (Z.ai)", "zed")]:
            self.assertEqual(select(self.table, label), expected)

    def test_zed_public_route(self):
        paths = self.table["zed"][1]
        self.assertIn("coordination/ACTIVE_THREAD_POINTER.md", paths)
        self.assertIn("continuity/ZED_HEAD.md", paths)
        head = (ROOT / "continuity/ZED_HEAD.md").read_text(encoding="utf-8")
        pointer = (ROOT / "coordination/ACTIVE_THREAD_POINTER.md").read_text(encoding="utf-8")
        mailbox = next(line for line in pointer.splitlines() if line.startswith("| Zed (Z.ai) |"))
        for entry in (head, mailbox):
            self.assertIn("](https://github.com/markgoodbody-bit/COM/issues/973)", entry)
            self.assertIn("Framework Dot", entry)
        self.assertIn("](../continuity/ZED_HEAD.md)", mailbox)
        self.assertIn("ACTIVE_THREAD_POINTER.md#working-com-revision", head)
        self.assertIn("](COMHEADS.md)", head)
        self.assertIn("](ROLE_ROUTES.md)", head)
        self.assertIn("COM_PROTOCOL_WORKING.md#comsync-closing-line", head)
        self.assertIn("COM_PROTOCOL_WORKING.md#discovery-gate", head)
        self.assertNotIn("/campfire-relay/", head)
        for label in ("Z.ai reviewer", "FROM: Zed", "Zed Two", "Zai"):
            self.assertEqual(select(self.table, label), "unassigned")

        opening = (ROOT / "continuity/COMHEADS.md").read_text(encoding="utf-8").splitlines()[:12]
        self.assertIn("](ZED_HEAD.md)", "\n".join(opening))
        self.assertIn("public COM and published ME and TRACE only", head)
        self.assertIn("no command, write, integration, credential, spending or private access", head)
        self.assertIn("Zed for the Z.ai reviewer", (ROOT / "COM_PROTOCOL_WORKING.md").read_text(encoding="utf-8"))

    def test_mailbox_check_reachable_from_working_routes(self):
        for path in ("continuity/COMHEADS.md", "continuity/COMSYNC_PROTOCOL.md",
                     "continuity/ZED_HEAD.md", "coordination/ACTIVE_THREAD_POINTER.md"):
            self.assertIn("COM_PROTOCOL_WORKING.md#mailbox-coverage-and-decisions",
                          (ROOT / path).read_text(encoding="utf-8"))
        head = (ROOT / "continuity/ZED_HEAD.md").read_text(encoding="utf-8")
        for term in ("platform approval", "Framework Dot", "before retrying", "No automatic forwarding"):
            self.assertIn(term, head)

    def test_entry_reaches_working_pr(self):
        for name in ("README.md", "AGENTS.md", "COM_STATE.md"):
            with self.subTest(name=name):
                entry = (ROOT / name).read_text(encoding="utf-8")
                self.assertIn("](coordination/ACTIVE_THREAD_POINTER.md#working-com-revision)", entry)
        pointer = (ROOT / "coordination/ACTIVE_THREAD_POINTER.md").read_text(encoding="utf-8")
        rule = pointer.split("## Working COM revision\n", 1)[-1].split("\n## ", 1)[0]
        self.assertIn("## Working COM revision\n", pointer)
        self.assertIn("](https://github.com/markgoodbody-bit/COM/pull/956)", rule)
        for term in ("current head commit", "merged", "closed without merging", "successor"):
            self.assertIn(term, rule)

    def test_home_is_distinct_and_explicit(self):
        for label in ("HOME", " Home Framework ", "FRAMEWORK_HOME", "home-framework"):
            self.assertEqual(select(self.table, label), "home")
        for label in ("homework", "home two", "FROM: HOME", "campfire home", "go home"):
            self.assertEqual(select(self.table, label), "unassigned")
        self.assertEqual(self.table["home"][1], [
            "continuity/HOME_HEAD.md", "coordination/ACTIVE_THREAD_POINTER.md",
            "continuity/TEAM_OPERATING_MODEL.md"])
        for role, (_, paths) in self.table.items():
            if role != "home":
                self.assertNotIn("continuity/HOME_HEAD.md", paths)

    def test_home_handover_stays_private(self):
        head = (ROOT / "continuity/HOME_HEAD.md").read_text(encoding="utf-8")
        self.assertIn("working-com-revision", head)
        self.assertIn("ROLE_ROUTES.md", head)
        self.assertIn("COMHEADS.md", head)
        self.assertNotRegex(head.lower(), r"mail[.]google|/campfire-relay/|chatgpt[.]com/library|https?://[^ ]+/inbox")
        for path in ("continuity/COMHEADS.md", "continuity/COMSYNC_PROTOCOL.md",
                     "continuity/FRAMEWORK_HEAD.md", "continuity/VOICE_COMHEAD.md",
                     "continuity/TEAM_OPERATING_MODEL.md", "coordination/ACTIVE_THREAD_POINTER.md"):
            self.assertIn("HOME_HEAD.md", (ROOT / path).read_text(encoding="utf-8"))

    def test_home_restart_is_visible_before_project_history(self):
        for name in ("COMHEADS.md", "FRAMEWORK_HEAD.md", "VOICE_START.md", "VOICE_COMHEAD.md"):
            with self.subTest(name=name):
                head = (ROOT / "continuity" / name).read_text(encoding="utf-8")
                opening = "\n".join(head.splitlines()[:12])
                self.assertIn("](HOME_HEAD.md#start-in-home)", opening)
        home = (ROOT / "continuity/HOME_HEAD.md").read_text(encoding="utf-8")
        self.assertIn("## Start in HOME\n", home)
        self.assertIn("`HOME_`", home)
        for cue in ("headset", "bootstrap voice", "bootstrap for speech", "voice Campfire"):
            self.assertEqual(select(self.table, cue), "unassigned")

    def test_mail_owners_have_separate_full_sync_coverage(self):
        protocol = (ROOT / "continuity/COMSYNC_PROTOCOL.md").read_text(encoding="utf-8")
        self.assertIn("Each Campfire FULL COMSYNC includes project mail.", protocol)
        self.assertIn("Each HOME FULL COMSYNC includes all other mail.", protocol)
        self.assertIn("A scheduled project check cannot advance HOME coverage.", protocol)
        self.assertIn("one owner per action", protocol)
        self.assertIn("HOME FULL COMSYNC checks all non-project correspondence",
                      (ROOT / "continuity/HOME_HEAD.md").read_text(encoding="utf-8"))

    def test_no_recursive_or_historical_loading_route(self):
        for _, paths in self.table.values():
            self.assertEqual(len(paths), len(set(paths)))
            self.assertNotIn("continuity/COMHEADS.md", paths)
            self.assertFalse(any("archive" in p.lower() or "RELOAD" in p for p in paths))
        self.assertIn("Select this route once", self.text)
        self.assertIn("not a requirement to restart dispatch", self.text)

    def test_registry_is_not_mutable_status_or_host_config(self):
        self.assertNotRegex(self.text, r"https?://|#[0-9]+|20\d\d-\d\d-\d\d|[a-f0-9]{32,64}")
        for forbidden in ["WRITES_ENABLED", "consumed=", "Bearer ", "workers.dev"]:
            self.assertNotIn(forbidden, self.text)

    def test_required_role_heads(self):
        for role in ("build", "codex", "cc"):
            self.assertEqual(self.table[role][1][0], "coordination/ACTIVE_THREAD_POINTER.md")
        for role in ("campfire", "campfire-framework"):
            self.assertIn("continuity/VOICE_COMHEAD.md", self.table[role][1])
        self.assertIn("continuity/CAMPFIRE_ORIENTATION.md", self.table["campfire"][1])
        self.assertEqual(self.table["unassigned"][1], ["COM_STATE.md", "COM_PROTOCOL_WORKING.md"])
        self.assertIn("own durable local bootstrap first", self.text)
        self.assertIn("grants no Framework role", self.text)
        self.assertIn("never supplies the missing Framework role", self.text)
        self.assertIn("standing with Campfire orientation", self.text)

    def test_build_restart_is_reachable_once_from_build(self):
        target = "continuity/NEXT_BUILD_BOOTSTRAP.md"
        for role, (_, paths) in self.table.items():
            with self.subTest(role=role):
                self.assertEqual(paths.count(target), 1 if role == "build" else 0)
        restart = (ROOT / target).read_text(encoding="utf-8")
        self.assertIn("ROLE_ROUTES.md", restart)
        self.assertIn("ACTIVE_THREAD_POINTER.md#working-com-revision", restart)

    def test_same_revision_includes_assignments_and_reply_rule(self):
        pointer = (ROOT / "coordination/ACTIVE_THREAD_POINTER.md").read_text(encoding="utf-8")
        start = pointer.split("## Working COM revision", 1)[1].split("\n## ", 1)[0]
        for item in ("this pointer", "Build restart", "COM_PROTOCOL_WORKING.md"):
            self.assertIn(item, start)
        rules = (ROOT / "COM_PROTOCOL_WORKING.md").read_text(encoding="utf-8")
        self.assertIn("### COMSYNC closing line", rules)
        self.assertIn("COMSYNC Build (myself, priority), CC", rules)
        self.assertIn("COMSYNC NONE", rules)
        self.assertNotIn("Next COMSYNC: <one named aperture>", rules)
        for name in ("NEXT_BUILD_BOOTSTRAP.md", "VOICE_START.md", "CODEX_HEAD.md", "HOME_HEAD.md"):
            with self.subTest(name=name):
                entry = (ROOT / "continuity" / name).read_text(encoding="utf-8")
                self.assertIn("COM_PROTOCOL_WORKING.md#comsync-closing-line", entry)

    def test_standing_work_reaches_the_project_roles(self):
        pointer = (ROOT / "coordination/ACTIVE_THREAD_POINTER.md").read_text(encoding="utf-8")
        restart = (ROOT / "continuity/NEXT_BUILD_BOOTSTRAP.md").read_text(encoding="utf-8")
        for anchor in ("#please-start-from-here", "#the-human-record", "#project-priorities"):
            self.assertIn("ACTIVE_THREAD_POINTER.md" + anchor, restart)
        for role in ("build", "codex", "cc"):
            self.assertIn("coordination/ACTIVE_THREAD_POINTER.md", self.table[role][1])
        priorities = pointer.split("## Project priorities\n", 1)[1].split("\n## ", 1)[0]
        self.assertLess(priorities.index("Direct requests"), priorities.index("Please Start From Here"))
        self.assertLess(priorities.index("Please Start From Here"), priorities.index("The Human Record"))
        for text in ("Codex Windows", "project CC", "both projects", "Work and HOME", "specific need"):
            self.assertIn(text, priorities)
        for label in ("Work", "Claude Work"):
            self.assertEqual(select(self.table, label), "unassigned")
        self.assertEqual(select(self.table, "HOME"), "home")

    def test_codex_restart_from_each_project_head(self):
        target = "continuity/CODEX_HEAD.md"
        self.assertEqual(self.table["codex"][1].count(target), 1)
        for role, (_, paths) in self.table.items():
            if role != "codex":
                self.assertNotIn(target, paths)
        for name in ("COMHEADS.md", "FRAMEWORK_HEAD.md", "VOICE_COMHEAD.md"):
            with self.subTest(name=name):
                text = (ROOT / "continuity" / name).read_text(encoding="utf-8")
                self.assertIn("](CODEX_HEAD.md)", text)
        pointer = (ROOT / "coordination/ACTIVE_THREAD_POINTER.md").read_text(encoding="utf-8")
        mailbox = next(line for line in pointer.splitlines() if line.startswith("| Codex Windows |"))
        self.assertIn("](../continuity/CODEX_HEAD.md)", mailbox)
        head = (ROOT / target).read_text(encoding="utf-8")
        self.assertIn("COMHEADS.md#codex-windows", head)
        self.assertIn("ACTIVE_THREAD_POINTER.md#working-com-revision", head)
        self.assertIn("COM/issues/873)", head)
        self.assertIn("COM_PROTOCOL_WORKING.md#", head)
        self.assertIn("PARTIAL", head)

    def test_entry_links_and_existing_protocol(self):
        for path in ["README.md", "COM_STATE.md", "AGENTS.md", "continuity/COMSYNC_PROTOCOL.md",
                     "continuity/COMHEADS.md", "coordination/ACTIVE_THREAD_POINTER.md"]:
            with self.subTest(path=path):
                entry = (ROOT / path).read_text(encoding="utf-8")
                self.assertIn("ROLE_ROUTES.md", entry)
                if path != "continuity/COMHEADS.md":
                    self.assertIn("COMHEADS.md", entry)
        self.assertIn("COMS and", self.text)
        self.assertIn("HELLO rules", self.text)
        self.assertIn("not authority", self.text)

    def test_parser_rejects_duplicate_route_fixture(self):
        row = "| codex | codex | `COM_STATE.md` |"
        with self.assertRaises(ValueError):
            routes(row + "\n" + row)

    def test_successor_entries_share_the_working_revision(self):
        for name in ("NEXT_CAMPFIRE_BOOTSTRAP.md", "QUICK_CAMPFIRE_BOOTSTRAP.md",
                     "NEXT_BUILD_BOOTSTRAP.md", "BOOT.md", "../RELOAD.md"):
            with self.subTest(name=name):
                entry = (ROOT / "continuity" / name).read_text(encoding="utf-8")
                self.assertIn("ACTIVE_THREAD_POINTER.md#working-com-revision", entry)
                self.assertIn("COMHEADS.md", entry)
                if "BUILD" not in name:
                    self.assertIn("FRAMEWORK_HEAD.md", entry)
                    self.assertIn("VOICE_COMHEAD.md", entry)

    def test_local_handoff_links_and_fragments_resolve(self):
        entries = ["continuity/HOME_HEAD.md", "continuity/NEXT_CAMPFIRE_BOOTSTRAP.md", "continuity/QUICK_CAMPFIRE_BOOTSTRAP.md",
                   "continuity/NEXT_BUILD_BOOTSTRAP.md", "coordination/ACTIVE_THREAD_POINTER.md"]
        for path in [*entries, "continuity/CODEX_HEAD.md", "continuity/ZED_HEAD.md"]:
            entry = ROOT / path
            for target in re.findall(r"\[[^\]]+\]\(([^)]+)\)", entry.read_text(encoding="utf-8")):
                if target.startswith("https://"):
                    continue
                name, _, fragment = target.partition("#")
                destination = (entry.parent / name).resolve()
                with self.subTest(path=path, target=target):
                    self.assertTrue(destination.is_relative_to(ROOT))
                    self.assertTrue(destination.is_file())
                    if fragment:
                        titles = re.findall(r"^#{1,6} (.+)$", destination.read_text(encoding="utf-8"), re.M)
                        anchors = {re.sub(r"[^\w -]", "", title.lower()).replace(" ", "-") for title in titles}
                        self.assertIn(fragment, anchors)

    def test_single_framework_route_owner(self):
        state = (ROOT / "COM_STATE.md").read_text(encoding="utf-8")
        section = state.split("## Framework-role routing", 1)[1].split("## Current source pointers", 1)[0]
        self.assertIn("ROLE_ROUTES.md", section)
        self.assertIn("COMHEADS.md", section)
        self.assertNotIn("```", section)
        self.assertNotIn("->", section)
        self.assertIn("conditional dependencies", section)
        self.assertIn("continuity/FRAMEWORK_HEAD.md", self.table["framework"][1])


if __name__ == "__main__":
    unittest.main()
