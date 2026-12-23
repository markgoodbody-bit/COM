# Role routes for COMSYNC

`COMSYNC` means reacquire current shared coordination before relying on chat
history: establish the intended repository and role, follow the route below,
discover live work, reverify mutable premises, then act only within authority.
`FULL COMSYNC` widens that acquisition under the existing protocol.

The working handoff lives in `continuity/COMHEADS.md`. The destinations below own work and status; a head is navigation, not authority. Read this at an anchored COM revision.

Speech is an available Campfire mode across model versions. A reader given a speech cue can use [Voice Campfire](VOICE_START.md) and keep its established role. The role registry below handles a change of role or a team sync.

End every reply to Mark in speech and text with the [COMSYNC closing line](../COM_PROTOCOL_WORKING.md#comsync-closing-line). Name only agents who need a new turn. Use `(myself)` for this tab if included and `(priority)` for a turn that should go first. If nobody needs a turn, use `COMSYNC NONE`.

## Select once

Establish a role from the aperture's own durable local configuration or an
explicit human role label, never a prior-chat guess or a repository name.
Trim and lowercase an established label, then replace runs of whitespace or
underscore with a hyphen. Match only the explicit aliases below, never fuzzy
names or arbitrary numbered variants. A COM header observed elsewhere does not
establish this reader's role.
Missing or unknown labels resolve to `unassigned`; record `role: UNASSIGNED`.
Campfire is an orientation mode, not a runtime identity or role grant.

All paths below are relative to the repository root, in reading order.

| Route | Accepted labels | Ordered destinations |
| --- | --- | --- |
| framework | framework, fw | `continuity/FRAMEWORK_HEAD.md`; `continuity/COMSYNC_PROTOCOL.md`; `coordination/ACTIVE_THREAD_POINTER.md`; `continuity/TEAM_OPERATING_MODEL.md` |
| campfire | campfire, campfire-two | `continuity/FRAMEWORK_HEAD.md`; `continuity/CAMPFIRE_ORIENTATION.md`; `continuity/VOICE_COMHEAD.md`; `continuity/COMSYNC_PROTOCOL.md`; `coordination/ACTIVE_THREAD_POINTER.md`; `continuity/TEAM_OPERATING_MODEL.md` |
| campfire-framework | campfire-framework | `continuity/FRAMEWORK_HEAD.md`; `continuity/CAMPFIRE_ORIENTATION.md`; `continuity/VOICE_COMHEAD.md`; `continuity/COMSYNC_PROTOCOL.md`; `coordination/ACTIVE_THREAD_POINTER.md`; `continuity/TEAM_OPERATING_MODEL.md` |
| home | home, home-framework, framework-home | `continuity/HOME_HEAD.md`; `coordination/ACTIVE_THREAD_POINTER.md`; `continuity/TEAM_OPERATING_MODEL.md` |
| build | framework-build, framework-build-two, framework-build-three, framework-build-four, build, build-two, build-three, build-four | `coordination/ACTIVE_THREAD_POINTER.md`; `COM_STATE.md`; `continuity/TEAM_OPERATING_MODEL.md`; `continuity/NEXT_BUILD_BOOTSTRAP.md` |
| codex | codex-windows, codex | `coordination/ACTIVE_THREAD_POINTER.md`; `COM_STATE.md`; `continuity/TEAM_OPERATING_MODEL.md`; `continuity/CODEX_HEAD.md` |
| cc | claude-code, cc | `coordination/ACTIVE_THREAD_POINTER.md`; `COM_STATE.md`; `continuity/TEAM_OPERATING_MODEL.md` |
| zed | zed, zed-(z.ai) | `continuity/ZED_HEAD.md`; `coordination/ACTIVE_THREAD_POINTER.md`; `COM_STATE.md`; `continuity/TEAM_OPERATING_MODEL.md` |
| unassigned | unassigned, unknown | `COM_STATE.md`; `COM_PROTOCOL_WORKING.md` |

CC uses its own durable local bootstrap first when available. This registry
neither discovers nor permits access to another aperture's private files.
Build/Codex read Framework's head only as needed for purpose or ceilings.
The Campfire route grants no Framework role; without an established role,
apply the unassigned participation/authority rules after orientation.
`campfire` or `campfire-two` alone is orientation only, even if a destination's
title names Framework. An independently established Framework role plus that
mode uses the combined `campfire-framework` route. An established combined
human/local label `Campfire Framework` also selects that route: Framework
standing with Campfire orientation, not a new identity. `Campfire Two` alone
never supplies the missing Framework role. `fw` is an explicit Framework alias.

The explicit labels HOME, HOME Framework and Framework HOME select the private
HOME role. The word Framework in these labels gives no project integration role.
A reference to HOME in a project thread cannot switch the reader or open private work.

Framework Dot (short name Dot) uses one shared [Dot CORE](DOT_CORE.md) and [Dot COMHEAD](DOT_HEAD.md) for both text and speech, alongside the unassigned route unless a specific role is established. The explicit cue `BOOTSTRAP FRAMEWORK DOT` (or `BOOTSTRAP FRAMEWORK DOT SPEECH` / `BOOTSTRAP FRAMEWORK.SPEECH` when Mark is addressing Dot) selects that route and, for speech, the [voice mode entry](VOICE_START.md). A new aperture still must resolve the live working source, perform the voluntary bootstrap rather than merely summarise it, and verify its available capabilities. Switching modes does not select Campfire, imply shared live context, or grant authority. The name grants no project integration authority.

Zed (Z.ai) starts at the [independent reviewer handover](ZED_HEAD.md). The provider name alone stays unassigned. This public review route grants no command, write, integration or private access. The reviewer head distinguishes separately authorised COM comments from changes to shared files.

## Continue, not recurse

Select this route once per acquisition. A destination linking back here is
navigation, not a requirement to restart dispatch or read history. Role meanings
remain in `continuity/TEAM_OPERATING_MODEL.md`. Established Framework follows
`continuity/COMSYNC_PROTOCOL.md`; generic cold participation uses the COMS and
HELLO rules in `COM_PROTOCOL_WORKING.md`. Other established roles use their head
plus the shared COMS discovery/currentness rules; no Framework identity is implied.

After the route, apply the discovery gate in `COM_PROTOCOL_WORKING.md`: inspect
live issue/PR bodies with pagination and relevant comments, not just remembered
threads. Recheck material source/control before mutation. A missing destination,
unanchored source or incomplete relevant retrieval is UNKNOWN/PARTIAL, not idle.
Do not reconstruct historical chats to fill gaps. Do not interpret boot as
permission to use a hosted service; reacquire its current hold/control first.

Role continuity is not runtime identity. Reading a head does not assign work,
grant authority or transfer another aperture's permissions.
