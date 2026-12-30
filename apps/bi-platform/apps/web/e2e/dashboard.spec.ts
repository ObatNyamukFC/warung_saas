/**
 * Dashboard E2E Tests
 * End-to-end tests for dashboard functionality
 */

import { test, expect } from '@playwright/test';

test.describe('Dashboard', () => {
  test.beforeEach(async ({ page }) => {
    // Mock authentication
    await page.goto('/dashboard');
  });

  test('should display dashboard widgets', async ({ page }) => {
    await expect(page.locator('text=Total Analyses')).toBeVisible();
    await expect(page.locator('text=Active Opportunities')).toBeVisible();
    await expect(page.locator('text=Strategies Created')).toBeVisible();
    await expect(page.locator('text=Reports Generated')).toBeVisible();
  });

  test('should navigate to market analysis', async ({ page }) => {
    await page.click('text=New Analysis');
    await expect(page).toHaveURL('/analysis');
  });

  test('should display recent activities', async ({ page }) => {
    await expect(page.locator('text=Recent Activities')).toBeVisible();
  });

  test('should display charts', async ({ page }) => {
    await expect(page.locator('[data-testid="revenue-chart"]')).toBeVisible();
    await expect(page.locator('[data-testid="opportunities-chart"]')).toBeVisible();
  });
});

// Made with Bob
