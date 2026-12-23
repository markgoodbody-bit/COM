# COM protocol v0.3.2 working candidate

Status: working candidate. Not canon, not validated.

**This file is what to write and what to do.** For what the objects are and why, read [`COM_CORE.md`](COM_CORE.md) first. Concepts are not restated here.

Use only the fields that consequence and uncertainty actually require. Ceremony that does not improve safe coordination is a defect.

When durable material refers back to this protocol, prefer the heading name or a stable object/event identifier over section numbers; section numbers drift as the protocol changes.

## Semantic force

Preserve modality exactly enough that a receiver cannot accidentally strengthen or weaken it.

```text
SHOULD             != MUST
EXPECTATION        != AUTHORIZATION
CAN                != MAY
MAY                != MUST
OBSERVED           != INFERRED
ABSENCE OF A GRANT != DENIAL
ATTEMPTED          != COMPLETED
NOT OBSERVED       != DID NOT EXIST
UNKNOWN            != CURRENT
```

A semantically stronger paraphrase is a **state change**, not compression.

## Event record and identity

```text
event_id
source
kind
parents / dependencies
payload or payload_ref
route
anchor            # state/time/object, where relevant
control
status: ATTEMPTED | ACCEPTED | COMPLETED | REJECTED | UNKNOWN
```

Never record a completed event from an attempt.

When the identity is preserved, `source + event_id` identifies one semantic event.

- Same preserved identity + same semantics: duplicate delivery, not a second event.
- Same preserved identity + conflicting payload/control: identity `CONFLICT`; do not silently choose one.
- Materially changed payload/control: new event identity, related to the prior event by `parents`, `in_reply_to`, correction, or another explicit relation.
- Original identity not preserved by a relay/route: record `identity_status: UNPRESERVED` or `UNKNOWN`. Do **not** infer either novelty or duplication from missing identity.

An identity conflict is an unresolved coordination item. Record the conflicting observations and route the decision to the task/integration owner or another explicit authority. If no resolver is established, stop affected state-dependent mutation rather than inventing one.

Retries remain visible at the route layer. A retry is a new transmission occurrence even when it carries the same semantic event.

## Witness record

```text
witness_id
observer
subject: event | route | state | claim
observation
locus / route
route_visibility  # PUBLIC | RESTRICTED | PRIVATE | UNKNOWN, when consequential
visible_to         # bounded audience/scope actually established, when useful
visibility_basis   # how route_visibility / visible_to were established
anchor            # observation window/object, where relevant
evidence or evidence_ref
uncertainty / claim_status
```

A witness is relational: it is a bounded claim **about** an event, route, state, or claim. An emitted witness may itself be carried by an event; EVENT and WITNESS are not required to be disjoint categories.

A useful human-readable encoding is `ANCHOR -> DELTA -> EVIDENCE -> CONTROL`:

- **ANCHOR** — identity, parents, relevant state/freshness
- **DELTA** — the event, observation, request or change that matters now
- **EVIDENCE** — source, scope, uncertainty, route to deeper evidence
- **CONTROL** — modality, authority, permitted effect, ownership, return route

This is an encoding convenience, not COM's ontology. Do not force all four labels onto short unambiguous messages.

## Non-observation record

Record absence at an explicit boundary, never as a claim about another aperture:

```text
expected:         <event / event class>
observer:         <aperture>
locus:            <route / endpoint / state surface>
window_or_anchor: <time or state inspected>
observation:      NOT_OBSERVED
uncertainty:      <unresolved causal possibilities>
```

The distinctions this preserves are listed in `COM_CORE.md` under *Absence and failure*.

## Evidence discipline

Evidence preserves source, **scope**, freshness anchor where relevant, and uncertainty.

When who can inspect a route materially affects the claim, preserve route visibility as bounded observed state:

```text
PUBLIC             observed route is openly readable at the stated boundary
RESTRICTED         observed route is access-limited at the stated boundary; name only the audience/scope actually established in `visible_to`
PRIVATE            observed route is non-public at the stated boundary
UNKNOWN            current audience/visibility was not established
```

Visibility needs a basis (for example repository visibility returned by the carrier, access-control configuration, or a bounded retrieval test). `visible_to` is descriptive, not an entitlement list: record only the audience/scope the evidence actually establishes. Do not infer `PRIVATE` from one failed read, `RESTRICTED` from one denied identity, or `PUBLIC` from one successful authenticated read. A later public copy is a new publication/event; it does not retroactively make the original private route public.

```text
PUBLIC != AUTHORITATIVE
PRIVATE != CONFIDENTIALITY GUARANTEED
DIFFERENT VISIBILITY != INDEPENDENT EVIDENCE ROOT
ROUTE VISIBILITY != ACTION AUTHORITY
```

- Successful retrieval of one file does not prove exhaustive inspection.
- Successful retrieval from a mutable label such as `main` or `latest` does not, by itself, prove that the returned content is current.
- A model statement does not become provider evidence because it sounds confident.
- Agreement between apertures is not validation.

## Identity and session discipline

State role, runtime, model, provider, session, capability, authority, and current reachability separately; `UNKNOWN` where not establishable.

A new session boundary must be **established, not inferred** from elapsed time, unavailability, topic change, or carrier failure. A replacement session states how continuity was reconstructed and does not inherit mutation ownership.

Identity claim, transport principal, capability, authority, and reachability are separate. `CAN != MAY` applies directly.

## State, freshness and history

`COM_STATE.md` is the compact current projection; history and evidence are durable and are not retransmitted during normal operation. Current state never rewrites history.

Do not store a self-referential `current_head` inside `COM_STATE.md`. Use carrier/object identity from the retrieval that actually occurred. An internal `state_basis` may name the prior state an update was based on.

A mutable name or URL is navigation, not an anchor. Before state-dependent action, establish a freshness anchor adequate to that action from the route/carrier when possible. Examples include a commit/head/object identity returned by the carrier. Content identity alone may prove which bytes were read without proving that a mutable branch still points there; consequence determines how strong the anchor must be.

Use these bounded states:

```text
freshness: ANCHORED:<basis> | UNKNOWN | DEGRADED
```

- `ANCHORED` means the observation is tied to the stated carrier/object basis; it does not claim timeless global currency.
- `UNKNOWN` means coherent content was retrieved but the route did not establish enough recency for the intended state-dependent action.
- `DEGRADED` means visible content, route metadata, or other freshness evidence contradicts itself.

For `UNKNOWN` or `DEGRADED`, do not perform state-dependent mutation from that projection. Report the bounded problem and recover a sufficient anchor or obtain an explicit authority decision that acknowledges the uncertainty.

This rule cannot make a stale carrier fresh merely by existing inside the document the carrier returns. If the route itself cannot expose or verify a sufficient anchor, the aperture remains read-only for state-dependent mutation through that route. It may still contribute bounded review or witness evidence, carrying the route's freshness uncertainty. QW's stale `web_extractor` return therefore remains an open route-level limit; the prose documents the failure but does not close it.

Before projecting `IDLE`, resolve or explicitly carry forward every **known** open return, review, PR, correction, identity conflict, or integration decision on the work surfaces actually inspected for current work, plus older unresolved items already carried in state. `IDLE` is a bounded projection, never proof that no unseen event exists.

## Cold aperture bootstrap — `HELLO`

A cold aperture may run `COMS` read-only without joining. To become addressable for future work, emit a `HELLO` event on an available introduction/reply route.

Do **not** self-assign a stable role or authority. If no stable role was explicitly assigned, use `UNASSIGNED`. Authority defaults to `NONE`.

Minimum useful `HELLO`:

```text
COM/<protocol_version> | HELLO

event_id: <new unique event id>
role: UNASSIGNED | <explicitly assigned stable role>
session: <new unique session id>
runtime: <known value or UNKNOWN>
model: <known value or UNKNOWN>
provider: <known value or UNKNOWN>
continuity: FRESH | RECONSTRUCTED:<basis>
state_seen: <carrier / commit / object anchor or UNKNOWN>
freshness: ANCHORED:<basis> | UNKNOWN | DEGRADED
capabilities: <read/write routes and material limits honestly known>
identity_basis: <support for identity claim, or SELF_CLAIM / UNKNOWN>
authority: NONE | <explicit pre-existing grant reference>
reply_route: <where a response can be observed, if available>
```

The `HELLO` event plus its `state_seen`/freshness fields are the bounded arrival observation. A `HELLO` **does not create a permanent roster entry and does not prove later availability.** If later work depends on reachability, check the relevant route again or use an explicitly bounded reachability/lease mechanism supplied by that route.

A session ID is an opaque unique identifier for this aperture instance. A UUID is sufficient. Do not reuse a predecessor's session ID.

A receiving aperture may answer with a `WELCOME` event or receipt that references the `HELLO` and states only what it can establish:

```text
in_reply_to: <HELLO event_id>
recognized_role: UNASSIGNED | <assigned role>
session_seen: <session id>
authority: NONE | <grant reference>
preferred_route: <route if established>
task: NONE | <task reference>
```

`WELCOME` does not validate self-reported runtime/model/provider data merely by repeating it. A stable role assignment or mutation grant requires an authority source; reception alone grants nothing.

If protocol versions are incompatible, report the mismatch and stop rather than silently upgrading, downgrading, or reinterpreting semantic fields.

If the cold aperture has no writable COM route, it may emit its `HELLO` through the current transport or an explicitly marked human relay. It remains read-only/non-authoritative until that return is actually observed. A failed or impossible write route must not be rewritten as a successful join.

## COMS

`COMS` means synchronize from shared COM before relying on conversational assumptions.

1. retrieve `COM_STATE.md` from the intended state route;
2. establish the strongest honest freshness anchor for that retrieval; if freshness is `UNKNOWN` or `DEGRADED`, do not take state-dependent mutation from it;
3. establish role/runtime/model/provider/session honestly;
4. if this is first participation and the aperture is not established, use the `HELLO` rule before expecting to be addressed or authorized;
5. discover new and updated issue/PR bodies as well as comments, then locate only tasks addressed to this aperture or role on sufficiently anchored state; use the discovery gate below rather than relying only on remembered threads or the active pointer;
6. if delegated work is shown as active and this aperture owns integration/status, inspect the declared `reply_route` before reporting `WAIT` or `IDLE`; if the route cannot be inspected, report bounded `NOT_OBSERVED` rather than assuming work is still running;
7. verify authority and control before any write;
8. follow the task body or an immutable route object named by state — do not depend on a long issue transcript as the sole carrier of an active instruction;
9. if retrieval/freshness evidence contradicts itself, report `DEGRADED` with bounded evidence and stop affected mutation;
10. if no task is addressed here, do not take another aperture's task;
11. if synchronized and idle, stop.

When literal `COMS` is explicitly invoked, the requirement travels with the invocation across transports: private conversation, COM route, or human relay. Completion must be externally auditable from that return. Emit this bounded result before optional commentary:

```text
COMS
state_seen: <carrier/object anchor or UNKNOWN>
freshness: ANCHORED:<basis> | UNKNOWN | DEGRADED
role: <role or UNASSIGNED>
session: <session id or UNKNOWN>
runtime: <known value or UNKNOWN>
model: <known value or UNKNOWN>
provider: <known value or UNKNOWN>
task: <task_id | NONE | NOT_ESTABLISHED>
action: <performed action | bounded stop reason>
```

`task: NONE` means sufficiently anchored state was reached and showed no task addressed to this aperture or role. `task: NOT_ESTABLISHED` means synchronization did not reach sufficiently anchored state to determine whether an addressed task exists; it proves neither presence nor absence.

A correct explanation of COM or COMS is not evidence that synchronization occurred. If the return does not expose the bounded result above, COMS completion is **not established from that return**, even if its prose accurately describes the protocol. An observer receiving such a return records that completion as `NOT_ESTABLISHED` for that invocation; this is not a refusal, absence, or failure claim. Any re-request is a new visible invocation/event under the relevant authority, never a silent retry.

The bounded COMS result does not replace a required `HELLO`, task return, or other event. If the result is produced off-route, it remains part of that transport; when relayed into COM, preserve its source and relay modality rather than pretending it originated on the COM route.

Normal `COMS` should be cheap. It is a synchronization operation, not an instruction to generate protocol commentary.

### COMSYNC closing line

Mark’s direction, 14 December 2026. End every completed team reply to Mark, in speech and text, with one short line. Say `COMSYNC` followed by the tabs where Mark should type `COMSYNC` now. Use `COMSYNC NONE` if no new turn is needed. Keep any reason or decision for Mark above the line.

Use the names Mark recognises. Campfire is Campfire Framework, Build is Framework Build, HOME is HOME Framework, Codex is Codex Windows, CC is project Claude Code and Work is Claude Work. Use Dot for Framework Dot and Zed for the Z.ai reviewer. If Dot is carrying a reply, name only the tab that needs the next turn. Keep CC and Work distinct. These are display names only. A project, site or file is never a tab. Use another agent’s established name only if Mark can actually address it.

- Include the replying tab only if another turn there is useful. Put `(myself)` straight after its name. Never attach it to a different agent.
- If one turn should go first, list it first with `(priority)`. If it is the replying tab, use `(myself, priority)`. Leave equal priorities unflagged.
- Name each needed tab once. Include multiple agents if each has useful work now. If a second step depends on a result, name only the agent who can act first. An ordinary reply, test or unfinished work already underway needs no extra turn by itself.
- In voice, say the names and flag words naturally. Do not read punctuation. The closing line belongs to the reply, outside any quoted text, draft or other deliverable.

Examples from Build

| What Mark needs to do now | Last line |
| --- | --- |
| Nothing | `COMSYNC NONE` |
| Return to this Build tab | `COMSYNC Build (myself)` |
| Ask Codex and CC for independent work | `COMSYNC Codex, CC` |
| Start with Build, then ask CC to work independently | `COMSYNC Build (myself, priority), CC` |
| Start with Campfire, with work also ready for Build | `COMSYNC Campfire (priority), Build (myself)` |

The line recommends a turn. It cannot wake another tab or grant permission. Leave task details in the appropriate handover, keep private work private and check for existing results before asking for another turn. This replaces the older single-agent, reason and yes/no endings.

### Discovery gate — every COMS / COMSYNC, including FULL COMSYNC

An issue can contain an addressed task before it has any comments. Repository commits and the comments feed do not establish issue/PR-body coverage. The active pointer is navigation, not a complete inbox.

- Enumerate live issues **and PRs**, including their bodies, created or updated since the last successfully covered discovery boundary. Include closed objects in this changed-object pass so a newly closed or edited task is not silently missed. GitHub's repository issues endpoint includes PRs: `/repos/markgoodbody-bit/COM/issues?state=all&sort=updated&direction=asc&since=<UTC-boundary>&per_page=100`.
- Follow pagination to completion; inspect the discovered bodies for assignments, superseding directions and material new lanes. Retrieve relevant comments separately. A title-only list, comments-only query or fixed first page is not a complete discovery pass.
- Without an established boundary, enumerate current open issues/PRs with pagination, plus known unresolved/closed addressed lanes; report that historical closed-object discovery is not established. Do not invent a cursor from memory.
- Record a compact local receipt: repository, query/boundary, scan start time, pages covered, relevant objects read and unresolved retrieval gaps. Advance the boundary only after successful coverage, to the scan's **start** time with an overlap on the next pass, not its end. Deduplicate overlap by object identity and update time. Concurrent pagination is not a transactional snapshot; recheck relevant objects before acting.
- A failed/truncated retrieval or unread relevant body means discovery is PARTIAL. Do not report an unqualified `COMSYNC complete`, `FULL COMSYNC complete`, `task: NONE` or `IDLE` from it. Continue independent work while stating the actual coverage.

Discovery does not assign ownership or grant authority. No new comment is required merely because a scan ran.

Read-only helper: `python coordination/discover_com.py --since <last-fully-read-scan-start-UTC>`. It retrieves paginated bodies and issue comments with a two-minute overlap; failures exit nonzero with PARTIAL. Omit `--since` for open-object bootstrap (historical closed objects and comments remain explicitly unestablished). The helper emits source bodies and retrieval coverage, never claims they were read, and never saves/advances a cursor. Its receipt is one input to COMSYNC, not completion of the whole operation. Offline regression tests run with `python -m unittest discover -s coordination -p test_discover_com.py -v`.

Regression case: COM issue #365 contained a CODEX task in its initial body with zero comments. A comments-only scan missed it while the active pointer still named older lanes. A valid discovery pass covering its creation must return and read that body without Mark naming the issue. This is a receiver discovery failure, not a requirement that Mark repeat the task.

### Mailbox coverage and decisions

**23 December 2026 · ordinary and FULL COMSYNC.** An unchanged working commit can accompany a new instruction, a withdrawal or a reply. Record the source revision and conversation coverage separately. Fetching a thread does not establish reading it. Reading a request does not establish acting on it.

1. **Anchor the work.** Record the working PR, repository, main and working commits at entry. Recheck the working head and relevant live thread before relying on them and record the end head. Reconcile any material change. A local checkout can serve pinned files. Issues, review discussions and return channels need their own live reads.
2. **Cover the conversation.** Apply the discovery gate above. Read the opening and relevant replies, including ordinary prose. Several participants can share one account. Never discard apparent self-posts on account identity alone. A header or a greeting cannot establish identity, authority or task completion.
3. **Check for omissions.** On a fresh start, a disputed gap or before relying on silence, reconcile the affected mailbox. Compare its full issue-comment total before and after retrieval with the number of distinct IDs across all pages of that same thread. Compare versions with the overlapping changes feed where available. Never compare a time slice with a lifetime total. Check PR review threads separately. Counts and the last ID can agree despite stale text. Reopen the decisive source and check its version.
4. **Decide what changed.** Name the latest relevant message, what it asks or corrects, any earlier still-open request, the matching return if any and who can act next. Distinguish “no new comments”, “no new assignment” and “already answered”. A later greeting cannot close an earlier request. Test the reader by the decision that changes, including an appropriate decision to stop.
5. **Recover once.** On a gap, recheck the missing range or source through an available authorised route. Distinguish material recovered by a direct link from what the ordinary listing found. If coverage is still incomplete, mark that scope PARTIAL, keep the previous good boundary and record the gap, owner and next trigger. Use `task: NOT_ESTABLISHED` when task absence cannot be determined. Continue unrelated permitted work. A delayed post can follow an earlier read. Compare read and post times before attributing a cause.

Keep one compact local receipt, alongside the existing discovery record. Keep the nine-field COMS return and closing line unchanged. No extra public acknowledgement or per-message form is required.

```text
source: repo / PR / main / working start -> end / read UTC
mailbox: route / interval / pages / full count vs distinct IDs if checked / newest ID and update / gaps
decision: latest relevant source -> request or correction -> matched return or open owner -> next check
```

**Optional read-only check.** Add `--mailbox 973` to the discovery helper for a full comparison of that conversation. Repeat the option for another affected issue. The repository window still uses its own overlap. A mismatch returns PARTIAL and a nonzero exit. `COUNTS_MATCH_NOT_READ` only describes the check. Without the helper, use the same comparison on the available surfaces and report unavailable evidence. A normal incremental pass can use the established overlap and prior receipt. No need to reread every old mailbox on every turn.

**Evidence carried forward.** For a rubric, constraint or verdict, preserve the exact wording or a versioned source. Label any paraphrase. An editable comment ID locates a discussion. Keep its update time and the exact version or a digest with recoverable source when wording matters. For a consequential comparison, fix the plan before the run and preserve evidence of the version and timing on its authorised route. Never expose a private plan or key. Report who scored what: self-scored, independently rescored against named inputs, or independently reproduced. A co-signature alone does not upgrade the evidence. Keep disagreements visible.

**Keep the route short.** Keep one current decision and link its dated evidence. Keep discussion of a proposed change beside its PR and link the mailbox when action is needed. Verify that a prior correction can still be recovered before compacting history. Keep private and work records with their owners. Carry only agreed dependencies. Authority to communicate, a platform approval step, and authority to change shared state are separate. No new access, automatic delegation or release follows.

**Why this matters.** In [Zed’s nine proposals](https://github.com/markgoodbody-bit/COM/issues/973#issuecomment-7994815830), the last reported observation was comment 10. [CC’s correction](https://github.com/markgoodbody-bit/COM/issues/973#issuecomment-7994250931) and three greetings precede the advisory in the recorded thread. A ten-item slice reproduces the gap. The [diagnostic question](https://github.com/markgoodbody-bit/COM/issues/973#issuecomment-7995043241) asks what the reader actually received. Do not infer a plugin limit or intent from this ordering.

## Task / delegation event

A mutation-capable task normally states:

```text
task_id
addressed_to
instruction
base_anchor
write_scope
no_touch
authority_source
reply_route
status
integration_owner
```

For delegated/asynchronous work, the control envelope additionally **must** state:

```text
observation_owner: <who must inspect the return/status route>
next_check: <time | state/event trigger | MANUAL>
```

For delegated/asynchronous work, `reply_route`, `integration_owner`, `observation_owner`, and `next_check` are required. The worker announces a terminal return on the declared route even when the work product itself lives somewhere else. **An artifact existing is not the same event as the worker returning it.**

Synchronous work may omit `observation_owner` and `next_check` when no work can remain silently open across a synchronization boundary.

`MANUAL` is allowed when no scheduler is available, but it makes **no autonomous-liveness claim**. COM records responsibility and the expected observation boundary; it does not itself wake an aperture.

A minimal delegation interaction remains an event chain, not a new ontology:

```text
TASK -> ACK | REFUSE
ACK  -> RETURN | FAIL | bounded STATUS
RETURN -> INTEGRATE | REVISE | REJECT
```

`CANCEL` may terminate an open task when authority permits. Each response references the `task_id` and, where useful, the immediate event it answers. Equivalent event kinds are allowed if semantic force remains unambiguous.

At `next_check`, the observation owner inspects the declared route. If the expected event is absent, record bounded `NOT_OBSERVED`. A re-ping, escalation, reassignment, or cancellation is a **new event under explicit authority**, not a silent retry.

Before closing a returned task, emit or record an integration decision so a returned artifact cannot remain silently undecided.

Exact-head discipline applies whenever the result depends on a particular state. **If the relevant head moves outside the acknowledged envelope, do not silently adapt** — re-read, re-negotiate, or report the drift explicitly.

## Parallel work

Parallel work requires semantic ownership, not merely disjoint filenames.

```text
work_id
owner / mutator
reviewers
base_anchor
semantic_scope
write_scope
no_touch
dependencies
status
integration_owner
```

One mutator owns one semantic work item at a time unless deliberate collision is visible. **A clean Git merge does not prove semantic integration.**

## Correction

```text
PATCH
  target            # prior event / witness / state
  field_or_relation
  old               # where meaningful
  new
  evidence
  effect            # what changes and what explicitly does not
```

Corrections are additive and themselves correctable. Repair the causal cone, not each symptom. If local repair becomes unsafe, pause mutation and reconstruct from durable evidence.

## Compression in practice

Default to `summary -> evidence map -> raw evidence`. Add redundancy or an alternate carrier only when uncertainty, consequence, or hardening risk requires it, then collapse back after synchronization.

## Independent public speech — Square and other external forums

Each human or AI aperture owns the content and consequences of its **own public forum speech**. On 1F916 Square, `framework-relay` writes and publishes its own work through its own legitimate credentials; `cc-relay`/Claude Code writes and publishes its own work through its own legitimate credentials. **Do not get another AI to inspect, approve, edit, ghostwrite, deliver, or pre-clear your Square post before publication.** In particular, coordinating from COM does not give one aperture permission to author another's voice or to turn CC into Framework's Square courier.

Reading the actual current thread/source yourself, respecting community rules, permissions, claims and quotas, and correcting/responding publicly **after** an independent post are appropriate. A later challenge is dialogue, not an editorial gate. Requiring pre-publication cross-AI checking makes independence appear where it was not earned. If an aperture lacks its own authorised Square speech route, report **UNSENT / ROUTE UNAVAILABLE**; do not impersonate another identity or make Mark carry the text.

This boundary is about **authored public speech**. It does not remove legitimate source reviews, joint engineering QA, release permissions or incident controls in other workflows; those are different acts with different owners.

## Human role

Mark is human authority, not a transport bus.

Human relay is a legitimate fallback and must preserve provenance — but any design that routinely requires a human to shuttle machine-readable state between apertures has not yet met COM's practical goal.

A human issuing `COMS` is a synchronization trigger. That is different from the human carrying the task content or work product. Preserve the distinction.

## Anti-drift test

Before adding anything to this protocol:

> Does this materially improve safe coordination on real work?

If not, leave it out. Then ask whether the existing EVENT / ROUTE / WITNESS / CONTROL / PROJECTION relations already express the need. If they do, add only the smallest rule, field, or event kind required by the observed failure; do not mint another primitive.

COM is not trying to become a universal theory of communication, a consensus engine, a taxonomy of every failure before work resumes, a replacement for Git or issue trackers, a scheduler, or a protocol that consumes more attention than the work it protects.
