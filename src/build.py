parts=['head.html','core.js','prims.js','app.js','heads.js','art.js','stick.js','scene.js','game1.js','game2.js','ui.js']
out=''.join(open('/home/claude/v2/'+p).read()+'\n' for p in parts)
open('/home/claude/SpacePaws_V2.1.html','w').write(out)
s=out
open('/tmp/g2.js','w').write(s[s.index('<script>\n')+9:s.rindex('</script>')])
print(len(out))
