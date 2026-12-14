#!/usr/bin/env python3
"""
Add difficulty ratings to old-format practice sections - careful version.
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

def find_matching_bracket(text, start, open_char='[', close_char=']'):
    """Find matching bracket position"""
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
    i = 0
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
    """Count comma-separated elements in a problem, ignoring commas in strings"""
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
    return count + 1  # elements = commas + 1

def fix_problem(prob, sid, topic):
    """Add difficulty and topic to a problem array"""
    prob = prob.strip()
    if not prob.startswith('[') or not prob.endswith(']'):
        return prob
    
    elements = count_elements(prob)
    
    if elements >= 6:
        # Has source, add difficulty and topic
        # Format: [num, prompt, sol, ans, [], source]
        # Or: [num, prompt, sol, ans, [], source, difficulty]
        if elements == 7:
            # Already has difficulty, add topic
            return prob[:-1] + f', "{topic}"]'
        else:
            # Add difficulty and topic
            difficulty = get_difficulty_from_sid(sid)
            return prob[:-1] + f', {difficulty}, "{topic}"]'
    elif elements >= 4:
        # [num, prompt, sol, ans] -> add [], source, difficulty, topic
        difficulty = get_difficulty_from_sid(sid)
        return prob[:-1] + f', [], "{sid}", {difficulty}, "{topic}"]'
    return prob

def get_difficulty_from_sid(sid):
    """Infer difficulty from section ID"""
    # For now, use a simple mapping
    if any(kw in sid for kw in ['aime', 'challenge', 'hard', 'advanced']):
        return 3
    elif any(kw in sid for kw in ['basic', 'intro', 'level-1', 'level 1', 'easy']):
        return 1
    else:
        return 2

def process_section(obj, sid, stype):
    """Process a single section object"""
    topic = TOPIC_MAP.get(sid, 'Algebra')
    
    # Find levels array
    levels_idx = obj.find('levels:')
    if levels_idx < 0:
        return obj
    
    levels_start = obj.find('[', levels_idx)
    levels_end = find_matching_bracket(obj, levels_start)
    if levels_end < 0:
        return obj
    
    levels_text = obj[levels_start:levels_end]
    
    # Find all level objects within levels
    new_levels = []
    i = 0
    while i < len(levels_text):
        if levels_text[i] == '{':
            end = find_matching_bracket(levels_text, i, '{', '}')
            if end > 0:
                level_obj = levels_text[i:end]
                
                # Find level name
                name_match = re.search(r'n:\s*"([^"]+)"', level_obj)
                level_name = name_match.group(1) if name_match else ''
                difficulty = get_difficulty(level_name)
                
                # Find probs array in this level
                probs_idx = level_obj.find('probs:')
                if probs_idx >= 0:
                    probs_start = level_obj.find('[', probs_idx)
                    probs_end = find_matching_bracket(level_obj, probs_start)
                    if probs_end > 0:
                        probs_text = level_obj[probs_start:probs_end]
                        
                        # Parse problems
                        problems = parse_problems(probs_text)
                        fixed_problems = []
                        for prob in problems:
                            fixed = fix_problem(prob, sid, topic)
                            fixed_problems.append(fixed)
                        
                        # Rebuild probs array
                        new_probs = '[' + ','.join(fixed_problems) + ']'
                        level_obj = level_obj[:probs_start] + new_probs + level_obj[probs_end:]
                
                new_levels.append(level_obj)
                i = end
            else:
                i += 1
        else:
            i += 1
    
    new_levels_text = '[' + ','.join(new_levels) + ']'
    return obj[:levels_start] + new_levels_text + obj[levels_end:]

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
        end = find_matching_bracket(arr_text, start, '{', '}')
        if end > 0:
            obj = arr_text[start:end]
            type_match = re.search(r'type:\s*"([^"]+)"', obj)
            id_match = re.search(r'id:\s*"([^"]+)"', obj)
            if type_match and type_match.group(1) in ('prac', 'lesson') and id_match:
                sid = id_match.group(1)
                if not sid.startswith('aops'):  # Skip AoPS sections
                    sections.append((sid, type_match.group(1), start, end, obj))
    
    print(f'Found {len(sections)} prac/lesson sections to update')
    
    # Process from end to start to maintain positions
    new_arr = arr_text
    for sid, stype, start, end, obj in reversed(sections):
        new_obj = process_section(obj, sid, stype)
        new_arr = new_arr[:start] + new_obj + new_arr[end:]
        topic = TOPIC_MAP.get(sid, 'Algebra')
        print(f'Updated {sid} ({stype}) - topic={topic}')
    
    html = html[:arr_start] + new_arr + html[arr_end:]
    open('frontend/index.html', 'w', encoding='utf-8').write(html)
    print('Done!')

if __name__ == '__main__':
    main()