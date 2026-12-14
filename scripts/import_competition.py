#!/usr/bin/env python3
"""
Import competition problems from Arquimedes into frontend/index.html as new practice sections.

Fetches problems from specified competitions via the Arquimedes MCP server,
formats them for the app, and inserts them as new sections before 'aime-mock'.

Usage:
  python3 import_competition.py "AMC 10A" "AMC 10B" "AMC 12A" "AMC 12B"
"""
import json
import re
import subprocess
import sys
import os

def arquimedes_sample(competition, limit=15, min_mohs=1.0, max_mohs=10.0):
    """Sample problems from a competition via the Arquimedes MCP."""
    payload = {
        "jsonrpc": "2.0",
        "id": 1,
        "method": "tools/call",
        "params": {
            "name": "arquimedes_sample_problems",
            "arguments": {
                "competition": competition,
                "limit": limit,
                "min_mohs": min_mohs,
                "max_mohs": max_mohs,
            },
        },
    }
    proc = subprocess.run(
        ["/tmp/opencode/arquimedes/.venv/bin/arquimedes-mcp"],
        input=json.dumps(payload),
        capture_output=True,
        text=True,
        timeout=15,
    )
    try:
        resp = json.loads(proc.stdout)
        text = resp["result"]["content"][0]["text"]
        return json.loads(text)
    except Exception as e:
        print(f"  Error sampling {competition}: {e}")
        if proc.stderr:
            print(f"  stderr: {proc.stderr[:200]}")
        return []


def arquimedes_get(problem_id):
    """Get full problem details including answer."""
    payload = {
        "jsonrpc": "2.0",
        "id": 1,
        "method": "tools/call",
        "params": {
            "name": "arquimedes_get_problem",
            "arguments": {
                "problem_id": problem_id,
                "include_solutions": True,
            },
        },
    }
    proc = subprocess.run(
        ["/tmp/opencode/arquimedes/.venv/bin/arquimedes-mcp"],
        input=json.dumps(payload),
        capture_output=True,
        text=True,
        timeout=15,
    )
    try:
        resp = json.loads(proc.stdout)
        text = resp["result"]["content"][0]["text"]
        return json.loads(text)
    except Exception as e:
        print(f"  Error getting {problem_id}: {e}")
        return None


def format_answer(answer):
    """Convert Arquimedes answer to app format."""
    if not answer:
        return ""
    if isinstance(answer, dict):
        val = answer.get("value", "")
        letter = answer.get("letter", "")
        if letter and val:
            return f"{letter} ({val})"
        return val or ""
    return str(answer)


def difficulty_from_mohs(mohs):
    """Map Mohs difficulty (1-10) to app difficulty (1-3)."""
    if mohs is None:
        return 2
    if mohs < 4.0:
        return 1  # Easy
    elif mohs < 7.0:
        return 2  # Medium
    else:
        return 3  # Hard


def make_section(comp_id, comp_title, comp_group, problems):
    """Build a section object for the app."""
    levels = {1: [], 2: [], 3: []}
    for p in problems:
        mohs = p.get("difficulty", {}).get("mohs") if p.get("difficulty") else None
        d = difficulty_from_mohs(mohs)
        pid = p.get("id", "").replace("prob.", "")
        prompt = p.get("statement", "")
        answer = format_answer(p.get("answer"))
        levels[d].append([pid, prompt, "", answer, [], comp_id, d, comp_group])

    sections = []
    diff_names = {1: "Level 1 (Easy)", 2: "Level 2 (Medium)", 3: "Level 3 (Hard)"}
    for diff in [1, 2, 3]:
        probs = levels[diff]
        if not probs:
            continue
        sec_id = f"{comp_id}-diff{diff}"
        sections.append({
            "id": sec_id,
            "title": f"{comp_title} {diff_names[diff]}",
            "sub": f"{comp_title} {diff_names[diff]} — {len(probs)} problems",
            "type": "prac",
            "group": comp_group,
            "levels": [{"n": diff_names[diff], "probs": probs}],
        })
    return sections


def insert_sections(html, sections):
    """Insert sections into frontend/index.html before 'aime-mock'."""
    arr_start = html.index("const SECTIONS = [")
    state_idx = html.index("// State")
    arr_end = html.rfind("];", arr_start, state_idx) + 2

    for section in sections:
        if section["id"] in html[arr_start:arr_end]:
            print(f"  Section {section['id']} already present, skipping")
            continue

        insert_pos = arr_end - 2
        pre = html[insert_pos - 3 : insert_pos]
        comma = ",\n" if not pre.rstrip().endswith(",") else "\n"

        section_json = json.dumps(section, ensure_ascii=False, separators=(",", ":"))
        html = (
            html[:insert_pos]
            + comma
            + "  "
            + section_json
            + "\n"
            + html[insert_pos:]
        )
        arr_end = html.rfind("];", arr_start, state_idx) + 2

    return html


def main():
    competitions = sys.argv[1:]
    if not competitions:
        print("Usage: python3 import_competition.py \"Competition Name\" [...]")
        print('Example: python3 import_competition.py "AMC 10A" "AMC 10B" "AMC 12A"')
        return

    html = open("frontend/index.html", encoding="utf-8").read()

    all_sections = []
    for comp in competitions:
        print(f"\nFetching {comp} ...")
        problems = arquimedes_sample(comp, limit=15)
        print(f"  Sampled {len(problems)} problems")

        # Get full details for each (to ensure we have answers)
        detailed = []
        for p in problems:
            pid = p.get("id", "")
            full = arquimedes_get(pid)
            if full:
                detailed.append(full)
            else:
                detailed.append(p)
        problems = detailed

        comp_id = comp.lower().replace(" ", "-").replace("&", "and")
        comp_group = f"{comp} Problems"
        sections = make_section(comp_id, comp, comp_group, problems)
        all_sections.extend(sections)
        for s in sections:
            print(f"  {s['id']}: {len(s['levels'][0]['probs'])} problems")

    html = insert_sections(html, all_sections)
    open("frontend/index.html", "w", encoding="utf-8").write(
        html
    )
    print(f"\nDone. Added {len(all_sections)} sections.")


if __name__ == "__main__":
    main()
