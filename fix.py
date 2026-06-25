import re

with open('d:/asramweb/src/index.css', 'r') as f:
    text = f.read()

def repl(m):
    space = m.group(1)
    tag = m.group(2)
    return '.cancercare-content-wrapper[data-scale]:not([data-scale="1"]) ' + tag + ',' + space + '.asram-content-wrapper[data-scale]:not([data-scale="1"]) ' + tag

pattern = r'\.cancercare-content-wrapper\[data-scale\]:not\(\[data-scale="1"\]\),(\n *)\.asram-content-wrapper\[data-scale\]:not\(\[data-scale="1"\]\) ([a-zA-Z0-9_* ]+)'

new_text = re.sub(pattern, repl, text)

with open('d:/asramweb/src/index.css', 'w') as f:
    f.write(new_text)

print('Done fixing commas in index.css')
