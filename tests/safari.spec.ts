import { test } from '@playwright/test';

test('Check homepage on Safari (WebKit)', async ({ page }) => {
    await page.goto('/');
    await page.screenshot({ path: 'files/safari-home.png', fullPage: true });
});
