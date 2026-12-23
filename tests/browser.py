"""Run from the repository root with Python Playwright and Chromium."""
import os
import shutil
import threading
import unittest
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]


class StaticHandler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


class Browser(unittest.TestCase):
    def test_import_quota(self):
        p = self.page
        p.goto(self.base + "?lesson=1&practice")
        p.fill("#draft", "Mój tekst")
        p.evaluate("""() => {
            localStorage.setItem("polish-lab-v2", JSON.stringify(state));
            Rewards.record({id:"prior",day:"2026-03-29",kind:"writing",
                independent:1,assisted:0,keys:["Zanosi się na burzę."]});
            const write = Storage.prototype.setItem;
            Storage.prototype.setItem = function(key, value) {
                if (key === "polish-lab-rewards-v1") {
                    throw new DOMException("Storage full", "QuotaExceededError");
                }
                write.call(this, key, value);
            };
        }""")
        before = p.evaluate("Object.entries(localStorage).sort()")
        dialogs = []

        def accept(dialog):
            dialogs.append(dialog.type)
            dialog.accept()

        p.on("dialog", accept)
        p.click("#settingsButton")
        file = {
            "name": "progress.json",
            "mimeType": "application/json",
            "buffer": b'{"days":{"2021-01-01":2},"cards":{},"settings":{"theme":"dark"},"favorites":["x"],"rewards":{"version":1,"events":[]}}',
        }
        p.set_input_files("#file", file)
        p.wait_for_function("document.querySelector('#file').files.length === 0")
        self.assertEqual(dialogs, ["confirm", "alert"])
        self.assertTrue(p.is_visible("#settings"))
        self.assertEqual(p.input_value("#draft"), "Mój tekst")
        self.assertEqual(p.evaluate("Object.entries(localStorage).sort()"), before)
        self.assertEqual(p.evaluate("backup().rewards.events[0].id"), "prior")
        self.assertEqual(p.evaluate("backup().days"), {})
        p.reload()
        self.assertEqual(p.input_value("#draft"), "Mój tekst")
        p.click("#settingsButton")
        with p.expect_navigation(wait_until="load"):
            p.set_input_files("#file", file)
        self.assertEqual(p.evaluate("Rewards.read().events.length"), 0)
        self.assertEqual(p.evaluate("state.days['2021-01-01']"), 2)
        self.assertEqual(p.get_attribute("html", "data-theme"), "dark")

    def test_collection(self):
        p = self.page
        p.goto(self.base + '?lesson=2026-12-15&practice')
        for _ in range(3):
            p.fill('#draft', p.text_content('#model'))
            p.click('#verify')
            p.click('#advance')
        p.click('#back')
        p.click('#advance')
        p.click('#getHint')
        p.fill('#draft', p.text_content('#model'))
        p.click('#verify')
        p.click('#advance')
        p.fill('#draft', 'PRIVATE DRAFT')
        self.assertNotIn('PRIVATE DRAFT', p.evaluate('JSON.stringify(backup())'))
        p.click('#todayTab')
        p.click('.rw-collection summary')
        self.assertEqual(p.locator('.rw-stamps li[data-earned=true]').count(), 1)
        self.assertEqual(p.locator('.rw-outcome b').all_text_contents(), ['0','1'])
        self.assertEqual(p.locator('.rw-week li').count(), 7)
        self.assertEqual(p.evaluate('Rewards.read().events.length'), 4)
        p.click('#settingsButton')
        with p.expect_download() as download:
            p.click('#export')
        p.on('dialog', lambda d: d.accept())
        p.evaluate('Rewards.restore(null)')
        with p.expect_navigation(wait_until='load'):
            p.set_input_files('#file', download.value.path())
        p.wait_for_function('Rewards.read().events.length === 4')
        self.assertEqual(p.evaluate('Rewards.stats().unique'), 3)
        p.wait_for_selector('#settings',state='hidden')
        p.click('#settingsButton')
        with p.expect_navigation(wait_until='load'):
            p.set_input_files('#file', {'name':'old.json','mimeType':'application/json',
            'buffer':b'{"days":{"2021-01-01":1},"cards":{}}'})
        p.wait_for_function('Rewards.read().events.length === 0')
        p.wait_for_function("state.days['2021-01-01'] === 1")

    def test_microphone(self):
        p = self.page
        p.add_init_script("""window.SpeechRecognition = class {
            start() { window.mic = this }
            abort() { this.aborted = true }
            stop() { this.onend() }
        };""")
        p.goto(self.base + '?lesson=2026-12-15&practice')
        p.click('#dictate')
        self.assertEqual(p.evaluate('mic.lang'), 'pl-PL')
        p.evaluate("mic.onresult({results:[[{transcript:'Jak dojść'}]]})")
        self.assertEqual(p.input_value('#draft'), 'Jak dojść')
        self.assertTrue(p.is_disabled('#advance'))
        p.fill('#draft', 'Jak dojść z dworca')
        p.click('#dictate')
        p.click('.speech-cancel')
        p.evaluate("mic.onresult({results:[[{transcript:'spóźniony wynik'}]]})")
        self.assertEqual(p.input_value('#draft'), 'Jak dojść z dworca')
        p.click('#dictate')
        p.click('#tileMode')
        self.assertTrue(p.evaluate('mic.aborted'))
        self.assertTrue(p.is_hidden('#dictate'))
        p.click('#keyboardMode')
        p.click('#dictate')
        p.evaluate("mic.onerror({error:'not-allowed'})")
        self.assertIn('клавіатури',p.text_content('#speechStatus'))
        p.click('#reveal')
        self.assertTrue(p.is_hidden('#dictate'))
        p.evaluate('window.SpeechRecognition = window.webkitSpeechRecognition = undefined')
        p.click('#advance')
        self.assertTrue(p.is_hidden('#dictate'))
        self.assertTrue(p.is_editable('#draft'))
        self.assertIn('клавіатури',p.text_content('#speechStatus'))

    def test_composer(self):
        p = self.page
        p.goto(self.base + '?lessons')
        p.click('.tileLink')
        self.assertIn('1 / 10', p.inner_text('#step'))
        self.assertTrue(p.is_hidden('#getHint'))
        p.click('#keyboardMode')
        p.click('#getHint')
        self.assertEqual(p.inner_text('#clues'), 'z dworca')
        p.click('#tileMode')
        self.assertTrue(p.is_hidden('#clues'))
        p.click('#bank [data-id="2"]')
        p.click('#sentence button')
        self.assertEqual(p.locator('#bank button').count(), 8)
        p.click('#bank [data-id="0"]')
        p.click('#keyboardMode')
        p.fill('#draft', 'Jak?')
        p.click('#tileMode')
        p.click('#todayTab')
        p.click('#continue')
        self.assertEqual(p.inner_text('#sentence'), 'Jak')
        for index in range(1,8):
            p.click(f'#bank [data-id="{index}"]')
        p.click('#verify')
        self.assertEqual(p.get_attribute('#feedback','data-status'), 'correct')
        p.click('#advance')
        p.reload()
        p.click('#back')
        self.assertEqual(p.locator('#sentence button').count(), 8)
        p.click('#keyboardMode')
        self.assertEqual(p.input_value('#draft'), 'Jak?')
        for width in [320,390,430]:
            p.set_viewport_size({'width':width,'height':844})
            self.assertTrue(p.evaluate('document.documentElement.scrollWidth <= innerWidth'))
        p.goto(self.base + '?lesson=1&practice')
        self.assertTrue(p.is_hidden('#composer'))

    def test_checking(self):
        p = self.page
        p.goto(self.base + '?lesson=2026-12-15&practice')
        self.assertIn('station', p.inner_text('#prompt'))
        p.fill('#draft', 'Nie wiem')
        p.click('#verify')
        self.assertTrue(p.is_disabled('#advance'))
        self.assertTrue(p.is_hidden('#model'))
        p.fill('#draft', 'Jak dojsc z dworca do przychodni, jesli chce przejsc przez park?')
        p.click('#verify')
        self.assertEqual(p.get_attribute('#feedback','data-status'), 'accent')
        p.reload()
        self.assertTrue(p.is_enabled('#advance'))
        p.fill('#draft', 'Jak mogę dotrzeć z dworca do przychodni przez park?')
        p.click('#verify')
        self.assertTrue(p.is_disabled('#advance'))
        p.click('#accept')
        p.click('#advance')
        p.fill('#draft', 'Otwórz')
        p.click('#lang-pl')
        self.assertEqual(p.input_value('#draft'), 'Otwórz')
        p.click('#reveal')
        self.assertTrue(p.is_enabled('#advance'))

    def test_dictionary(self):
        p = self.page
        p.goto(self.base + 'library.html?lesson=2026-12-15')
        self.assertEqual(p.locator('article').count(), 93)
        p.select_option('#translation', 'uk')
        p.fill('#search', 'skrzyzowanie')
        self.assertEqual(p.locator('article').count(), 1)
        self.assertEqual(p.text_content('.meaning'), 'перехрестя')
        p.click('summary')
        self.assertIn('skrzyżowaniu', p.inner_text('article details p'))
        p.click('#hideTranslation')
        self.assertEqual(p.text_content('.meaning'), 'Показати')
        p.click('.show')
        self.assertEqual(p.text_content('.meaning'), 'перехрестя')
        p.click('#hideTranslation')
        p.evaluate("""() => {
            window.lastSpeech = null;
            window.speechSynthesis.speak = u => { window.lastSpeech = [u.text, u.lang]; };
        }""")
        p.click('.speak')
        self.assertEqual(p.evaluate('window.lastSpeech'), ['skrzyżowanie', 'pl-PL'])
        p.click('.favorite')
        p.reload()
        self.assertEqual(p.input_value('#translation'), 'uk')
        p.click('#favorites')
        self.assertEqual(p.locator('article').count(), 1)
        self.assertEqual(p.get_attribute('#studyFavorites', 'href'), 'index.html?favorites')
        p.click('#reset')
        self.assertEqual(p.locator('article').count(), 673)
        self.assertTrue(p.locator('article .fallback').first.is_visible())
        p.select_option('#topic', 'route')
        p.select_option('#type', 'writing')
        self.assertEqual(p.locator('article').count(), 8)
        self.assertEqual(p.locator('.meaning span').first.get_attribute('lang'), 'uk')
        p.click('#lang-pl')
        self.assertEqual(p.inner_text('h1'), 'Słownik')
        for width in [320, 390, 430, 1100]:
            p.set_viewport_size({'width':width, 'height':844})
            self.assertTrue(p.evaluate('document.documentElement.scrollWidth <= innerWidth'))
        p.goto(self.base + 'library.html?lesson=1')
        self.assertEqual(p.locator('article').count(), 98)
    def test_scoped_navigation(self):
        p = self.page
        p.goto(self.base + '?lessons')
        p.click('#topicTab')
        p.click('a[href="?topic=weather"]')
        self.assertIn('Погода', p.inner_text('#lessonName'))
        p.click('#practiceLink')
        p.fill('#draft','Zanosi')
        p.click('#library')
        self.assertEqual(p.input_value('#topic'), 'weather')
        p.click('#resume')
        self.assertEqual(p.input_value('#draft'), 'Zanosi')

    @classmethod
    def setUpClass(cls):
        cls.server = ThreadingHTTPServer(('127.0.0.1', 0), partial(StaticHandler, directory=ROOT))
        threading.Thread(target=cls.server.serve_forever, daemon=True).start()
        cls.base = f'http://127.0.0.1:{cls.server.server_port}/'
        cls.pw = sync_playwright().start()
        engine = os.getenv('ENGINE', 'chromium')
        executable = shutil.which('chromium') if engine == 'chromium' else None
        cls.browser = getattr(cls.pw, engine).launch(executable_path=executable)

    @classmethod
    def tearDownClass(cls):
        cls.browser.close()
        cls.pw.stop()
        cls.server.shutdown()
        cls.server.server_close()

    def setUp(self):
        self.page = self.browser.new_page(viewport={'width': 390, 'height': 844})
        self.page.set_default_timeout(2500)
        self.errors = []
        self.page.on('pageerror', lambda e: self.errors.append(str(e)))

    def tearDown(self):
        self.page.close()
        self.assertEqual(self.errors, [])

    def test_navigation(self):
        p = self.page
        p.goto(self.base)
        p.click('#settingsButton')
        p.select_option('#theme', 'dark')
        p.keyboard.press('Escape')
        p.click('#lessonsTab')
        self.assertEqual(p.locator('html').get_attribute('data-theme'), 'dark')
        p.click('a[href="?lesson=1"]')
        self.assertTrue(p.is_visible('#face'))
        self.assertLess(p.locator('#good').bounding_box()['y'], 740)
        p.go_back()
        self.assertTrue(p.is_visible('#catalog'))

    def test_resume_and_daily(self):
        p = self.page
        p.goto(self.base)
        self.assertEqual(p.inner_text('#due'), '0')
        p.click('a[href="?daily=5"]')
        p.click('#face')
        p.click('#bad')
        word = p.inner_text('#word')
        p.reload()
        self.assertEqual(p.inner_text('#word'), word)
        for _ in range(4):
            p.click('#next')
        self.assertTrue(p.is_visible('#finishRound'))
        p.goto(self.base + '?lesson=1&practice')
        p.fill('#draft', 'Mój szkic')
        p.click('#todayTab')
        p.click('#continue')
        self.assertEqual(p.input_value('#draft'), 'Mój szkic')

    def test_incomplete_translation(self):
        p = self.page
        p.goto(self.base + '?lesson=2026-12-15&practice')
        for answer in ['Jak przejsc z dworca do przychodnii', 'Jak dojść z dworca do przychodni?']:
            p.fill('#draft', answer)
            p.click('#verify')
            self.assertEqual(p.get_attribute('#feedback','data-status'), 'retry')
            self.assertTrue(p.is_hidden('#accept'))
            self.assertTrue(p.is_hidden('#model'))
            self.assertTrue(p.is_disabled('#advance'))
        p.fill('#draft', 'Jak dojsc z dworca do przychodni przez park?')
        p.click('#verify')
        self.assertEqual(p.get_attribute('#feedback','data-status'), 'accent')

    def test_tile_feedback(self):
        p = self.page
        p.goto(self.base + '?lesson=2026-12-15&practice&blocks')
        for order in [[7,5,0,2,3,6,4,1], [0,6,2,3,4,5,1,7]]:
            for i in order:
                self.assertTrue(p.is_disabled('#verify'))
                p.click(f'#bank [data-id="{i}"]')
            p.click('#verify')
            self.assertTrue(p.is_hidden('#accept'))
            self.assertTrue(p.is_hidden('#model'))
            self.assertTrue(p.is_disabled('#advance'))
            if order[0] == 7:
                self.assertTrue(p.is_hidden('#swapTiles'))
                p.click('#clearBoard')
        self.assertEqual(p.locator('#sentence [aria-invalid=true]').all_text_contents(), ['przejść','dojść'])
        p.click('#swapTiles')
        self.assertTrue(p.is_hidden('#swapTiles'))
        p.click('#verify')
        self.assertEqual(p.get_attribute('#feedback','data-status'), 'correct')

    def test_links(self):
        p = self.page
        for path, count in [('?main',482), ('?lesson=1',78), ('?lesson=2026-12-15',67)]:
            p.goto(self.base + path)
            self.assertEqual(p.inner_text('#position'), f'1 / {count}')
        p.click('#lang-pl')
        p.reload()
        self.assertEqual(p.locator('html').get_attribute('lang'), 'pl')
        p.goto(self.base + 'library.html')
        self.assertEqual(p.locator('article').count(), 673)

    def test_round_and_backup(self):
        p = self.page
        p.goto(self.base + '?main')
        p.click('#next')
        self.assertEqual(p.inner_text('#today'), '0')
        for n in range(1,22):
            p.evaluate("() => {document.querySelector('#face').click(); document.querySelector('#good').click()}")
            self.assertEqual(p.locator('#progress').evaluate('el => el.value'), (n-1)%20+1)
        p.reload()
        self.assertEqual(p.inner_text('#today'), '21')
        p.click('#settingsButton')
        with p.expect_download() as download:
            p.click('#export')
        p.keyboard.press('Escape')
        p.click('#face')
        p.click('#bad')
        p.click('#settingsButton')
        p.on('dialog', lambda dialog: dialog.accept())
        with p.expect_navigation(wait_until='load'):
            p.set_input_files('#file', download.value.path())
        p.wait_for_function("document.getElementById('today').textContent==='21'")

    def test_last_card(self):
        p = self.page
        for action in ['next','good','bad']:
            p.goto(self.base + '?lesson=1')
            p.evaluate("for(let i=1;i<78;i++)document.querySelector('#next').click()")
            if action != 'next':
                p.click('#face')
            p.click('#'+action)
            self.assertTrue(p.inner_text('#step').endswith('1 / 20'))
            p.fill('#draft','Próba')
            p.click('#reveal')
            p.click('#advance')
            p.click('#back')
            self.assertEqual(p.input_value('#draft'), 'Próba')

    def test_mobile(self):
        p = self.page
        p.goto(self.base + '?lesson=2026-12-15&practice')
        self.assertTrue(p.inner_text('#step').endswith('1 / 26'))
        for width in [320,390,430,1100]:
            p.set_viewport_size({'width':width,'height':844})
            self.assertTrue(p.evaluate('document.documentElement.scrollWidth <= innerWidth'))


if __name__ == '__main__':
    unittest.main()
