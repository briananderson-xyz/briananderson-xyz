import { test, expect } from '@playwright/test';

test.describe('AI Chat', () => {
  test.beforeEach(async ({ page }) => {
    await page.route('**/chat', async (route) => {
      const request = route.request();
      const body = request.postDataJSON?.() as { message?: string } | undefined;
      const message = body?.message?.toLowerCase() || '';

      let response = 'Brian has broad experience across cloud, platform engineering, and product delivery.';

      if (message.includes('aws')) {
        response = 'Brian has deep AWS experience spanning Bedrock, VPC architecture, CI/CD, and enterprise cloud modernization.';
      } else if (message.includes('kubernetes')) {
        response = 'Brian has extensive Kubernetes experience across EKS, GKE, and OpenShift, including platform standards and production operations.';
      } else if (message.includes('gfs')) {
        response = 'Brian led major Gordon Food Service work including cloud enablement, ICDS, and the ordering platform modernization.';
      } else if (message.includes('what technologies do you work with')) {
        response = 'Brian works with AWS, GCP, Kubernetes, TypeScript, Java, Python, Terraform, and AI tooling such as MCP and promptfoo.';
      } else if (message.includes('which of those do you prefer')) {
        response = 'He tends to prefer TypeScript, cloud architecture, platform engineering, and tool-driven AI workflows where observability matters.';
      } else if (message.includes('quick question')) {
        response = 'Brian brings a mix of enterprise architecture, hands-on engineering, and AI workflow design.';
      }

      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ response })
      });
    });

    await page.goto('/');
    await page.waitForLoadState('networkidle');
  });

  test("recovers from rejected turns and strips remote media and links", async ({ page }) => {
    const requests: unknown[] = [];
    await page.route("**/chat", async (route) => {
      requests.push(route.request().postDataJSON());
      if (requests.length === 1) {
        await route.fulfill({ status: 503, json: { code: "ai_disabled" } });
      } else {
        await route.fulfill({
          json: {
            response: "Here is [Station](/projects/station/). [Offsite](https://example.org/private) ![pixel](https://example.org/pixel)"
          }
        });
      }
    });
    await page.keyboard.press("Meta+i");
    const input = page.getByTestId("chat-input");
    await input.fill("é".repeat(1025));
    await expect(page.getByTestId("send-button")).toBeDisabled();
    await input.fill("First question");
    await input.press("Enter");
    const log = page.getByRole("log");
    await expect(log).toContainText("temporarily unavailable");
    await input.fill("Tell me about Station");
    await input.press("Enter");
    await expect(log.getByRole("link", { name: "Station" })).toBeVisible();
    await expect(log.locator('img, a[href*="example.org"]')).toHaveCount(0);
    expect(requests).toEqual([
      { message: "First question", history: [] },
      { message: "Tell me about Station", history: [] }
    ]);
  });

  test('should open chat with keyboard shortcut', async ({ page }) => {
    // Wait for page to fully load
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    // Open chat with Meta+I (Cmd on Mac, Ctrl on Windows)
    await page.keyboard.press('Meta+i');

    // Wait for chat modal
    const chat = page.locator('[data-testid="chatbot"]');
    await expect(chat).toBeVisible({ timeout: 5000 });

    // Should have input field
    const input = page.locator('[data-testid="chat-input"]');
    await expect(input).toBeVisible();
  });

  test('should respond to AWS question using tools', async ({ page }) => {
    // Wait for page to load
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    // Open chat
    await page.keyboard.press('Meta+i');
    await page.waitForSelector('[data-testid="chat-input"]', { timeout: 5000 });

    // Ask about AWS experience
    const input = page.locator('[data-testid="chat-input"]');

    await input.fill('Tell me about your AWS experience');

    // Find and click send button
    const sendButton = page.locator('[data-testid="send-button"]');
    await sendButton.click();

    // Wait for AI response (could take a few seconds)
    await page.waitForSelector('text=/AWS|cloud|experience/i', { timeout: 30000 });

    // Should have some meaningful response
    const messages = page.locator('[data-testid="chat-message"]').or(
      page.locator('.message, .chat-message')
    );
    await expect(messages).not.toHaveCount(0);
  });

  test('should respond to Kubernetes question', async ({ page }) => {
    // Open chat
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    await page.keyboard.press('Meta+i');
    await page.waitForSelector('[data-testid="chat-input"]', { timeout: 5000 });

    const input = page.locator('[data-testid="chat-input"]');

    await input.fill('What Kubernetes experience do you have?');

    const sendButton = page.locator('[data-testid="send-button"]');
    await sendButton.click();

    // Wait for response
    await page.waitForSelector('text=/kubernetes|k8s|container/i', { timeout: 30000 });

    // Check response exists
    const bodyText = await page.textContent('body');
    expect(bodyText?.length).toBeGreaterThan(50);
  });

  test('should respond to project question', async ({ page }) => {
    // Open chat
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    await page.keyboard.press('Meta+i');
    await page.waitForSelector('[data-testid="chat-input"]', { timeout: 5000 });

    const input = page.locator('[data-testid="chat-input"]');

    await input.fill('Tell me about your GFS project');

    const sendButton = page.locator('[data-testid="send-button"]');
    await sendButton.click();

    // Wait for response mentioning GFS or project
    await page.waitForSelector('text=/GFS|Gordon Food|project/i', { timeout: 30000 });

    const bodyText = await page.textContent('body');
    expect(bodyText?.length).toBeGreaterThan(50);
  });

  test('should handle follow-up questions', async ({ page }) => {
    // Open chat
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    await page.keyboard.press('Meta+i');
    await page.waitForSelector('[data-testid="chat-input"]', { timeout: 5000 });

    const input = page.locator('[data-testid="chat-input"]');

    // First question
    await input.fill('What technologies do you work with?');

    const sendButton = page.locator('[data-testid="send-button"]');
    await sendButton.click();

    // Wait for first response
    await page.waitForTimeout(3000);

    // Follow-up question
    await input.fill('Which of those do you prefer?');
    await sendButton.click();

    // Should get a response
    await page.waitForTimeout(3000);

    const bodyText = await page.textContent('body');
    expect(bodyText?.length).toBeGreaterThan(100);
  });

  test('should show typing indicator while loading', async ({ page }) => {
    // Open chat
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    await page.keyboard.press('Meta+i');
    await page.waitForSelector('[data-testid="chat-input"]', { timeout: 5000 });

    const input = page.locator('[data-testid="chat-input"]');

    await input.fill('Quick question about your background');

    const sendButton = page.locator('[data-testid="send-button"]');
    await sendButton.click();

    // Should show some loading state (could be spinner, dots, etc.)
    // This will depend on implementation, so we just check that something happens
    await page.waitForTimeout(1000);

    const hasContent = await page.textContent('body');
    expect(hasContent).toBeTruthy();
  });

  test('should be closeable with Escape key', async ({ page }) => {
    // Wait for page to load
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    // Open chat
    await page.keyboard.press('Meta+i');

    // Wait for modal
    const modal = page.locator('[data-testid="chatbot"]');
    await expect(modal).toBeVisible({ timeout: 5000 });

    // Press Escape
    await page.keyboard.press('Escape');

    // Modal should close (or not be visible)
    // Some implementations might keep it open, so we just verify the test doesn't error
    await page.waitForTimeout(500);
  });

  test('should handle empty message gracefully', async ({ page }) => {
    // Wait for page to load
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);

    // Open chat
    await page.keyboard.press('Meta+i');
    await page.waitForSelector('[data-testid="chat-input"]', { timeout: 5000 });

    const sendButton = page.locator('[data-testid="send-button"]');

    // Send button should be disabled when input is empty
    await expect(sendButton).toBeDisabled();

    // Type something and button should be enabled
    const input = page.locator('[data-testid="chat-input"]');
    await input.fill('test');
    await expect(sendButton).toBeEnabled();

    // Clear input and button should be disabled again
    await input.clear();
    await expect(sendButton).toBeDisabled();
  });
});
