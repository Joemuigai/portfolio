import { test, expect } from '@playwright/test'

test.describe('Home Page', () => {
  test('should display the home page correctly', async ({ page }) => {
    await page.goto('/')

    // Check title
    await expect(page).toHaveTitle(/Vue/)

    // Check hero section
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    await expect(page.getByText('Get Started')).toBeVisible()

    // Check navigation
    await expect(page.getByRole('link', { name: 'Home' })).toBeVisible()
    await expect(page.getByRole('link', { name: 'About' })).toBeVisible()
    await expect(page.getByRole('link', { name: 'Services' })).toBeVisible()
    await expect(page.getByRole('link', { name: 'Pricing' })).toBeVisible()
    await expect(page.getByRole('link', { name: 'Contact' })).toBeVisible()
  })

  test('should navigate to about page', async ({ page }) => {
    await page.goto('/')

    await page.getByRole('link', { name: 'About' }).click()

    await expect(page).toHaveURL('/about')
    await expect(page.getByRole('heading', { name: 'About Us' })).toBeVisible()
  })

  test('should navigate to login page', async ({ page }) => {
    await page.goto('/')

    await page.getByRole('link', { name: 'Log in' }).click()

    await expect(page).toHaveURL('/login')
    await expect(page.getByRole('heading', { name: 'Welcome back' })).toBeVisible()
  })
})
