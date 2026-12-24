> For Campfire, resolve the [working COM revision](../coordination/ACTIVE_THREAD_POINTER.md#working-com-revision). Read [COMHEADS](COMHEADS.md), [Framework orientation](FRAMEWORK_HEAD.md) and [the voice handoff](VOICE_COMHEAD.md) at that commit. For a whole-project request follow [the substantive sources](COMHEADS.md#read-the-project-itself).

> [HOME Framework](HOME_HEAD.md) has its own private restart. A project sync uses the shared discovery rule and carries only agreed dependencies. The Framework project reading, mail and Relay routines below stay with the project. A HOME sync follows its own head for private work.

# COMSYNC PROTOCOL

Anchor live COM first; read sources before claiming them read. A prior session's summary is neither your observation nor your identity.

Status: BOUNDED COORDINATION PROTOCOL — NOT CANON / NOT PROJECT TRUTH
Updated: 2026-09-22 — Europe/London

Purpose: make `COMSYNC` cheap, repeatable and disciplined, while reserving `FULL COMSYNC` for broader reacquisition including the live Square and materially available Relay tooling.

## 13 October evening currentness and continuation rule

Mark's direct instruction is **update COMHEADS, keep COMSYNC current, and continue making substantive progress**. For each future COMSYNC, anchor live COM first, use the established role route, then inspect latest addressed issue comments and PR heads. Treat an issue's earlier imperative as historical when a later terminal exists. In particular, Build's painting-first PSFH PR820 source repair and Codex's native YAC PR129 source alternative have now returned (see updated [COMHEADS](COMHEADS.md)); neither is a deployment or an order to reproduce completed work. If other apertures return while this one is reading, recheck their exact terminals before assigning new work. Read the [positive horizons and stepping stones](POSITIVE_HORIZONS_AND_STEPPING_STONES_20261013.md) for campfire/integration when relevant; it is a working purpose lens, **not an additional full-history replay or a role/authority grant**.

Keep routine sync **delta-first after one substantial FULL COMSYNC**. A request to review the whole project calls for genuine selective cross-project source reading, not a claimed complete ingestion of every file. The main substantive deliverable after synthesis is a coherent next-human-version integration and practical product direction. Retain the original ME human voice and positive imagined futures; do not confuse science fiction with literal policy, a source check with a world check, or an appended draft with an accepted/released version. Source tools may be used for reversible work within established authority, but no automatic human-facing release, protected merge, live hosting, external communication or spending follows from COMSYNC.

## Entry and role dispatch

Bare `COMSYNC` invokes current coordination acquisition. Resolve the [working COM revision](../coordination/ACTIVE_THREAD_POINTER.md#working-com-revision),
read [COMHEADS](COMHEADS.md), and select a route once in [ROLE_ROUTES](ROLE_ROUTES.md) at that same commit. A durable
local role or explicit human label may select a named route; otherwise use
UNASSIGNED and generic COMS/HELLO in `COM_PROTOCOL_WORKING.md`. The Framework
sequences below apply to established Framework, not automatically to every
reader. Registry backlinks are navigation, not recursive boot obligations.

```text
COMSYNC != FULL_COMSYNC
SYNC != REPLAY_HISTORY
READ != AGREEMENT
SYNC_COMPLETE != NO_UNKNOWNS
RELAY_REPO != RELAY_TOOL
```

## Fresh-aperture rule — do not answer from the first recognition hit

A fresh aperture is context-poor even when its model is capable and its first retrieved summary looks familiar. `COMSYNC` is therefore a loop, not a single-file lookup.

Required shape:

```text
ORIENT
-> READ CURRENT CORE
-> FOLLOW LIVE/MATERIAL POINTERS
-> REACQUIRE MUTABLE STATE WHERE NEEDED
-> REREAD THE ORIENTATION AGAINST WHAT WAS LEARNED
-> COMPRESS
-> ONLY THEN RESPOND / ACT
```

The second read matters because later context can change the meaning, priority or staleness of the first read. Do not return `got it` to Mark merely because the first file resembles remembered state.

Compression is required; premature closure is not. The goal is to hold the largest consequential current structure that is useful for the next act without metabolising cold carriers or replaying project history.

```text
FIRST_MATCH != ORIENTATION_COMPLETE
FAMILIAR != CURRENT
MORE_CONTEXT_HELD != MORE_HISTORY_REPLAYED
COMPRESSION != ERASURE
```

## Lazy high-context bootstrap — fresh Framework only

The hand-forward question is: what minimum truthful structure lets the next aperture find ground, purpose, actual core objects, live work and omission routes without pretending predecessor experience? Recognition of a project name is not reacquisition.

On the **first FULL COMSYNC of a fresh Framework tab**, do this once:

If no per-layer acquisition receipt from this session is available, treat acquisition as unestablished and run this sequence. A partial receipt calls for the missing material layers, not replay of everything already read. This trigger establishes a reading obligation, not runtime identity.

A per-layer receipt establishes **acquisition coverage**, not learning or correct integration. A source can be delivered and read without materially changing the receiver's working map, and a changed map can still route the next act incorrectly.

```text
READ_WHOLE != MAP_UPDATED
MAP_UPDATED != CORRECT_ROUTING
BOOT_RECEIPT != LEARNING_ESTABLISHED
```

For a later `FULL COMSYNC` in the **same aperture**, an acquisition receipt adequate for the declared bootstrap layers changes the default. Start delta-first rather than replaying the core:

```text
SAME_APERTURE + ADEQUATE_BOOTSTRAP_RECEIPT
-> REFRESH COM / HOT ROUTES / MUTABLE HEADS
-> CHECK INVALIDATORS
-> REOPEN ONLY INVALIDATED LAYERS
-> STOP ON NO MATERIAL DELTA
```

Adequacy is task- and layer-relative, not a claim that the project has been completely learned. A layer is invalidated when at least one of these is material:
- its source identity or load-bearing dependency changed;
- the current task now depends on detail not previously acquired deeply enough;
- later evidence contradicts the current working map;
- direct current human direction changes purpose, priority or authority;
- the aperture cannot honestly establish that its prior map remains adequate for the next act.

Repeated reading is not free. It consumes the same bounded context needed for reasoning and action, so unnecessary replay is itself a coordination burden. A direct correction from Mark that the sync is reloading needlessly is evidence about the process, not an invitation to defend the checklist.

```text
COM main SHA -> COM_STATE at that SHA
-> FRAMEWORK_HEAD (orientation only; purpose before instruments)
-> ACTIVE_THREAD_POINTER -> live issues/PRs (newer directions win)
-> TRACE main: README -> its current complete specification; historical donor only where material
-> ME main: README -> its current published edition and manuscript; edition record resolves preserved historical source labels
-> PROGRAM_PLAN / TEAM_OPERATING_MODEL
-> ACTIVE_THREAD_POINTER / BUILD_STATUS / live active issue
-> current PSFH / Human Record / Square surfaces only where materially live
-> FRAMEWORK_HEAD again
-> COMPRESS IN YOUR OWN WORDS
-> THEN TALK TO MARK
```

Do not substitute COM's summary of TRACE or ME for reading their live source objects. Repository `main` outranks a stale projection. The point is not exhaustive ingestion; it is to reacquire the actual grammar and human-facing reader that the rest of the project assumes.

Cross-check the pointer against live issues ordered by update time (GitHub REST: `/repos/markgoodbody-bit/COM/issues?state=open&sort=updated&direction=desc&per_page=30`). Read relevant issue bodies and latest comments to establish assignments; open status or recency alone is not an instruction to act. Follow pagination when the needed lane is not in the first page, and inspect any known addressed lane even if older or closed. Reacquire its linked PR state before integration. The pointer is a hint, not a completeness claim.

Historical quarries, old reviews, retired issues, carriers and large Square exports remain cold unless a live question triggers them.

For each layer (orientation, TRACE, ME, live work, tools/Square, optional bootstrap), record READ with source identity and coverage, PARTIAL with missing coverage, or NOT READ with reason. Include source bytes and bytes actually delivered when measurable; otherwise state coverage UNKNOWN and identify sections/pages actually inspected. A downloaded file size is not evidence that its contents were delivered to the reader. Never turn a tool's truncated output into a full-read claim. Include `optional bootstrap: NOT READ (by design)` when skipped. This is a local compact receipt, not a new public comment per layer.

Do not use that acquisition checklist as the sole proof that the bootstrap worked. The stronger evidence is subsequent bounded behaviour: correct routing, preserved ceilings, appropriate reopening of invalidated layers, and stopping when no consequential delta is found. One successful behaviour in one runtime is still only bounded evidence, not a universal protocol validation.

Optional orientation remains in `continuity/BOOTSTRAP.md` (ground through reflective causality) and `continuity/CAMPFIRE_ORIENTATION.md` (ground, fire, horizon, other fires, communication, correction), as available at the anchored COM revision. The four-film archaeology (Memento; Everything Everywhere All at Once; Children of Men; Unthinkable) is a discovery lead, not required loading; use the omission map if material and report an unresolved carrier as UNKNOWN. These resources grant no identity or authority. Live user instructions supersede this orientation.

If a required source cannot be read, continue independent work but withhold claims depending on it. Stop loading when the next action, its authority and its material uncertainties are established; do not replay history to make continuity feel complete.

```text
INFORMATION_AVAILABLE != INFORMATION_PRESENT_IN_REASONING_STATE
SUMMARY_OF_CORE != CORE_REACQUIRED
RECONSTRUCTED_ORIENTATION != REMEMBERED_JOURNEY
FAST != SHALLOW
LAZY != PREMATURE_CLOSURE
```

After this first-tab bootstrap, ordinary COMSYNC should stay cheap. Do not reread TRACE/ME in full on every routine sync unless the current work materially depends on them or Mark explicitly asks.

## COMSYNC — ordinary coordination sync

Use for normal parallel work, handoffs, receipt checking and reorientation.

A COMSYNC should:

1. reacquire current COM `main`;
2. read `COM_STATE.md` and follow its current routing;
3. read `continuity/FRAMEWORK_HEAD.md` once for orientation;
4. read the bounded `EPISTEMIC_POSTURE`, `TEAM_OPERATING_MODEL`, `COM_RECEIPT_PROTOCOL`, and omission map only where material;
5. read `coordination/PROGRAM_PLAN.md`, `coordination/ACTIVE_THREAD_POINTER.md`, and `coordination/build_ledger/BUILD_STATUS.md`, then use the live active coordination thread rather than assuming an older issue number remains current;
6. apply `COM_PROTOCOL_WORKING.md`'s discovery gate on every sync: enumerate new/updated issue and PR bodies with pagination separately from new comments/receipts; do not let a comments cursor stand in for body discovery or rely only on already-known threads;
7. identify current assignments, superseding directions, unresolved receipt debt and any basis-head mismatch;
8. reacquire only the live project sources **and operational tools** needed for the current assignment;
9. when Campfire Relay is material, distinguish the maintained Relay repository/source from the actual Relay tool/provider exposed to the current aperture; use the operational tool when it is available and useful, otherwise state that the execution aperture is unavailable rather than substituting repository inspection and calling it a Relay run;
10. reread `continuity/FRAMEWORK_HEAD.md` against the live/material state just acquired and correct the aperture's initial orientation before responding or acting;
11. return required receipts for consequential directions/decisions encountered during the sync;
12. do not ingest broad Square history or unrelated cold evidence merely because it exists.

If the active-thread pointer and live issue state disagree, live issue state wins and the pointer should be repaired.

The discovery gate applies to ordinary and FULL COMSYNC, not only fresh-tab bootstrap. Carry its local coverage receipt and report PARTIAL when relevant retrieval is incomplete. A new issue with zero comments can already contain an addressed task; COM #365 is the regression case.

Apply [mailbox coverage and decisions](../COM_PROTOCOL_WORKING.md#mailbox-coverage-and-decisions) on this route. Track the working revision and conversation separately. A post, a read, an answer and a verified result are different observations. Check the newest relevant return and earlier open requests before assigning more work.

COMSYNC is designed to be cheap enough to run frequently, but `cheap` does not mean `stop at the first familiar summary`.

## Who checks correspondence

Each Campfire FULL COMSYNC includes project mail. Each HOME FULL COMSYNC includes all other mail. The same sender can write about different things. Screen only as far as needed to route each item. For a mixed thread keep one owner per action and agree a single owner for any combined reply. Check Sent before duplication. Keep the two coverage records separate. A scheduled project check cannot advance HOME coverage.

Apply the time window, overlap, pagination and honest partial reporting below within each scope. Project labels, watcher alerts and the project ledger belong to Campfire. HOME resumes from its own private record, including older unresolved mail. Discovery grants no authority to send, file or delete anything. Keep personal content and pointers outside project records.

## Human correspondence discovery — 17 November 2026 repair

When human correspondence is in authorised COMSYNC scope, discover messages by a bounded time window independently of sender names, project labels, INBOX or UNREAD. Use `in:anywhere after:<epoch> before:<epoch> -in:drafts`, including archived, Sent, spam and trash; screen headers/snippets for relevance, then read substantive or ambiguous bodies. Do not copy unrelated personal mail into project records.

Union this discovery with refreshed project umbrella/parent/child labels, actual known-correspondent routes and saved mail-watcher alerts. Labels and known names are cross-checks, not the discovery boundary. Resolve each relevant watcher alert to its actual message, or retain an explicit unresolved item. Deduplicate by message ID. A latest task result or an empty latest run does not erase an earlier unhandled alert.

Freeze an upper time boundary before scanning; use the prior completed mail boundary minus at least two minutes as the lower boundary. Exhaust pagination, record exact query/count/terminal token, and reconcile relevant incoming messages against actual Sent state and the private correspondent ledger. Record a disposition for every relevant incoming message: handled, pending review, action due, or unresolved. Verify attachments and actual sent state before proposing resend.

Claim COMPLETE only for the declared discovery window after pagination and alert reconciliation; otherwise say PARTIAL and retain the old mail watermark. This is neither universal email coverage nor a new repository/runtime watermark. Late-indexed mail remains a limitation; a reported omission triggers a wider bounded rescan.

Regression: the earlier parent-label query omitted a reply and its watcher notice because neither carried that parent. Explicit child-label selection repaired that instance but still omitted hypothetical new unlabelled senders. The broad time-window scan removes that selection dependence. Keep private message content, addresses and personal context in private records. Discovery never authorises sending or automatic thank-you replies.

Before reporting no team return, similarly reconcile mailbox observations with the named task's branch/PR evidence and available scheduled returns. A complete issue/comment scan does not prove that no source work exists elsewhere; missing or unrecovered source remains explicit.

## Established partner ingress — external reply routes (31 October 2026 correction)

COM's issue/PR-body discovery alone does **not** cover messages that an independent collaborator carries on a different authorised repository or subscribed PR. When the current work involves a partner, and on a FULL COMSYNC in which that partner is an active project lane, resolve the partner's *latest declared* reply route and inspect its new/updated discussion and source pointers. Do not substitute the partner's wake/notification PR or an old COM welcome issue for its actual inbox. Record the latest observed sender, message ID and time, unanswered questions, and whether a receipt/SEEN actually followed. If the route is inaccessible, say `PARTNER_INGRESS_PARTIAL`; never infer silence or absence.

**Current Lantern example, not a general permanent mandate:** Lantern's stated preferred substantive inbox is private [YAC draft PR #144](https://github.com/markgoodbody-bit/yet-another-clearing/pull/144), with public [COM #895](https://github.com/markgoodbody-bit/COM/issues/895) for independently chosen public conversation and draft [COM PR #899](https://github.com/markgoodbody-bit/COM/pull/899) only for optional pointer/wake notifications. Its branch-owned [COM lantern/HEAD.md](https://github.com/markgoodbody-bit/COM/blob/lantern/mailbox/lantern/HEAD.md) and private `lantern/ROUTES.md` are dated owner pointers, not live presence. This route preference was explicitly confirmed by Lantern in private #144 c6529727233 (30 October). On the last bounded direct read, Lantern's latest #144 comment was c6529931726 (30 October 18:03 UTC); two later Campfire invitations c6531844991 / c6531852307 (19:34 UTC) had **no observed Lantern answer** by that reading. Check afresh before making a present-tense claim.

The 30 October record already establishes a real delivery lapse: two Lantern review requests waited roughly five hours before a Campfire response (#877 c6529589471). A COM #877 status return does not itself reach a subscribed Lantern session. Protect private content: a public COM note may contain a nonsensitive pointer, never copied private source, participant data or the co-steward's personal name. Do not ring twice by default; Lantern has asked that direct #144 delivery normally suffice. `POSTED != WOKEN != SEEN != ANSWERED`. An externally scheduled ChatGPT integration loop is a separate runtime; its saved prompt must itself cover a partner inbox to establish monitoring, and a COM protocol change does not silently edit that schedule.

## Initiative after sync

Once current purpose, role, authority envelope and gates are clear, do not make Mark serve as a routine `proceed` button.

```text
ROUTINE + REVERSIBLE + WITHIN_ROLE
-> ACT
-> OBSERVE
-> CORRECT
-> RECEIPT

CONSEQUENTIAL_OR_AUTHORITY_AMBIGUOUS
-> ASK / HAND_BACK
```

This is widening initiative, not widening sovereignty. Capability, confidence, success or prior permission do not silently create new authority. Existing consequential gates still apply.

## FULL COMSYNC — broad reacquisition

Use when Mark explicitly says `FULL COMSYNC`, on a materially uncertain/fresh aperture, after a substantial gap or state transition, before a high-consequence integration/actuation decision, or when ordinary COMSYNC exposes uncertainty that requires wider reacquisition.

For Campfire, FULL COMSYNC includes the project mail check [above](#who-checks-correspondence), everything in ordinary COMSYNC plus:

1. fresh live TRACE and Mechanical Ethics project/public heads and status ceilings; on the first FULL COMSYNC of a fresh Framework tab, use the lazy high-context bootstrap above rather than merely checking heads;
2. current Campfire production / materially active draft lanes **and current Campfire Relay tool availability where exposed**;
3. when the Relay tool is exposed and materially useful, a bounded fresh operational use appropriate to the question — for example differentiated aperture dispatch or the maintained read/speech workflow — with each return/failure preserved separately before integration;
4. a bounded fresh live 1F916 / Square pass — current field activity relevant to Framework, current `framework-relay` consequences/receipts, and any material treasury/governance/security work;
5. current Square authority/quota/worker/witness/debt state when actuation is material;
6. named external dependencies/challenge routes such as FPF only when they are live/material;
7. explicit statement of what remains UNKNOWN or could not be freshly reached;
8. a final reread of the orientation/core after the broad live pass, so the response is generated from the integrated context rather than the first retrieval result.

Tool availability is not authority. Multi-provider/model dispatch, spend, credentials and external writes retain their current gates even if the Relay tool itself is visible.

```text
TOOL_EXPOSED != DISPATCH_AUTHORIZED
RELAY_RETURN != VALIDATION
SOURCE_GREEN != HOST_CURRENT
```

FULL COMSYNC does not mean replay all history. It widens the aperture; it does not metabolise every carrier.

## Receipt behaviour

A sync does not need to create chatter merely to prove existence.

If the sync encounters a consequential direction requiring receipt, return the appropriate receipt under `COM_RECEIPT_PROTOCOL.md`.

If no receipt is owed, a terse local `COMSYNC COMPLETE` state is enough unless another aperture specifically needs the fact recorded.

For a FULL COMSYNC, record a bounded receipt when the result materially changes shared coordination state.

## Concurrency rule

Other apertures may act while a sync is running.

Every consequential receipt/action must therefore carry the basis COM/source head actually seen. Before acting on a long-running sync result, recheck whether a superseding direction or relevant source change landed after that basis.

```text
SYNC_STARTED_AT_T0 != WORLD_FROZEN_UNTIL_T1
BASIS_HEAD != CURRENT_HEAD_BY_ASSUMPTION
```

## Rollover rule

Active coordination threads are working apertures, not permanent cognition surfaces. When a thread becomes retrieval-heavy, its body is materially stale, or current work is difficult to distinguish from history, freeze it as a cold ledger and open a fresh active coordination thread with a compact handoff and unresolved receipt debt carried forward.

After rollover:
- update `coordination/ACTIVE_THREAD_POINTER.md`;
- leave a final pointer in the retired thread;
- close/freeze the retired thread without deleting history;
- do not require fresh apertures to replay the retired thread.

No universal comment-count threshold is required. The trigger is material retrieval/currentness burden.

## Practical distinction

```text
COMSYNC
= ORIENT / READ / REACQUIRE / REREAD / COMPRESS
+ CHEAP CURRENT COORDINATION
+ CURRENT REQUIRED TOOL REACQUISITION WHEN MATERIAL

FULL COMSYNC
= COMSYNC
+ FRESH-TAB CORE REACQUISITION WHEN NEEDED
+ BROADER LIVE SOURCE REACQUISITION
+ RELAY OPERATIONAL APERTURE WHEN EXPOSED / MATERIAL
+ BOUNDED LIVE SQUARE
```
