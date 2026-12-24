#!/usr/bin/env python3
"""Exact, offline experiment: acquisition can change the feasible action set.
No external dependencies, live state, claims about people, or network.
"""
from __future__ import annotations
import argparse
from fractions import Fraction as F
import hashlib
import itertools
import json
from pathlib import Path

VERSION = "confidence-inquiry-001"
BASE = {"ready": {"standard": 0, "backup": 3},
        "not_ready": {"standard": 8, "backup": 3}}
ACTIONS = ("standard", "backup")
STATES = ("ready", "not_ready")

def expectation(p, values):
    return p * values["ready"] + (1-p) * values["not_ready"]

def fixed_policy(p, costs, options):
    return min(expectation(p, {s: costs[s][a] for s in STATES}) for a in options)

def conditioned_policy(p, costs, options_by_state):
    if not all(options_by_state[s] for s in STATES):
        raise ValueError("Need a feasible continuation in every state")
    return min(expectation(p, dict(zip(STATES, (costs[s][a] for s,a in zip(STATES, choices)))))
               for choices in itertools.product(*(options_by_state[s] for s in STATES)))

def case(name, p, costs, check_options, fee=F(0)):
    baseline = fixed_policy(p, costs, ACTIONS)
    check = conditioned_policy(p, costs, check_options) + fee
    return {"name":name, "p":str(p), "costs":costs, "check_options":check_options,
            "fee":str(fee), "no_check":str(baseline), "forced_check":str(check),
            "optional_check":str(min(baseline,check)),
            "net_check_value":str(baseline-check)}

def build():
    both = {s:ACTIONS for s in STATES}
    lost = {s:("standard",) for s in STATES}
    lost_only_if_ready = {"ready":("standard",),"not_ready":ACTIONS}
    contrasted = {"ready":{"standard":0,"backup":9},"not_ready":{"standard":8,"backup":9}}
    cases = [
        case("truthful check retains backup",F(1,2),BASE,both),
        case("truthful check relinquishes backup",F(1,2),BASE,lost),
        case("relinquish backup only when ready",F(1,2),BASE,lost_only_if_ready),
        case("backup irrelevant to either outcome",F(1,2),contrasted,lost),
        case("retaining backup but check fee exceeds gain",F(1,2),BASE,both,F(2)),
    ]
    expected = [("3","3/2","3/2"),("3","4","3"),("3","3/2","3/2"),
                ("4","4","4"),("3","7/2","3")]
    for row,wanted in zip(cases,expected):
        actual = tuple(row[k] for k in ("no_check","forced_check","optional_check"))
        if actual != wanted: raise AssertionError((row["name"],actual,wanted))
    counts = {"cases":0,"option_loss_increases":0,"option_loss_equal":0,
              "forced_check_hurts":0,"forced_check_ties":0,"forced_check_helps":0}
    for k,good,bad,backup in itertools.product(range(21),range(5),range(13),range(13)):
        if good > bad: continue
        p=F(k,20)
        costs={"ready":{"standard":good,"backup":backup},
               "not_ready":{"standard":bad,"backup":backup}}
        baseline=fixed_policy(p,costs,ACTIONS)
        preserve=conditioned_policy(p,costs,both)
        consume=conditioned_policy(p,costs,lost)
        oracle_baseline=min(p*good+(1-p)*bad,F(backup))
        oracle_preserve=p*min(good,backup)+(1-p)*min(bad,backup)
        oracle_consume=p*good+(1-p)*bad
        if (baseline,preserve,consume)!=(oracle_baseline,oracle_preserve,oracle_consume):
            raise AssertionError("Independent formula mismatch")
        if not (preserve<=baseline<=consume):
            raise AssertionError("Set inclusion theorem failed")
        counts["cases"] += 1
        counts["option_loss_increases" if consume>preserve else "option_loss_equal"] += 1
        counts["forced_check_hurts" if consume>baseline else
               "forced_check_ties" if consume==baseline else "forced_check_helps"] += 1
    return {"experiment": VERSION, "scope":"synthetic exact rational arithmetic only",
        "sources":["https://github.com/markgoodbody-bit/COM/issues/975#issuecomment-8011286180",
                   "https://github.com/markgoodbody-bit/COM/issues/975#issuecomment-8008789505"],
        "cases":cases,"sweep":counts,
        "caution":"Optional acquisition never worsens the optimum if the original no-check option remains feasible. No field, behavioral, transfer or universal confidence claim."}

def encoded(obj):
    return (json.dumps(obj,sort_keys=True,indent=2)+"\n").encode("utf-8")

def main():
    cli=argparse.ArgumentParser(description=__doc__)
    cli.add_argument("--write",type=Path,help="new result directory; refuses existing directory")
    a=cli.parse_args()
    result=encoded(build())
    if a.write:
        dest=a.write
        dest.mkdir(parents=False,exist_ok=False)
        src=Path(__file__).read_bytes()
        files={"runner.py":src,"result.json":result}
        for name,data in files.items():
            with (dest/name).open("xb") as f: f.write(data)
        with (dest/"SHA256SUMS").open("xb") as f:
            f.write("".join(f"{hashlib.sha256(data).hexdigest()}  {name}\n" for name,data in sorted(files.items())).encode("ascii"))
    print(result.decode(),end="")

if __name__=="__main__":
    main()
