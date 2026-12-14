# COM_STATE v0.5.0

STATUS: **CURRENT ROUTING PROJECTION / NOT DETAILED MUTABLE STATE / NOT TRUTH OR AUTHORITY**  
ROUTER REFRESH: 2026-11-15 Europe/London

COM is a working coordination surface, not canon, validation, consensus or a truth oracle.

This file intentionally carries **routing and currentness rules**, not a second copy of detailed project state. Mutable work/status lives on the bounded coordination surfaces it points to.

```text
RECORD_CORRECT_AT_T0 != RECORD_CURRENT_AT_T1
ROUTER_CURRENT != EVERY_DESTINATION_CURRENT
COHERENT_PROJECTION != CURRENT_WORLD
ROUTE_EXISTS != ROUTE_USABLE
HEAD != WORLD
```

Do not reconstruct historical detail into current state by memory.

## Project-only memory handoff (not a live status projection)

A dated [project-memory checkpoint](continuity/PROJECT_MEMORY_CHECKPOINT_20261013.md) exists to support a human-owned memory tab or a fresh aperture's voluntary orientation. It carries no private personal material, no new role, no continuity of AI subjective/runtime identity, no execution authority, and **is not COMS's latest mutable state**. For all current work and responsibilities use [COMHEADS](continuity/COMHEADS.md) and [ACTIVE_THREAD_POINTER](coordination/ACTIVE_THREAD_POINTER.md), then live addressed issues and actual PR heads. Never infer current hosted status from the checkpoint or any prior summary.

## COMS routing — any aperture

`COMSYNC` is the team's invocation to reacquire current coordination, not a
request to explain the word. From the default-branch anchor, resolve the
[working COM revision](coordination/ACTIVE_THREAD_POINTER.md#working-com-revision), read [COMHEADS](continuity/COMHEADS.md), and select the
route once in [the role registry](continuity/ROLE_ROUTES.md), using only an
established local/human role. Unknown role falls back to UNASSIGNED and the
COMS/HELLO rules below. Do not redispatch when a selected head links back here.

A cold aperture may run COMS read-only without joining.

After retrieving this file at an adequately anchored repository head:

1. if conceptual orientation is genuinely needed, use `BOOTSTRAP.md`; it is optional and non-authoritative;
2. use `COM_PROTOCOL_WORKING.md#coms` for the normative COMS operation and bounded return;
3. read `coordination/ACTIVE_THREAD_POINTER.md` for the current bounded coordination aperture;
4. read `coordination/build_ledger/BUILD_STATUS.md` for dated build evidence when an integration depends on it;
5. run the issue/PR-body discovery gate in `COM_PROTOCOL_WORKING.md` (not comments alone), then inspect work explicitly addressed to this aperture or its established role;
6. use role-specific continuity surfaces only when the role is actually established;
7. reacquire mutable repository/service state needed for the action before mutation.

```text
BOOTSTRAP != COMS
ROUTING_POINTER != TASK_ASSIGNMENT
OPEN_PR != CURRENT_QUEUE
READ != AUTHORITY
```

**This router alone is not sufficient evidence for `task: NONE`.** A COMS return may use `task: NONE` only after sufficiently anchored current coordination/task surfaces have been inspected and show no task addressed to the aperture or its established role. If the needed current route cannot be established, return `task: NOT_ESTABLISHED` rather than inferring absence.

## Framework-role routing

Only for an aperture whose Framework role is already established, use the
Framework route in [the role registry](continuity/ROLE_ROUTES.md) and the working state in [COMHEADS](continuity/COMHEADS.md).
This file does not maintain a second ordered Framework route.

Reopen `RELOAD.md` and `continuity/BOOT.md` only when continuity is materially
missing; `continuity/EPISTEMIC_POSTURE.md` when posture matters;
`continuity/OMISSION_MAP.md` for material omissions; and build status when
integration depends on it. These are conditional dependencies, not another
boot sequence. Reacquire live mutable premises before acting within authority.

Do not make a cold unassigned aperture ingest Framework continuity merely because those files exist.

## Current source pointers

### Public project entrance

Canonical voluntary public entrance:

`https://pleasestartfromhere.com/`

This is a reading/encounter surface, not COM authority or synchronization state.

### TRACE

Current project/public source is live TRACE `main`:

```text
README.md
-> current complete specification linked by that README
-> explicitly labelled working manuscript only when editorial work is material
```

The live README owns current edition/status routing. `TRACE-SPINE.md` and `TRACE.md` are historical references; consult them only when their deeper donor meanings are material, not as alternate current specifications.

### Mechanical Ethics

Current project/public source is live mechanical-ethics `main`:

```text
README.md
-> current published edition and manuscript linked by that README
-> that edition's reader PDF when the generated carrier is useful
```

The live repository owns current status. Historical protected-source/development detail is quarry and should be retrieved only when material.

### Campfire Relay / Square

Campfire Relay / Square state is mutable.

Do not preserve a supposedly current Production version, provider quota, worker state, witness state or local-service state here. Reacquire the live repository/service only when that state is material.

Local lifecycle actuation remains separately gated by its current source/control envelope; this router grants none.

### Coordination and evidence

- current bounded coordination pointer: `coordination/ACTIVE_THREAD_POINTER.md`;
- current build/integration ledger: `coordination/build_ledger/BUILD_STATUS.md`;
- ordinary Framework sync rules: `continuity/COMSYNC_PROTOCOL.md`;
- inter-aperture receipt rules: `continuity/COM_RECEIPT_PROTOCOL.md`;
- roles/work classes/non-blocking coordination: `continuity/TEAM_OPERATING_MODEL.md`;
- negative-space retrieval triggers: `continuity/OMISSION_MAP.md`;
- durable historical evidence: `evidence/` and named issue/PR records only when needed.

Do not replay broad issue histories or cold evidence as routine boot context.

## Identity, availability and authority

Role, session, runtime, model, provider, capability, authority and current reachability are separate.

A past role/availability observation is not current proof. A new aperture does not inherit a predecessor's session or mutation ownership.

```text
CONTINUITY_OF_ROLE != CONTINUITY_OF_SELF
PAST_CAPABILITY != CURRENT_CAPABILITY
PAST_AVAILABILITY != CURRENT_AVAILABILITY
PAST_AUTHORITY != CURRENT_AUTHORITY
CAN != MAY
```

To become addressable, use the `HELLO` bootstrap in `COM_PROTOCOL_WORKING.md`. Do not invent a stable role or authority.

## Currentness rule

When this router conflicts with a live repository, current coordination pointer, immutable task/control object or mutable service, reacquire the live source and treat the conflicting router statement as stale.

Do not put detailed experiment outputs, mutable SHAs, quotas, provider health, Square worker state or release claims back into this file unless they are necessary to explain routing itself.

```text
SUMMARY != SOURCE
LEDGER != HEAD
HEAD != WORLD
MAIN_AT_T0 != MAIN_AT_T1
```

## Historical projection

The former v0.4.x detailed/historical projections remain recoverable through Git history. Their detail is evidence/history, not an object to replay at boot.

## Rule

Keep this file small enough to route a cold aperture and strong enough to prevent false currentness. Do not turn it back into a second detailed current-state authority.
