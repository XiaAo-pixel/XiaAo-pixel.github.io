"""Convert this book's LaTeX conventions to the chapter format used by split-notes.ps1."""
import re
from pathlib import Path

HERE = Path(__file__).resolve().parent
DEST = HERE.parent / '_source'
NUMBERS = '〇 一 二 三 四 五 六 七 八 九 十 十一 十二 十三'.split()
BLOCKS = dict(theorem='定理', definition='定义', example='例', proposition='命题',
              lemma='引理', corollary='推论')
# When a reference names a chapter, link to the section containing that result.
LINKS = {(1, 2): 2, (2, 5): 2, (4, 12): 1, (5, 1): 2, (6, 5): 3,
         (6, 3): 2, (6, 13): 1, (10, 7): 2, (12, 4): 3, (12, 5): 3,
         (13, 12): 4, (13, 10): 2}


def wrap_equation(s):
    """Use the optional TeX break points to split long lines on the web."""
    if r'\allowbreak' not in s:
        return s
    if s.startswith(r'\begin{aligned}'):
        s = re.sub(r'\\allowbreak\s*&', lambda _: '\\\\\n&', s)
        s = re.sub(r'\\allowbreak\s*', lambda _: '\\\\\n&', s)
        head, rows = s.split('\n', 1)
        if '&' not in rows.split(r'\\', 1)[0]:
            rows = '&' + rows
        return head + '\n' + rows
    rows = re.split(r'\s*(?:\\q?quad\s*)?\\allowbreak\s*(?:\\q?quad\s*)?', s)
    # Keep consecutive equalities flush left. Independent formulas are centered.
    if all(re.match(r'(?:[=+\-]|\\(?:le|ge|longrightarrow|Longleftrightarrow))', t)
           for t in rows[1:]):
        env = 'aligned'
        rows = ['&' + row for row in rows]
    else:
        env = 'gathered'
    return '\\begin{' + env + '}\n' + '\\\\\n'.join(rows) + '\n\\end{' + env + '}'


def formula(s):
    s = wrap_equation(s)
    s = re.sub(r'\\(Re|Im)(?![A-Za-z])', r'\\operatorname{\1}', s)
    s = re.sub(r'\|(?=[a-zA-Z])', r'\\vert ', s)
    s = s.replace('|', r'\vert')
    # A space between groups keeps Liquid from interpreting consecutive braces.
    return re.sub(r'\{(?=\{)', '{ ', s)


def convert(path):
    n = int(path.stem)
    src = path.read_text(encoding='utf-8')
    title = re.search(r'\\chapter\{([^}]+)\}', src).group(1)
    out = [f'---\nlayout: note\nkind: note\ntitle: "第{NUMBERS[n]}章　{title}"\n'
           f'course: complexanalysis\norder: {n}\ndate: 2026-12-30\n---']
    sec = fig = statement = 0
    display = None
    proof_start = False

    def link(m):
        ch = int(m[1])
        part = int(m[2] or LINKS.get((n, ch), 1))
        return f'[{m[0]}](/complexanalysis/ch{ch:02d}-{part:02d}.html)'

    def prose(txt):
        txt = re.sub(r'\\textbf\{([^}]+)\}', r'**\1**', txt)
        return re.sub(r'第 (\d+)(?:\.(\d+))? [章节]', link, txt)

    for raw in src.splitlines():
        line = raw.strip()
        if line == r'\[':
            assert display is None
            display = []
        elif line == r'\]':
            out.append('$$\n' + formula('\n'.join(display)) + '\n$$')
            display = None
        elif display is not None:
            display.append(raw.removeprefix(' ').rstrip())
        elif not line or line.startswith(('%', r'\chapter')):
            continue
        elif m := re.fullmatch(r'\\section\{(.+)\}', line):
            sec += 1
            out.append(f'## {n}.{sec} {m[1]}')
        elif m := re.fullmatch(r'\\subsection\{(.+)\}', line):
            out.append(f'### {m[1]}')
        elif m := re.fullmatch(r'\\illustration\{([\w-]+)\}\{(.+)\}', line):
            fig += 1
            out.extend(['<div class="center">', f'![{m[2]}](fig/{m[1]}.png)',
                        f'**图 {n}.{fig}**　{m[2]}', '</div>'])
        elif m := re.fullmatch(r'\\begin\{(\w+)\}\{(.+)\}', line):
            statement += 1
            out.extend([f'<div class="{m[1]}">',
                        f'**{BLOCKS[m[1]]} {n}.{statement}（{m[2]}）**'])
        elif line == r'\begin{proof}':
            out.append('<blockquote markdown="1">')
            proof_start = True
        elif line == r'\end{proof}':
            if out[-1].endswith('\n$$'):
                out[-1] = out[-1][:-3] + r'\quad\square' + '\n$$'
            else:
                out[-1] += r' $$\square$$'
            out.append('</blockquote>')
        elif m := re.fullmatch(r'\\end\{(\w+)\}', line):
            assert m[1] in BLOCKS, line
            out.append('</div>')
        else:
            parts = line.split('$')
            assert len(parts) % 2, line
            text = ''.join(('$$' + formula(t) + '$$') if i % 2 else prose(t)
                           for i, t in enumerate(parts))
            out.append(('**证明**　' if proof_start else '') + text)
            proof_start = False

    result = '\n\n'.join(out) + '\n'
    assert display is None and not proof_start and sec > 0
    assert '{{' not in result and '{%' not in result
    assert not re.search(r'[$\\]', re.sub(r'\$\$.*?\$\$', '', result, flags=re.S)), path
    dest = DEST / f'{n:02d}_{title.replace(" ", "")}.md'
    dest.write_text(result, encoding='utf-8', newline='\n')
    print(dest.name, sec, statement, fig)


if __name__ == '__main__':
    DEST.mkdir(exist_ok=True)
    for chapter in sorted((HERE / 'chapters').glob('??.tex')):
        convert(chapter)
