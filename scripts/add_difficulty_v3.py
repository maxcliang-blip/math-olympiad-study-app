#!/usr/bin/env python3
"""
Add difficulty ratings to old-format practice sections.
Uses a more robust approach: parse the JS, modify, serialize.
"""
import re
import json

TOPIC_MAP = {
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
    'comb1-lesson': 'Combinatorics', 'comb1-practice': 'Combinatorics',
    'comb2-lesson': 'Combinatorics', 'comb2-practice': 'Combinatorics',
    'comb3-lesson': 'Combinatorics', 'comb3-practice': 'Combinatorics',
    'comb4-lesson': 'Combinatorics', 'comb4-practice': 'Combinatorics',
    'comb5-lesson': 'Combinatorics', 'comb5-practice': 'Combinatorics',
    'comb6-lesson': 'Combinatorics', 'comb6-practice': 'Combinatorics',
    'comp': 'Mixed',
}

def get_difficulty(level_name):
    name = level_name.lower()
    if any(kw in name for kw in ['basic', 'level 1', 'easy', 'intro', 'fundamental']):
        return 1
    elif any(kw in name for kw in ['intermediate', 'level 2', 'medium', 'substitution', 'system']):
        return 2
    elif any(kw in name for kw in ['advanced', 'level 3', 'hard', 'challenge', 'aime']):
        return 3
    elif any(kw in name for kw in ['level 4', 'level 5', 'level 6', 'expert', 'olympiad']):
        return 3
    else:
        return 2

def main():
    html = open('frontend/index.html', encoding='utf-8').read()
    
    # Extract the SECTIONS array content
    arr_start = html.index('const SECTIONS = [')
    state_idx = html.index('// State')
    arr_end = html.rfind('];', arr_start, state_idx) + 2
    arr_text = html[arr_start:arr_end]
    
    # Strategy: Convert the old-format section objects to JSON-compatible format,
    # modify them, then convert back.
    
    # First, let's find all section objects and their positions
    sections = []
    i = 0
    while i < len(arr_text):
        if arr_text[i:i+2] == '\n{':
            start = i + 1  # include the {
            depth = 0
            end = start
            for j, ch in enumerate(arr_text[start:], start):
                if ch == '{': depth += 1
                elif ch == '}': 
                    depth -= 1
                    if depth == 0:
                        end = j + 1
                        break
            obj = arr_text[start:end]
            
            # Check if it's a prac/lesson section
            type_match = re.search(r'type:\s*"([^"]+)"', obj)
            id_match = re.search(r'id:\s*"([^"]+)"', obj)
            if type_match and type_match.group(1) in ('prac', 'lesson') and id_match:
                sid = id_match.group(1)
                if not sid.startswith('aops'):
                    sections.append((sid, type_match.group(1), start, end, obj))
            i = end
        else:
            i += 1
    
    print(f'Found {len(sections)} prac/lesson sections')
    
    # Process each section
    new_arr = list(arr_text)  # Use list for mutable operations
    offset = 0  # Track changes in length
    
    for sid, stype, start, end, obj in sections:
        topic = TOPIC_MAP.get(sid, 'Algebra')
        
        # Find levels array in this section
        levels_idx = obj.find('levels:')
        if levels_idx < 0:
            continue
        
        levels_start = obj.find('[', levels_idx)
        depth = 0
        levels_end = levels_start
        for j, ch in enumerate(obj[levels_start:], levels_start):
            if ch == '[': depth += 1
            elif ch == ']': 
                depth -= 1
                if depth == 0:
                    levels_end = j + 1
                    break
        levels_text = obj[levels_start:levels_end]
        
        # Parse each level
        new_levels_text = levels_text
        level_matches = list(re.finditer(r'\{\s*n:\s*"([^"]+)"', levels_text))
        
        for lm in level_matches:
            level_name = lm.group(1)
            difficulty = get_difficulty(level_name)
            
            # Find probs array for this level
            probs_idx = new_levels_text.find('probs:', lm.start())
            if probs_idx < 0:
                continue
            probs_start = new_levels_text.find('[', probs_idx)
            depth = 0
            probs_end = probs_start
            for j, ch in enumerate(new_levels_text[probs_start:], probs_start):
                if ch == '[': depth += 1
                elif ch == ']': 
                    depth -= 1
                    if depth == 0:
                        probs_end = j + 1
                        break
            probs_text = new_levels_text[probs_start:probs_end]
            
            # Parse problems using a simple state machine
            problems = []
            i = 0
            while i < len(probs_text):
                if probs_text[i] == '[':
                    depth = 0
                    prob_end = i
                    for j, ch in enumerate(probs_text[i:], i):
                        if ch == '[': depth += 1
                        elif ch == ']': 
                            depth -= 1
                            if depth == 0:
                                prob_end = j + 1
                                break
                    prob = probs_text[i:prob_end]
                    problems.append(prob)
                    i = prob_end
                else:
                    i += 1
            
            # Fix each problem
            fixed_problems = []
            for prob in problems:
                # Count elements (commas not in strings)
                elements = 0
                in_string = False
                escape = False
                for ch in prob:
                    if escape:
                        escape = False
                    elif ch == '\\':
                        escape = True
                    elif ch == '"' and not escape:
                        in_string = not in_string
                    elif ch == ',' and not in_string:
                        elements += 1
                elements += 1  # elements = commas + 1
                
                if elements >= 6:
                    # Has source, add difficulty and topic
                    if elements == 7:
                        fixed = prob[:-1] + f', {difficulty}, "{topic}"]'
                    else:
                        fixed = prob[:-1] + f', {difficulty}, "{topic}"]'
                elif elements >= 4:
                    fixed = prob[:-1] + f', [], "{sid}", {difficulty}, "{topic}"]'
                else:
                    fixed = prob
                fixed_problems.append(fixed)
            
            new_probs = '[' + ','.join(fixed_problems) + ']'
            
            # Replace in new_levels_text
            new_levels_text = new_levels_text[:probs_start] + new_probs + new_levels_text[probs_end:]
        
        # Replace levels in obj
        new_obj = obj[:levels_start] + new_levels_text + obj[levels_end:]
        
        # Replace in new_arr
        actual_start = arr_start + start + offset
        actual_end = arr_start + end + offset
        new_arr = list(html)
        new_arr[actual_start:actual_end] = list(new_obj)
        html = ''.join(new_arr)
        offset += len(new_obj) - len(obj)
        
        print(f'Updated {sid} - topic={topic}')
    
    open('frontend/index.html', 'w', encoding='utf-8').write(html)
    print('Done!')

if __name__ == '__main__':
    main()