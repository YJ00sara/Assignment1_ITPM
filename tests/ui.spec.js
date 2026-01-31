const { test, expect } = require('@playwright/test');
const { openSwiftTranslator, typeInSinglishBox, getSinhalaOutputLocator } = require('./helpers');


async function expectOutputContains(page, outLocator, regexOrText) {
  // wait until some output appears (up to 12s) - UI/timing safe
  await expect.poll(async () => {
    if (await outLocator.count()) {
      const el = outLocator.first();
      // some UIs use input/textarea -> inputValue, others use div -> textContent
      const val = await el.inputValue().catch(async () => (await el.textContent()) || '');
      return val.trim();
    }
    return (await page.locator('body').innerText()).trim();
  }, { timeout: 12000 }).not.toBe('');

  // Assert
  if (await outLocator.count()) {
    const el = outLocator.first();
    const val = await el.inputValue().catch(async () => (await el.textContent()) || '');
    if (regexOrText instanceof RegExp) expect(val).toMatch(regexOrText);
    else expect(val).toContain(regexOrText);
  } else {
    if (regexOrText instanceof RegExp) await expect(page.locator('body')).toContainText(regexOrText);
    else await expect(page.locator('body')).toContainText(regexOrText);
  }
}

test.describe('UI Tests – SwiftTranslator', () => {

  test('Pos_UI_0035 - UI remains stable with emoji input', async ({ page }) => {
    await openSwiftTranslator(page);

    // emoji input (from your sheet/screenshot)
    await typeInSinglishBox(page, 'oyaata kohomadha 😀?');

    const out = getSinhalaOutputLocator(page);

    // UI must still be responsive
    await expect(page.locator('textarea').first()).toBeVisible();

    // Tolerant expected: Sinhala letters + emoji present
    // Sinhala unicode range: \u0D80-\u0DFF
    await expectOutputContains(page, out, /[\u0D80-\u0DFF].*😀|😀.*[\u0D80-\u0DFF]/s);
  });



});
