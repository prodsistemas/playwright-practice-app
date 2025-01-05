import test, { expect } from "@playwright/test";

test('Practicing with dropdown', async ({page}) => {
  await page.goto('http://localhost:4200/')
  await page.getByText('Modal & Overlays').click()
  await page.getByText('Toastr').click()
  const select = page.locator('nb-card-body nb-select').first()
  await select.click()
  const listItems = page.getByRole('list').locator('nb-option')

  for(const item of await listItems.all()) {
    await item.click()
    await select.click()
  }
  await expect(listItems).toHaveText(["top-right", "top-left", "bottom-left", "bottom-right", "top-end", "top-start", "bottom-end", "bottom-start"])

})
