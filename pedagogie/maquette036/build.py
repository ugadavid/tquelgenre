import json,sys,pathlib
p=pathlib.Path
s=json.loads(p(sys.argv[1]).read_text())
html=p('page.html').read_text().replace('/*APP*/',p('app.js').read_text()).replace('/*DATA*/',json.dumps(s,ensure_ascii=False).replace('<','\\u003c'))
p(sys.argv[2]).write_text(html)
