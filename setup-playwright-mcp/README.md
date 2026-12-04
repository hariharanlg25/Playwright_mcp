# Setup Playwright MCP

Step-by-step guide to initialize a Playwright project, configure the Playwright MCP server, and run a prompt that automates TodoMVC and generates `tests/todo.spec.ts`.

## Prerequisites

- **Node.js** (v18 or later recommended)
- **npm** (comes with Node.js)
- **Antigravity** (or an MCP-compatible client)

---

## Step 1: Initialize the Playwright Project

Create or open your project directory and run:

```bash
npm init playwright@latest
```

Follow the interactive prompts:
1. Choose **TypeScript** (recommended) or JavaScript.
2. Name your tests folder `tests` (default).
3. Choose whether to add a GitHub Actions workflow.
4. Install Playwright browsers when prompted (or run `npx playwright install`).

Verify the setup by running the example test:

```bash
npx playwright test
```

---

## Step 2: Configure Playwright MCP

Add the Playwright MCP server to your MCP configuration file (for example, `c:\Users\<username>\.gemini\config\mcp_config.json`):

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

Save the file and restart/reload your MCP client so it picks up the `playwright` server.

---

## Step 3: Verify Playwright MCP Tools

Confirm the `playwright` MCP tools are available by asking the assistant:

> List the Playwright MCP browser tools available to you

You should see tools such as `browser_navigate`, `browser_type`, `browser_click`, `browser_snapshot`, `browser_verify_text_visible`, and `browser_close`.

---

## Step 4: Execute the TodoMVC Automation Prompt

Run the following prompt:

> Use Playwright MCP to open https://demo.playwright.dev/todomvc, add two todo items, verify both appear, and save the test as tests/todo.spec.ts using getByRole locators

### What happens under the hood

1. `browser_navigate` opens `https://demo.playwright.dev/todomvc`.
2. `browser_snapshot` inspects the accessibility tree to find the `"What needs to be done?"` textbox.
3. `browser_type` (with `submit: true`) enters the two todo items (e.g., `"Buy groceries"` and `"Walk the dog"`).
4. `browser_verify_text_visible` confirms both items appear on the page.
5. The generated test is saved to `tests/todo.spec.ts` using `getByRole` locators:

```ts
import { test, expect } from '@playwright/test';

test('add two todo items and verify they appear', async ({ page }) => {
  await page.goto('https://demo.playwright.dev/todomvc');

  const todoInput = page.getByRole('textbox', { name: 'What needs to be done?' });
  await todoInput.fill('Buy groceries');
  await todoInput.press('Enter');

  await todoInput.fill('Walk the dog');
  await todoInput.press('Enter');

  await expect(page.getByRole('listitem').filter({ hasText: 'Buy groceries' })).toBeVisible();
  await expect(page.getByRole('listitem').filter({ hasText: 'Walk the dog' })).toBeVisible();
});
```

---

## Step 5: Run the Generated Test

Execute the saved Playwright test locally:

```bash
npx playwright test tests/todo.spec.ts
```
