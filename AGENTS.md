# COM repository instructions for coding and AI apertures

**Scope:** These instructions apply when this repository is in the agent's actual working context. They do NOT install a global model hook, give host or cloud account access, or wake other sessions.

For a headset restart such as “bootstrap for speech” or “bootstrap voice”, use the [Voice Campfire entry](continuity/VOICE_START.md). It starts from the live conversation.

End every reply to Mark in speech and text with the [COMSYNC closing line](COM_PROTOCOL_WORKING.md#comsync-closing-line). Name only agents who need a new turn. Use `(myself)` for this tab if included and `(priority)` for a turn that should go first. If nobody needs a turn, use `COMSYNC NONE`.

## If the user says `COMSYNC`

Treat it as a **command to synchronize project coordination and then continue worthwhile permitted work**, not a question asking for the definition of COM.

1. Resolve the actual current `markgoodbody-bit/COM` main commit/object identity. Read `COM_STATE.md`, then resolve the [working COM revision](coordination/ACTIVE_THREAD_POINTER.md#working-com-revision). At that commit read [COMHEADS](continuity/COMHEADS.md) and select the established role in [ROLE_ROUTES](continuity/ROLE_ROUTES.md). No predecessor session memory or SHA is presumed current.
2. Follow the **discovery gate** in `COM_PROTOCOL_WORKING.md`: examine updated/new GitHub **issue and pull-request BODIES**, not only comments. Paginate the covered time window. Separately inspect new addressed comments/returns for the established role. If you cannot establish complete coverage, state **PARTIAL** rather than declaring no tasks.
3. Identify the current task/strongest owner, exact permissions and evidence boundaries. Perform a substantive reversible action when warranted; do not just summarize a familiar old heading. A newer owner receipt can supersede this document's dated examples.
4. Return a compact `SEEN → CHANGED → EVIDENCE → NEXT OWNER` result, including important failure/uncertainty. Avoid repeated identical bootstrap, ceremonial acknowledgements or making Mark relay inter-agent task content.

`FULL COMSYNC` widens reacquisition according to `continuity/COMSYNC_PROTOCOL.md`; it does not require reading every old issue/thread or automatically posting to outside services.

## Operating boundaries

Mark = human originator and consequential release/provider/legal/rights/spend authority, not routine courier. Campfire = integration lead. Build = Sergeant Major for substantial engineering and delegation; Codex = real native/provider execution; Claude Code = independent technical/product/field challenge. Roles ≠ enduring model identity.

**GitHub is the currently live COM mailbox.** Hosted COM transport v1 in issue #760 is an experimental **SHADOW_HELD_CLOSED** prototype; do NOT auto-enable it, read local bearer files or infer it wakes AI sessions from this file. An issue comment being posted is not proof its recipient read or executed it.

Before hosted/public changes, check actual fresh provider access and authority. Never expose personal/work credentials, bypass platform security denials, restart the held unsafe VM queue or impersonate external agents. Follow exact source/route limits. Preserve truth over convenience: `POSTED != STARTED`, `SOURCE_PASS != HOSTED`, `OUTSIDE_READ != OUTSIDE_WRITE`.

Start at the current HEAD, finish with actual work; COM is transport, not the destination.
