# Notes on Playwright MCP

## What is Playwright MCP?

**Playwright MCP** (`@playwright/mcp`) is a Model Context Protocol (MCP) server that exposes Playwright's browser automation capabilities as structured tools for AI assistants. Instead of relying solely on screenshots or brittle selectors, it uses the browser's **accessibility tree** (`browser_snapshot`) so an AI agent can reliably inspect, navigate, interact with, and verify live web pages.

---

## Usage

Once connected, an AI assistant can use Playwright MCP tools to:

- **Navigate & inspect**: `browser_navigate`, `browser_navigate_back`, `browser_snapshot`, `browser_take_screenshot`
- **Interact with elements**: `browser_click`, `browser_type`, `browser_fill_form`, `browser_select_option`, `browser_press_key`, `browser_hover`, `browser_drag`, `browser_drop`
- **Verify state**: `browser_verify_text_visible`, `browser_verify_element_visible`, `browser_verify_list_visible`, `browser_verify_value`
- **Debug & monitor**: `browser_console_messages`, `browser_network_requests`, `browser_evaluate`
- **Manage browser state**: `browser_tabs`, `browser_resize`, `browser_emulate_media`, `browser_close`

### Example Prompt

> Use Playwright MCP to open https://demo.playwright.dev/todomvc, add two todo items, verify both appear, and save the test as tests/todo.spec.ts using getByRole locators

---

## Steps to Set Up

1. **Initialize Playwright** in your project:
   ```bash
   npm init playwright@latest
   ```
2. **Add Playwright MCP** to your MCP config file (e.g., `c:\Users\<username>\.gemini\config\mcp_config.json`):
   ```json
   {
     "mcpServers": {
       "playwright": {
         "command": "npx",
         "args": [
           "@playwright/mcp@latest"
         ]
       }
     }
   }
   ```
3. **Reload/restart** your MCP client so it connects to the `playwright` server.
4. **Verify** the tools are available by asking the assistant to list the Playwright MCP browser tools.
5. **Run prompts** to automate browser flows and generate Playwright tests, then execute them locally with:
   ```bash
   npx playwright test
   ```
