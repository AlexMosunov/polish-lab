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
