from playwright.sync_api import sync_playwright

def test_chatbot_fix():
    """
    This test verifies that the chatbot's "View Solution Details" link
    directs the user to the correct section of the page.
    """
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        try:
            page = browser.new_page()
            # 1. Arrange: Go to the application's homepage.
            page.goto("http://localhost:3000")

            # 2. Act: Interact with the chatbot.
            # Open the chatbot.
            chatbot_button = page.get_by_role("button", name="Open chat")
            chatbot_button.click()

            # Select the "Amplify Product Marketing with AI" option.
            marketing_option = page.get_by_role("button", name="Amplify Product Marketing with AI")
            marketing_option.click()

            # 3. Assert: Check the "View Solution Details" link.
            # Expect the link to point to the "#work" section.
            solution_link = page.get_by_role("link", name="View Solution Details →")
            solution_link.wait_for()
            assert solution_link.get_attribute("href") == "#work"

            # 4. Screenshot: Capture the final result for visual verification.
            page.screenshot(path="jules-scratch/verification/chatbot_fix_verification.png")
        finally:
            browser.close()

if __name__ == "__main__":
    test_chatbot_fix()
