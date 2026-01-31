const { test, expect } = require('@playwright/test');
const { openSwiftTranslator, typeInSinglishBox, getSinhalaOutputLocator } = require('./helpers');

async function expectOutputToBe(page, expected) {
  const out = getSinhalaOutputLocator(page);

  // Wait until output has some value (avoid fixed wait)
  await expect.poll(async () => {
    if (await out.count()) {
      return (await out.inputValue()).trim();
    }
    return '';
  }, { timeout: 15000 }).not.toBe('');

  await expect(out).toHaveValue(expected);
}

test.describe('Negative Functional Tests – Neg_Fun_0025 to Neg_Fun_0034', () => {

  test('Neg_Fun_0025 - Stress test with fully concatenated Singlish input containing mixed English terms and no wors spacing (ZOOMmeeting)', async ({ page }) => {
    test.fail(); // system currently behaves incorrectly (Excel shows Fail)
    await openSwiftTranslator(page);

    const input = 'apihetaZOOMmeetingekakdhaamu!';
    const expected = 'අපිහෙටZOOMmeetingඑකක්දාමු!';

    await typeInSinglishBox(page, input);
    await expectOutputToBe(page, expected);
  });

  test('Neg_Fun_0026 - Singlish command containing a file path', async ({ page }) => {
    test.fail();
    await openSwiftTranslator(page);

    const input = 'meeka C ekee save karanna: C:\Users\Shraddha\Downloads\Assignment1\Assignment1.xlsx';
    const expected = 'මේක C එකේ save කරන්න: C:\Users\Shraddha\Downloads\Assignment1\Assignment1.xlsx';

    await typeInSinglishBox(page, input);
    await expectOutputToBe(page, expected);
  });

  test('Neg_Fun_0027 - Sentence containing mixed measurement units where certain units are not consistently transliterated', async ({ page }) => {
    test.fail();
    await openSwiftTranslator(page);

    const input = '2025/10/01 magee bara 62 kg usa 5 ft 4 in yi ,adha  2026/01/27 magee bara 56 kg usa 5 ft 5 in yi';
    const expected = '2025/10/01 මගේ බර 62 kg උස 5 ft 4 in යි ,අද  2026/01/27 මගේ බර 56 kg උස 5 ft 5 in යි';

    await typeInSinglishBox(page, input);
    await expectOutputToBe(page, expected);
  });

  test('Neg_Fun_0028 - Sentence containing an embedded email address that should remain unchanged during transliteration', async ({ page }) => {
    test.fail();
    await openSwiftTranslator(page);

    const input = 'oyaa ta puluvandha pdf eka mee email testuser123@gmail.com ekata evanna?';
    const expected = 'ඔයා ට පුලුවන්ද pdf එක මේ email testuser123@gmail.com එකට එවන්න?';

    await typeInSinglishBox(page, input);
    await expectOutputToBe(page, expected);
  });

  test('Neg_Fun_0029 - Sentence containing embedded URL that should remain unchanged during transliteration', async ({ page }) => {
    test.fail();
    await openSwiftTranslator(page);

    const input = 'karunaakara subtitles mee link eka harahaa baagatha karaganna: https://cinemasubtitles.lk';
    const expected = 'කරුනාකර subtitles මේ link එක හරහා බාගත කරගන්න:  https://cinemasubtitles.lk';

    await typeInSinglishBox(page, input);
    await expectOutputToBe(page, expected);
  });

  test('Neg_Fun_0030 - Sentence containing multiple proper nouns and brand names that should remain unchanged during transliteration', async ({ page }) => {
    test.fail();
    await openSwiftTranslator(page);

    const input = 'Api PickMe ekak book karagena Kothalawala Cargills Food City eka gaava bahimu!';
    const expected = 'අපි PickMe එකක් book කරගෙන Kothalawala Cargills Food City එක ගාව බහිමු!';

    await typeInSinglishBox(page, input);
    await expectOutputToBe(page, expected);
  });

  test('Neg_Fun_0031 - Sentence written in Pali language,which is outside the suppoerted scope of Sinhala-to-Singlish transliteration', async ({ page }) => {
    test.fail();
    await openSwiftTranslator(page);

    const input = 'anicca vata sankhara yannehi arthaya kumakdha?';
    const expected = 'අනිච්චා වත සංඛාරා යන්නෙහි අර්ථය කුමක්ද?';

    await typeInSinglishBox(page, input);
    await expectOutputToBe(page, expected);
  });

  test('Neg_Fun_0032 - Handling of mathematical expressions embedded within Singlish sentence', async ({ page }) => {
    test.fail();
    await openSwiftTranslator(page);

    const input = 'oyaa mee function eka solve karaadha? f(x)=2x+3';
    const expected = 'ඔයා මේ function එක solve කරාද? f(x)=2x+3';

    await typeInSinglishBox(page, input);
    await expectOutputToBe(page, expected);
  });

  test('Neg_Fun_0033 - Inconsistent transliteration of proper nouns in Singlish Input', async ({ page }) => {
    test.fail();
    await openSwiftTranslator(page);

    const input = 'Chethana,Miyuru oyaalaa train ekata naeggama call ekak dhenna';
    const expected = 'චේතනා,මියුරු ඔයාලා train එකට නැග්ගම call එකක් දෙන්න';

    await typeInSinglishBox(page, input);
    await expectOutputToBe(page, expected);
  });

  test('Neg_Fun_0034 - Inconsistent transliteration behaviour when handling capitalized historical proper nouns and phonetic Sinahal text together', async ({ page }) => {
    test.fail();
    await openSwiftTranslator(page);

    const input = 'Mahavamsa kiyana vidhihata, Sinhala ithihaasaya aaramBhavenne 543 kristhupurva wala India we idhan aapu  Vijaya kumaarayaa saha 700k pirisa lankawata aapu gaman. vijaya kumaarayaa .....';
    const expected = 'මහාවංශය කියන විදිහට,සිංහල ඉතිහාසය ආරම්භවෙන්නෙ 543 ක්‍රිස්තුපුර්ව වල India වේ ඉදන් ආපු විජය කුමාරයා සහ 700ක් පිරිස ලංකාවට ආපු ගමන්. විජය කුමාරයා .....';

    await typeInSinglishBox(page, input);
    await expectOutputToBe(page, expected);
  });

});
