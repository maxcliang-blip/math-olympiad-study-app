#!/usr/bin/env python3
"""
Fix AoPS competition problems in frontend/index.html:
1. Fill empty prompts from source data (or descriptive placeholder for image-based)
2. Fill empty solutions from source data
Source: aops_usable.json
"""
import json
import re
import sys

SRC = json.load(open("aops_usable.json", encoding="utf-8"))

# Build lookup: (src_key, num) -> {prompt, solutions, answer}
lookup = {}
for year, probs in SRC.items():
    for p in probs:
        lookup[(year, p.get("num"))] = p

html = open("frontend/index.html", encoding="utf-8").read()

# Match AoPS problem entries: [num, "prompt", "solution", "answer", [], "AoPS ...", difficulty, "topic"]
pat = re.compile(
    r'\[\s*(\d+)\s*,\s*"((?:[^"\\]|\\.)*)",\s*"((?:[^"\\]|\\.)*)",\s*"((?:[^"\\]|\\.)*)",\s*\[\s*\],\s*("AoPS[^"]*")\s*,\s*(\d+)\s*,\s*("[^"]*")\s*\]'
)

fixed_prompt = 0
fixed_solution = 0
total = 0

def replace_fn(m):
    global fixed_prompt, fixed_solution, total
    total += 1
    num = int(m.group(1))
    old_prompt = m.group(2)
    old_sol = m.group(3)
    old_ans = m.group(4)
    source_quoted = m.group(5)   # "AoPS 2024 AIME I"
    difficulty = m.group(6)      # 1, 2, or 3
    topic_quoted = m.group(7)    # "Algebra"
    
    source = source_quoted.strip('"')
    
    # Parse year from source like "AoPS 2024 AIME I" or "AoPS 2024 AIME II"
    parts = source.replace("AoPS ", "").split()
    year = parts[0]  # "2024"
    if "II" in source:
        src_key = f"{year}_AIME_II"
    else:
        src_key = f"{year}_AIME_I"
    
    src_p = lookup.get((src_key, num))
    new_prompt = old_prompt
    new_sol = old_sol
    
    if src_p:
        sp = src_p.get("problem", "").strip()
        ss = src_p.get("solutions", [])
        
        if not old_prompt.strip() and sp:
            new_prompt = sp
            fixed_prompt += 1
        elif not old_prompt.strip():
            new_prompt = "[Image-based problem \\u2014 prompt not available from scraped source]"
            fixed_prompt += 1
        
        if not old_sol.strip() and ss:
            new_sol = "\\n\\n---\\n\\n".join(ss)
            fixed_solution += 1
    
    def js_escape(s):
        return s.replace("\\", "\\\\").replace('"', '\\"').replace("\n", "\\n")
    
    return (f'[{num}, "{js_escape(new_prompt)}", "{js_escape(new_sol)}", '
            f'"{js_escape(old_ans)}", [], {source_quoted}, {difficulty}, {topic_quoted}]')

new_html, nsubs = pat.subn(replace_fn, html)

if nsubs == 0:
    print("ERROR: No matches found! Pattern may not match.")
    sys.exit(1)

open("frontend/index.html", "w", encoding="utf-8").write(new_html)
print(f"Matched {nsubs} AoPS problem entries")
print(f"Filled {fixed_prompt} empty prompts")
print(f"Filled {fixed_solution} empty solutions")
