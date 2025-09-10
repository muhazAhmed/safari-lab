import { defineConfig, devices } from '@playwright/test';
import BASE_URL from './const';

export default defineConfig({
    testDir: './tests',
    use: {
        // Default settings for all tests
        baseURL: BASE_URL, // change this to any domain you want to test
        headless: false, // run with browser window open
        screenshot: 'on',
        video: 'retain-on-failure',
    },
    projects: [
        {
            name: 'webkit',
            use: { ...devices['Desktop Safari'] },
        },
    ],
});
