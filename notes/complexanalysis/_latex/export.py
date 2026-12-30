"""Compile the book, render each TikZ diagram and package the editable LaTeX."""
import argparse
import re
import shutil
import subprocess
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED

SRC = Path(__file__).resolve().parent
SITE = SRC.parents[2]
TMP = SITE / '_preview' / 'ca' / 'build'
PUBLIC = SITE / 'complexanalysis'
CHAPTERS = sorted((SRC / 'chapters').glob('??.tex'))
FIGURES = [key for path in CHAPTERS for key in re.findall(
    r'\\illustration\{([\w-]+)\}', path.read_text(encoding='utf-8'))]


def prepare():
    if len(set(FIGURES)) != len(FIGURES):
        raise ValueError('Duplicate illustration keys')
    TMP.mkdir(exist_ok=True, parents=True)
    text = r"""\documentclass[tikz,border=6pt]{standalone}
\usepackage[UTF8,fontset=fandol]{ctex}
\usepackage{amsmath,amssymb}
\input{drawing}
\begin{document}
"""
    for key in FIGURES:
        text += r'\input{figures/' + key + '}\n'
    (TMP / 'diagrams.tex').write_text(text + '\\end{document}\n', encoding='utf-8')


def compile_tex(path, passes):
    for _ in range(passes):
        subprocess.run(['xelatex', '-no-shell-escape', '-interaction=nonstopmode',
                        '-halt-on-error', '-file-line-error', '-output-directory=' + TMP.as_posix(),
                        path.as_posix()], cwd=SRC, check=True)


def publish():
    import pymupdf
    latex = PUBLIC / 'latex'
    figs = PUBLIC / 'fig'
    latex.mkdir(exist_ok=True, parents=True)
    figs.mkdir(exist_ok=True, parents=True)
    with pymupdf.open(TMP / 'diagrams.pdf') as pdf:
        if len(pdf) != len(FIGURES):
            raise ValueError(f'{len(pdf)} diagrams for {len(FIGURES)} figure keys')
        for key, page in zip(FIGURES, pdf):
            image = page.get_pixmap(dpi=288, alpha=False)
            image.save(figs / f'{key}.png')
            print(key, image.width, image.height)
    with pymupdf.open(TMP / 'main.pdf') as pdf:
        if len([row for row in pdf.get_toc() if row[0] == 1]) != len(CHAPTERS):
            raise ValueError('Recompile main.tex to update PDF bookmarks')
        print(len(pdf), 'pages')
    shutil.copyfile(TMP / 'main.pdf', latex / 'notes.pdf')
    paths = [SRC / 'main.tex', SRC / 'drawing.tex', *CHAPTERS]
    paths += [SRC / 'figures' / (key + '.tex') for key in FIGURES]
    with ZipFile(latex / 'notes-src.zip', 'w', compression=ZIP_DEFLATED) as archive:
        for file in paths:
            archive.write(file, 'complexanalysis/' + file.relative_to(SRC).as_posix())
        archive.writestr('complexanalysis/README.txt',
            '复变函数笔记\n\n请完整解压文件夹，保持 chapters 和 figures 的相对位置。\n'
            '在 main.tex 所在目录连续运行两次 xelatex main.tex，生成目录和正文。\n'
            '使用 ctexbook、Fandol 字体、amsmath、tcolorbox 和 TikZ 等宏包。'
            '图形由 TikZ 直接绘制，无需外部图片或 shell escape。\n')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    steps = parser.add_mutually_exclusive_group()
    steps.add_argument('--prepare', action='store_true', help='only write the standalone figure source')
    steps.add_argument('--publish', action='store_true', help='export already compiled PDFs into the local site')
    args = parser.parse_args()
    if not args.publish:
        prepare()
    if not args.prepare:
        if not args.publish:
            compile_tex(Path('main.tex'), 2)
            compile_tex(TMP / 'diagrams.tex', 1)
        publish()
