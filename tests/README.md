# Run regression checks

Run these commands from the repository root with Python 3.10+.

```sh
python -m pip install playwright openpyxl
python -m playwright install chromium
python tests/browser.py
```

The test server listens on an ephemeral loopback port. Each test has a clean browser profile. A system Chromium is preferred when installed. To use WebKit, install it with Playwright and run with ENGINE=webkit.

Run the pure JavaScript tests with Node 20 or newer using `node --test tests/*.test.js`. They require no npm dependencies.

Run `python -B -m unittest discover -s tests` for workbook validation. The tests rebuild generated files in a temporary directory.

## Release checks

```sh
python -m playwright install webkit
ENGINE=webkit python tests/browser.py
```

The two browser runs cover the three story lengths, both postcards, a wrong turn, typed and tile drafts, the dictionary, accessible text sizes and backup compatibility. Microphone tests use a controlled recognition object. Check real permissions, backgrounding and Polish transcription separately in Safari on iPhone.

The legacy tests compare the original progress keys and the order of the first 627 cards and 46 prompts with the published baseline. If you intentionally edit those fields, review how existing learners will retain their history before updating the fixtures.
