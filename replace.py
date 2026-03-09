import os
import glob
files = glob.glob('src/localisation/*.json') + ['README.md']
for f in files:
    if os.path.isfile(f):
        with open(f, 'r', encoding='utf-8') as file:
            c = file.read()
        if 'Game Music Manager' in c:
            c = c.replace('Game Music Manager', 'Game Music Manager')
            with open(f, 'w', encoding='utf-8') as file:
                file.write(c)
