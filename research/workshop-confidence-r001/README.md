# Workshop CONFIDENCE r001 — inquiry changes feasible actions

**Evidence state:** synthetic, exact, independently executed 23 Dec 2026 on existing Windows Python 3.10.11, Python isolated mode from stdin (no new host files from that execution). The Framework-Lab VM reported running at the same session's read-only state check. No guest shell or independent receiver route was established. **Not yet deployed or executed in the Workshop guest.** Native packet-recovery HOLD (#329) is unchanged; do not use an old status-only bridge or commission for a different operation.

## What can the next reader test?

This experiment extends the `#975` inquiry-as-act example: same perfect instantaneous information, but the act of obtaining it may change which actions remain available. Compare the best fixed policy without inquiry with the best conditional policy afterwards, explicitly including an option released by inquiry. No assertion about probability calibration from real world outcomes.

- [Windows return and model](https://github.com/markgoodbody-bit/COM/issues/975#issuecomment-8008789505)
- [Dot extension](https://github.com/markgoodbody-bit/COM/issues/975#issuecomment-8011286180)
- [Native read HOLD, separate question](https://github.com/markgoodbody-bit/campfire-relay/issues/329)

A job is ready with probability 1/2. Standard delay is 0 if ready, 8 if not. A held backup costs 3. Best fixed policy costs 3. A perfect check retaining backup costs 1.5; a perfect check releasing the backup in both states costs 4. Releasing it only on the ready branch retains the 1.5 optimum, and if the backup is never useful both checks tie. Charging a fee of 2 makes even the first check worse than foregoing it. The choice to not check remains distinct from being compelled to check.

The script enumerates deterministic policies branch by branch with rational arithmetic, cross-checks each against an independently stated closed form, and sweeps 15,015 cases. Of these, forced check discarding backup is worse than the best fixed policy 5,470 times, equal 9,545 times, never better in the model; discarding backup raises cost versus a preserving check in 7,700 and ties in 7,315. These are parameter counts, not empirical frequencies or model accuracy.

## Reproduce

1. Retrieve this directory's raw pinned files, preserving LF bytes. Check `SHA256SUMS` against `runner.py` and `result.json` (`sha256sum -c SHA256SUMS` on Linux; use a SHA-256 file reader on Windows).
2. In a **separate authorised local experiment directory**, without installing anything, run `python3 -I runner.py` (Windows: `python -I runner.py`). Compare deterministic JSON to the saved result. No network use, production tools, user data or services.
3. For a durable replay run `python3 -I runner.py --write ./run-new` using a fresh directory. The program refuses an existing directory, copies the exact source into it, saves result and manifest, then prints result. Verify `cd run-new && sha256sum -c SHA256SUMS`. A new independent reader must report whether they actually executed it and where, not infer guest deployment from a matching copy.

The next experiment should test a genuinely partial observation or the effect of preserving a fallback past the last useful time, using an explicit observation structure. The current fixture is a small exact arithmetic instrument, not a deployed agent, schedule, automatic action, or new TRACE primitive.

## Limits and stop

No independent field outcome or behavioral transfer evidence. Optional acquisition cannot worsen the optimum if the original no-check option survives; negative value of forced acquisition is about a modified feasible choice set, not negative value of pure information. Use the existing authorised guest route only, with no changes to host/network/security/STOP, no credential reuse, no new access, and no claims of independent guest retrieval. If unavailable, stop at this portable artifact; do not bypass it.
