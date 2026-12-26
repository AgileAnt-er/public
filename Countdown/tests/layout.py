from pathlib import Path
from playwright.sync_api import sync_playwright

with sync_playwright() as pw:
    browser = pw.chromium.launch(channel="msedge", headless=True)
    page = browser.new_page()
    page.goto((Path(__file__).resolve().parents[1] / "index.html").as_uri())
    for action in ["set:count:3", "set:format:free", "set:mode:relaxed", "new"]:
        page.locator(f'[data-a="{action}"]').click()
    page.reload()
    page.locator('[data-a="resume"]').wait_for()
    failures = []
    for w,h in [(1904,1068),(1920,1080),(1536,864),(1366,650),(1280,720),(1024,768),(960,540),(1280,600),(2560,1080),(820,600),(1600,900),(1440,800)]:
        page.set_viewport_size({"width":w,"height":h})
        for mode in ["auto","manual"]:
            page.locator(f'[data-a="set:draw:{mode}"]').click()
            overflow = page.evaluate("""() => {
              const doc=document.documentElement;
              return [doc.scrollWidth-innerWidth,doc.scrollHeight-innerHeight]
            }""")
            if max(overflow)>0:
                failures.append((w,h,mode,overflow))
        if w==1904:
            page.screenshot(path=str(Path(__file__).with_name("desktop.png")))
    browser.close()
    assert not failures, failures
    print("24 desktop layouts OK")
