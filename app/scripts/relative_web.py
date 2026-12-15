"""Make the Expo web export work from any URL path (e.g. a private preview link): absolute /... -> ./...
Run after `npx expo export -p web`: python3 scripts/relative_web.py dist"""
import glob, os, shutil, sys

d = sys.argv[1]
SEARCH = ('<meta name="claude:search" content="Prototype of a free children\'s app for learning the meanings of '
          'Quran words. Learners make an avatar, flip word cards with a play button that recites each word, '
          'answer quizzes and earn a certificate. Bright, friendly lantern mascot and a journey map.">')
p = os.path.join(d, "index.html")
s = open(p, encoding="utf-8").read()
s = s.replace('src="/_expo/', 'src="./web/').replace('src="./_expo/', 'src="./web/')  # hosts may reserve names starting with _.replace('href="/favicon.ico"', 'href="./favicon.ico"')
if "claude:search" not in s:
    s = s.replace("</title>", "</title>\n    " + SEARCH, 1)
open(p, "w", encoding="utf-8").write(s)
n = 0
if os.path.isdir(os.path.join(d, "_expo")):
    shutil.move(os.path.join(d, "_expo"), os.path.join(d, "web"))
for js in glob.glob(os.path.join(d, "web/static/js/web/*.js")):
    t = open(js, encoding="utf-8").read()
    n += t.count('"/assets/')
    open(js, "w", encoding="utf-8").write(t.replace('"/assets/', '"./assets/'))
assert 'src="/' not in s
print("rewrote asset paths:", n)
