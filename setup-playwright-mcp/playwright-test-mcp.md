# Playwright Test MCP (`playwright-test`)

## What is Playwright Test MCP?

**Playwright Test MCP** (`playwright-test`) is an MCP server included with `@playwright/test` (`npx playwright run-test-mcp-server`) that connects AI agents directly to Playwright's **test runner, planner, generator, and healer** workflows. Unlike `@playwright/mcp` (which is a general-purpose browser automation MCP), `playwright-test` is purpose-built for creating, running, debugging, and fixing Playwright test suites.

---

## Steps to Set Up

1. **Ensure Playwright Test is installed** in your project:
   ```bash
   npm init playwright@latest
   ```

2. **Initialize Playwright Test Agents** (optional, if using agent definitions like `.github/agents/playwright-test-planner.agent.md`):
   ```bash
   npx playwright init-agents --loop=vscode
   ```

3. **Add `playwright-test` to your MCP configuration** (e.g., `c:\Users\<username>\.gemini\config\mcp_config.json`):
   ```json
   {
     "mcpServers": {
       "playwright-test": {
         "command": "npx",
         "args": [
           "playwright",
           "run-test-mcp-server"
         ]
       }
     }
   }
   ```

4. **Reload/restart** your MCP client so it connects to the `playwright-test` server.

---

## Usage

Once connected, `playwright-test` enables structured test-engineering workflows:

- **Plan tests**: Explore the live app and produce a structured test plan (e.g., `specs/*.md`).
- **Generate tests**: Convert a test plan into runnable Playwright `.spec.ts` files using `getByRole` and web-first assertions.
- **Run & debug tests**: Execute specific tests or suites via the Playwright test runner and inspect failures, traces, and console/network output.
- **Heal failing tests**: Automatically diagnose broken locators or timing issues and update failing tests.

### Example Prompts

- **Plan**: *"Use playwright-test to explore https://demo.playwright.dev/todomvc and create a test plan in specs/todomvc.md"*
- **Generate**: *"Use playwright-test to generate tests/todo.spec.ts from specs/todomvc.md"*
- **Run / Heal**: *"Run tests/todo.spec.ts with playwright-test and fix any failing assertions"*
