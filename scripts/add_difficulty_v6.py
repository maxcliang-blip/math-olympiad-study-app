#!/usr/bin/env python3
"""
Add difficulty ratings to old-format practice sections.
Build complete replacement for each section, then apply once.
"""
import re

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

def find_matching_bracket(text, start, open_char='[', close_char=']'):
    depth = 0
    for i, ch in enumerate(text[start:], start):
        if ch == open_char: depth += 1
        elif ch == close_char: 
            depth -= 1
            if depth == 0:
                return i + 1
    return -1

def parse_problems(probs_text):
    """Parse problems array into list of problem strings"""
    problems = []
    i = 1  # Skip opening [
    while i < len(probs_text):
        if probs_text[i] == '[':
            end = find_matching_bracket(probs_text, i)
            if end > 0:
                problems.append(probs_text[i:end])
                i = end
            else:
                break
        else:
            i += 1
    return problems

def count_elements(prob):
    count = 0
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
            count += 1
    return count + 1

def fix_problem(prob, sid, topic, level_name):
    prob = prob.strip()
    if not prob.startswith('[') or not prob.endswith(']'):
        return prob
    elements = count_elements(prob)
    difficulty = get_difficulty(level_name)
    if elements >= 6:
        if elements == 7:
            return prob[:-1] + f', {difficulty}, "{topic}"]'
        else:
            return prob[:-1] + f', {difficulty}, "{topic}"]'
    elif elements >= 4:
        return prob[:-1] + f', [], "{sid}", {difficulty}, "{topic}"]'
    return prob

def process_levels_text(levels_text, sid, topic):
    """Process all levels in the levels array"""
    # Find all level objects with their positions
    levels = []
    i = 0
    while i < len(levels_text):
        if levels_text[i] == '{':
            end = find_matching_bracket(levels_text, i, '{', '}')
            if end > 0:
                level_obj = levels_text[i:end]
                # Extract level name
                name_match = re.search(r'n:\s*"([^"]+)"', level_obj)
                level_name = name_match.group(1) if name_match else ''
                levels.append((i, end, level_name, level_obj))
                i = end
            else:
                break
        else:
            i += 1
    
    # Process each level
    new_levels = list(levels_text)
    offset = 0
    
    for start, end, level_name, level_obj in levels:
        actual_start = start + offset
        actual_end = end + offset
        
        # Find probs array in this level
        probs_idx = level_obj.find('probs:')
        if probs_idx < 0:
            continue
        probs_start = level_obj.find('[', probs_idx)
        probs_end = find_matching_bracket(level_obj, probs_start)
        if probs_end < 0:
            continue
        
        probs_text = level_obj[probs_start:probs_end]
        
        # Parse problems
        problems = parse_problems(probs_text)
        fixed_problems = []
        for prob in problems:
            fixed = fix_problem(prob, sid, topic, level_name)
            fixed_problems.append(fixed)
        
        new_probs = '[' + ','.join(fixed_problems) + ']'
        
        # Replace in new_levels
        probs_actual_start = actual_start + probs_start
        probs_actual_end = actual_start + probs_end
        new_levels[probs_actual_start:probs_actual_end] = list(new_probs)
        offset += len(new_probs) - (probs_end - probs_start)
    
    return ''.join(new_levels)

def main():
    html = open('frontend/index.html', encoding='utf-8').read()
    
    arr_start = html.index('const SECTIONS = [')
    state_idx = html.index('// State')
    arr_end = html.rfind('];', arr_start, state_idx) + 2
    arr_text = html[arr_start:arr_end]
    
    # Find all old-format prac/lesson sections
    sections_to_fix = []
    i = 0
    while i < len(arr_text):
        match = re.search(r'id:\s*"([^"]+)"', arr_text[i:])
        if not match:
            break
        sid = match.group(1)
        pos = i + match.start()
        
        context = arr_text[max(0, pos-200):pos+200]
        type_match = re.search(r'type:\s*"([^"]+)"', context)
        if type_match and type_match.group(1) in ('prac', 'lesson'):
            if not sid.startswith('aops') and not sid.startswith('comp'):
                obj_start = arr_text.rfind('{', 0, pos)
                depth = 0
                obj_end = obj_start
                for j, ch in enumerate(arr_text[obj_start:], obj_start):
                    if ch == '{': depth += 1
                    elif ch == '}': 
                        depth -= 1
                        if depth == 0:
                            obj_end = j + 1
                            break
                sections_to_fix.append((sid, obj_start, obj_end, arr_text[obj_start:obj_end]))
        
        i = pos + 1
    
    print(f'Found {len(sections_to_fix)} sections to fix')
    
    # Process sections from end to start
    new_arr = arr_text
    for sid, obj_start, obj_end, obj_text in reversed(sections_to_fix):
        topic = TOPIC_MAP.get(sid, 'Algebra')
        
        # Find levels array
        levels_idx = obj_text.find('levels:')
        if levels_idx < 0:
            continue
        levels_start = obj_text.find('[', levels_idx)
        levels_end = find_matching_bracket(obj_text, levels_start)
        if levels_end < 0:
            continue
        
        levels_text = obj_text[levels_start:levels_end]
        
        # Process all levels in this section
        new_levels = process_levels_text(levels_text, sid, topic)
        
        # Replace levels in obj_text
        new_obj = obj_text[:levels_start] + new_levels + obj_text[levels_end:]
        
        # Replace in new_arr
        new_arr = new_arr[:obj_start] + new_obj + new_arr[obj_end:]
        print(f'Fixed {sid} - topic={topic}')
    
    # Update html
    html = html[:arr_start] + new_arr + html[arr_end:]
    open('frontend/index.html', 'w', encoding='utf-8').write(html)
    print('Done!')

if __name__ == '__main__':
    main()