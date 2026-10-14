from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page()

    # Test Newsletter
    page.goto('http://localhost:3000')
    # Focus input, then tab to subscribe button
    page.locator('input[type="email"]').focus()
    page.keyboard.press("Tab")
    page.screenshot(path='newsletter_focus_tab.png')

    # Test Contact
    page.goto('http://localhost:3000/contact')
    # Focus textarea, then tab to send button
    page.locator('textarea').focus()
    page.keyboard.press("Tab")
    page.screenshot(path='contact_focus_tab.png')

    browser.close()
