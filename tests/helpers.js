async function openSwiftTranslator(page) {
  await page.goto('https://www.swifttranslator.com/', { timeout: 60000 });
  // wait until at least one textarea is visible
  await page.locator('textarea').first().waitFor({ state: 'visible', timeout: 30000 });
}

async function typeInSinglishBox(page, text) {
  const singlishBox = page.locator('textarea').first();
  await singlishBox.fill(text);
}

function getSinhalaOutputLocator(page) {
  // Usually output is the second textarea (if site has two boxes)
  // If not, we fallback to body text
  return page.locator('textarea').nth(1);
}

module.exports = { openSwiftTranslator, typeInSinglishBox, getSinhalaOutputLocator };
