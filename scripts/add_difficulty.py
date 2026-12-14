#!/usr/bin/env python3
"""
Add difficulty ratings to old-format practice sections.
Old format: id: "name", probs: [[num, prompt, solution, answer], ...]
MATH format: "id": "name", probs: [[num, prompt, solution, answer, [], source, difficulty, topic], ...]

We need to add difficulty and topic to old format.
"""
import re

# Topic mapping based on section group
TOPIC_MAP = {
    # Algebra
    'sym-practice': 'Algebra', 'aime-sym': 'Algebra',
    'ineq-lesson': 'Algebra', 'ineq-practice': 'Algebra', 'aime-ineq': 'Algebra',
    'ineq2-lesson': 'Algebra', 'ineq2-practice': 'Algebra',
    'seq-lesson': 'Algebra', 'seq-practice': 'Algebra',
    'poly-lesson': 'Algebra', 'poly-practice': 'Algebra',
    'vieta-lesson': 'Algebra', 'vieta-practice': 'Algebra', 'aime-vieta': 'Algebra',
    'newton-lesson': 'Algebra', 'newton-practice': 'Algebra',
    'fe-lesson': 'Algebra', 'fe-practice': 'Algebra',
    'fe2-lesson': 'Algebra', 'fe2-practice': 'Algebra',
    'log-lesson': 'Algebra', 'log-practice': 'Algebra',
    'cx-lesson': 'Algebra', 'cx-practice': 'Algebra',
    'intp-lesson': 'Algebra', 'intp-practice': 'Algebra',
    'alg1-practice': 'Algebra', 'aime-sym': 'Algebra', 'aime-ineq': 'Algebra', 'aime-vieta': 'Algebra',
    
    # Geometry
    'geo1-lesson': 'Geometry', 'geo1-practice': 'Geometry',
    'geo2-lesson': 'Geometry', 'geo2-practice': 'Geometry',
    'geo3-lesson': 'Geometry', 'geo3-practice': 'Geometry',
    'geo4-lesson': 'Geometry', 'geo4-practice': 'Geometry',
    'geo5-lesson': 'Geometry', 'geo5-practice': 'Geometry',
    'geo6-lesson': 'Geometry', 'geo6-prac': 'Geometry',
    'geo7-lesson': 'Geometry', 'geo7-prac': 'Geometry',
    'geo8-lesson': 'Geometry', 'geo8-prac': 'Geometry',
    'geo9-lesson': 'Geometry', 'geo9-prac': 'Geometry',
    'coord-lesson': 'Geometry', 'coord-practice': 'Geometry',
    'lemma-lesson': 'Geometry', 'lemma-practice': 'Geometry',
    'geo3d-lesson': 'Geometry', 'geo3d-practice': 'Geometry',
    
    # Number Theory
    'nt1-lesson': 'Number Theory', 'nt1-practice': 'Number Theory',
    'nt2-lesson': 'Number Theory', 'nt2-practice': 'Number Theory',
    'nt3-lesson': 'Number Theory', 'nt3-practice': 'Number Theory',
    'nt4-lesson': 'Number Theory', 'nt4-practice': 'Number Theory',
    'nt5-lesson': 'Number Theory', 'nt5-practice': 'Number Theory',
    'nt6-lesson': 'Number Theory', 'nt6-practice': 'Number Theory',
    'nt7-lesson': 'Number Theory', 'nt7-practice': 'Number Theory',
    'nt8-lesson': 'Number Theory', 'nt8-practice': 'Number Theory',
    'aime-nt': 'Number Theory',
    'qr-lesson': 'Number Theory', 'qr-practice': 'Number Theory',
    'order-lesson': 'Number Theory', 'order-practice': 'Number Theory',
    
    # Combinatorics
    'comb1-lesson': 'Combinatorics', 'comb1-practice': 'Combinatorics',
    'comb2-lesson': 'Combinatorics', 'comb2-practice': 'Combinatorics',
    'comb3-lesson': 'Combinatorics', 'comb3-practice': 'Combinatorics',
    'comb4-lesson': 'Combinatorics', 'comb4-practice': 'Combinatorics',
    'comb5-lesson': 'Combinatorics', 'comb5-practice': 'Combinatorics',
    'comb6-lesson': 'Combinatorics', 'comb6-practice': 'Combinatorics',
    
    # Comp (mixed)
    'comp': 'Mixed',
}

# Difficulty mapping based on level name
def get_difficulty(level_name):
    name = level_name.lower()
    if any(kw in name for kw in ['basic', 'level 1', 'easy', 'intro', 'fundamental']):
        return 1
    elif any(kw in name for kw in ['intermediate', 'level 2', 'medium', 'substitution', 'system']):
        return 2
    elif any(kw in name for kw in ['advanced', 'level 3', 'hard', 'challenge', 'aime']):
        return 3
    elif any(kw in name for kw in ['level 4', 'level 5', 'level 6', 'expert', 'olympiad']):
        return 3  # cap at 3
    else:
        return 2  # default medium

def main():
    html = open('frontend/index.html', encoding='utf-8').read()
    
    arr_start = html.index('const SECTIONS = [')
    state_idx = html.index('// State')
    arr_end = html.rfind('];', arr_start, state_idx) + 2
    arr_text = html[arr_start:arr_end]
    
    # Find all section objects
    sections = []
    matches = list(re.finditer(r'\n\s*\{', arr_text))
    for m in matches:
        start = m.start()
        depth = 0
        end = start
        for i, ch in enumerate(arr_text[start:], start):
            if ch == '{': depth += 1
            elif ch == '}': 
                depth -= 1
                if depth == 0:
                    end = i + 1
                    break
        obj = arr_text[start:end]
        
        # Check if it's a practice/lesson section
        type_match = re.search(r'type:\s*\"([^\"]+)\"', obj)
        if type_match and type_match.group(1) in ('prac', 'lesson'):
            id_match = re.search(r'id:\s*\"([^\"]+)\"', obj)
            if id_match:
                sections.append((id_match.group(1), type_match.group(1), start, end, obj))
    
    print(f'Found {len(sections)} prac/lesson sections')
    
    # Build new array text
    new_arr = arr_text
    changes = 0
    
    for sid, stype, start, end, obj in sections:
        topic = TOPIC_MAP.get(sid, 'Algebra')
        
        # Find levels array
        levels_idx = obj.find('levels:')
        if levels_idx < 0:
            continue
        
        # Find the start of levels array
        levels_start = obj.find('[', levels_idx)
        depth = 0
        levels_end = levels_start
        for i, ch in enumerate(obj[levels_start:], levels_start):
            if ch == '[': depth += 1
            elif ch == ']': 
                depth -= 1
                if depth == 0:
                    levels_end = i + 1
                    break
        levels_text = obj[levels_start:levels_end]
        
        # Parse each level
        new_levels = levels_text
        level_matches = list(re.finditer(r'\{\s*n:\s*\"([^\"]+)\"', levels_text))
        
        for i, lm in enumerate(level_matches):
            level_name = lm.group(1)
            difficulty = get_difficulty(level_name)
            
            # Find the probs array for this level
            probs_idx = new_levels.find('probs:', lm.start())
            if probs_idx < 0:
                continue
            probs_start = new_levels.find('[', probs_idx)
            depth = 0
            probs_end = probs_start
            for j, ch in enumerate(new_levels[probs_start:], probs_start):
                if ch == '[': depth += 1
                elif ch == ']': 
                    depth -= 1
                    if depth == 0:
                        probs_end = j + 1
                        break
            probs_text = new_levels[probs_start:probs_end]
            
            # Replace each problem: [num, prompt, sol, ans] -> [num, prompt, sol, ans, [], topic, difficulty]
            # Or [num, prompt, sol, ans, [], source] -> [num, prompt, sol, ans, [], source, difficulty, topic]
            
            def fix_problem(match):
                prob = match.group(0)
                # Count elements
                # Simple approach: add difficulty and topic before closing ]
                if prob.count('[') == 1:  # simple array
                    # Check if it already has 6+ elements
                    if prob.count(',') >= 5:
                        # Has source, add difficulty, topic
                        return prob.rstrip(']') + f', {difficulty}, \"{topic}\"]'
                    else:
                        # Has 4 elements, add [], source, difficulty, topic
                        return prob.rstrip(']') + f', [], \"{sid}\", {difficulty}, \"{topic}\"]'
                return prob
            
            new_probs = re.sub(r'\[\s*\d+\s*,.*?\]\s*(?=,|\])', fix_problem, probs_text, flags=re.DOTALL)
            
            # Replace in new_levels
            new_levels = new_levels[:probs_start] + new_probs + new_levels[probs_end:]
        
        # Replace levels in obj
        new_obj = obj[:levels_start] + new_levels + obj[levels_end:]
        
        # Replace in new_arr
        new_arr = new_arr[:start] + new_obj + new_arr[end:]
        changes += 1
        print(f'Updated {sid} ({stype}) - topic={topic}')
    
    print(f'Total changes: {changes}')
    
    # Replace in full html
    html = html[:arr_start] + new_arr + html[arr_end:]
    
    open('frontend/index.html', 'w', encoding='utf-8').write(html)
    print('Done!')

if __name__ == '__main__':
    main()