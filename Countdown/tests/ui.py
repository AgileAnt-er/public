from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 b=pw.chromium.launch(channel='msedge',headless=True)
 p=b.new_page(viewport={"width":1280,"height":720})
 p.set_default_timeout(3000)
 errors=[]
 p.on('pageerror',lambda e: errors.append(str(e)))
 p.goto((Path(__file__).resolve().parents[1]/'index.html').as_uri())
 def click(a):p.locator('[data-a="'+a+'"]').click()
 def shot(n):p.screenshot(path=str(Path(__file__).parent/(n+'.png')),full_page=True)
 def state(s):return p.evaluate('()=>g.'+s)
 assert p.title()=="Countdown"
 assert p.locator("header .logo").text_content()=="Countdown"
 shot("setup")
 click("set:draw:auto");click("set:format:free");click("new");click("pick:L")
 assert not p.locator("#letters").count()
 for _ in range(5):click("vowel")
 assert p.locator('[data-a="vowel"]').is_disabled()
 click("undoDraw");click("vowel")
 for _ in range(4):click("consonant")
 shot("automatic")
 assert len(state("letters"))==9
 click("start");click("pause");click("done");click("commit");click("next");click("pick:N")
 click("drawNumbers:2")
 cards=state("cards")
 assert sum(int(x)>10 for x in cards)==2 and state("target")==""
 assert not p.locator('[data-a="start"]').count()
 p.keyboard.press("Space");assert state("phase")=="ready"
 click("target");assert state("cards")==cards and 100<=int(state("target"))<=999
 click("resetDraw");click("drawNumbers:4");assert state("target")==""
 click("target");click("start");click("pause");click("done");click("commit");click("next");click("end")
 click("home");click("set:draw:manual")
 click("set:count:3");click("set:format:free");p.fill('[data-start="0"]',"5");p.fill('[data-start="1"]',"3");click("new");click("pick:L")
 assert p.evaluate("totals()")==[5,3,0]
 p.fill("#letters","AARDAPPEL");shot("ready");click("start")
 assert not p.locator(".teams").count()
 p.wait_for_timeout(600);p.keyboard.press("Space");click("extra");assert state("left")>35000
 click("done")
 p.fill("#attempt","eel")
 assert p.locator("#solutionTiles .tile").all_text_contents()[:3]==["E","","L"]
 assert not p.locator('[data-a="judge"]').count()
 click("record");p.fill("#attempt","appel");click("record");p.fill("#attempt","lap");click("select:1")
 assert state('answers[0].value')=="appel"
 p.fill("#attempt","aardappel")
 shot("answers");click("show")
 assert p.inner_text("#solutionTiles").replace("\n","")=="AARDAPPEL"
 assert state("phase")=="answers"
 shot("longest");click("commit")
 assert p.evaluate("totals()")==[5,21,0]
 assert state('history[0].points')==[0,18,0]
 click('next');click("pick:N")
 for i,v in enumerate([100,50,25,1,2,3,155]):p.fill(f'[data-card="{i}"]',str(v))
 shot("numbers");click("start");click("pause");click("done"); 
 click("calc")
 p.keyboard.type("100+50=")
 assert "150" in p.inner_text("#steps")
 p.keyboard.type("+3=")
 assert "153" in p.inner_text("#steps")
 click("clearSteps");click("quick")
 for v,pts in [(140,0),(149,4),(150,5),(151,6),(152,7),(153,8),(154,9),(155,10)]:
  p.fill("#attempt",str(v));click("record")
  assert state("answers[0].value")==str(v)
  assert f"+{pts}" in p.inner_text('[data-a="select:0"]')
  if v==152:shot("scoring")
 click("show");shot("solution");click("commit");click("next");click("pick:C");click("start");click("pause")
 click("buzz:0");p.fill("#guess","test");assert not p.locator('[data-a="right:0"]').count()
 click("wrong:0");click("pause");click("buzz:0");p.fill("#guess",state("puzzle.answer"));click("right:0");click("commit");click("next");click("end")
 assert state("history[2].points")==[10,0,0]
 p.reload();click("resume");assert state("phase")=="end"
 print(errors);assert not errors
 # Test the fixed format, expiry and tie-break without waiting minutes.
 click("home");click("set:count:2");click("set:format:short");click("set:mode:relaxed")
 p.select_option('[data-time=L]','45');click("new")
 assert state('left')==45000
 for t in 'LLNLLNC':
  assert state('type')==t
  if t=="L":p.fill("#letters","AARDAPPEL")
  if t=="N":
   for i,v in enumerate([75,2,5,6,1,4]):p.fill(f'[data-card="{i}"]',str(v))
   click("target")
  click("start")
  p.evaluate("deadline=0;update()")
  click("finalAnswer" if t=="C" else "done")
  if t=="L":
   p.fill("#attempt","appel");click("select:1");p.fill("#attempt","appel")
  click("commit");click("next")
 assert state("phase")=="end"
 click("tie");click("start");click("pause");click("buzz:1")
 p.fill('#guess',state('puzzle.answer'));assert not p.locator('[data-a="wrong:1"]').count()
 assert 'Juist' in p.inner_text("#verdict")
 click("right:1");click("commit");click("next")
 assert state("phase")=="end"
 assert p.evaluate("totals()")==[20,30]
 click("home");click("set:format:free");click("new");click("pick:L")
 click("options");p.select_option('dialog [data-time=L]','30');click("close")
 p.fill("#letters","AARDAPPEL")
 for sec in (45,60,90,30):
  p.select_option("#duration",str(sec));click("start")
  p.wait_for_function("track && track.currentTime>0 && !track.paused")
  assert f"Clock {sec} Seconds.mp3" in p.evaluate("decodeURI(track.src)")
  if sec!=30:click("pause");click("restart")
 p.wait_for_timeout(9700);shot("running")
 p.wait_for_selector(".expired",timeout=24000)
 shot("expired");assert p.locator("#hand").get_attribute("transform")=="rotate(180 150 150)"
 assert state("left")==0
 click("done");click("commit");click("next");click("pick:N")
 for i,v in enumerate([3,4,8,2,25,50,112]):p.fill(f'[data-card="{i}"]',str(v))
 click("start");click("pause");click("done");click("calc")
 p.keyboard.type("3+4=7*8=7*2=")
 assert p.inner_text("#mirror mark")=="7"
 assert p.locator("#steps span").count()==2
 assert p.locator('[data-a="addResult"]').is_disabled()
 shot("calculation")
 click("select:1");assert not p.inner_text("#steps")
 click("select:0");click("undoStep");p.keyboard.type("*2=")
 assert "112" in p.inner_text("#steps")
 click("undoStep");p.keyboard.type("*2=");click("addResult")
 assert state('answers[0].value')=="112"
 click("commit");assert state("history.at(-1).points")==[10,0]
 assert not errors,errors
 b.close()
