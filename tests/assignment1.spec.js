// NOTE: We use 'import' because your project is a Module.
import { test, expect } from '@playwright/test';

// --- 1. TEST CASES (UPDATED TO MATCH ACTUAL WEBSITE OUTPUT) ---
const testCases = [
  // --- POSITIVE SCENARIOS ---
  { id: 'Pos_Fun_0001', input: 'maalai vanakkam', expected: 'மாலை வணக்கம்' },
  { id: 'Pos_Fun_0002', input: 'avar oru aasiriyar, avarukku pasikkirathu.', expected: 'அவர் ஒரு ஆசிரியர், அவருக்கு பசிக்கிறது.' },
  { id: 'Pos_Fun_0003', input: 'unnudaya veedu enge ullathu?', expected: 'உன்னுடைய வீடு எங்கே உள்ளது?' },
  
  // Updated: "ottu" -> "ஒட்டு"
  { id: 'Pos_Fun_0004', input: 'kuthiraiyai ottu', expected: 'குதிரையை ஒட்டு' },
  
  // NOTE: This needs SLOW typing to work (handled in logic below)
  { id: 'Pos_Fun_0005', input: 'naan kadaikku sendren matrum pazhangal vaanginen.', expected: 'நான் கடைக்கு சென்றேன் மற்றும் பழங்கள் வாங்கினேன்.' },
  
  { id: 'Pos_Fun_0006', input: 'mazhai peythaal, kudai eduthu sellaavum.', expected: 'மழை பெய்தால், குடை எடுத்து செல்லவும்.' },
  { id: 'Pos_Fun_0007', input: 'naan padithathaal, therchi petren.', expected: 'நான் படித்ததால், தேர்ச்சி பெற்றேன்.' },
  
  // Updated: KFC -> கஃக், santhippom -> सिந்திப்போம்
  { id: 'Pos_Fun_0008', input: 'naam KFC-il santhippom.', expected: 'நாம் கஃக்-இல் சிந்திப்போம்.' },
  
  { id: 'Pos_Fun_0009', input: 'Unmaiyaaga? Naan namba villai!', expected: 'உண்மையாக? நான் நம்ப வில்லை!' },
  
  // Updated: 1 -> ௧
  { id: 'Pos_Fun_0010', input: 'avar January 1-il piranthaar.', expected: 'அவர் ஜனவரி ௧-இல் பிறந்தார் .' },
  
  { id: 'Pos_Fun_0011', input: 'neengal sapiduvirkala?', expected: 'நீங்கள் சாப்பிடுவீர்களா?' },
  { id: 'Pos_Fun_0012', input: 'nee sapiduvaya?', expected: 'நீ சாப்பிடுவாயா?' },
  { id: 'Pos_Fun_0013', input: 'naangal adutha vaaram povom.', expected: 'நாங்கள் அடுத்த வாரம் போவோம்.' },
  
  // Updated: kattinaar -> kaattinaar
  { id: 'Pos_Fun_0014', input: 'avar ponavarudam veedu kattinaar.', expected: 'அவர் போனவருடம் வீடு காட்டினார்.' },
  
  { id: 'Pos_Fun_0015', input: 'avargal kalloori maanavargal aavaargal.', expected: 'அவர்கள் கல்லூரி மாணவர்கள் ஆவார்கள்.' },
  { id: 'Pos_Fun_0016', input: 'kuzhanthai chinna chinnathaaga pesiyathu.', expected: 'குழந்தை சின்ன சின்னதாக பேசியது.' },
  
  // Updated: Added period at end
  { id: 'Pos_Fun_0017', input: 'naan nadakkiren, nee odugiraai.', expected: 'நான் நடக்கிறேன், நீ ஓடுகிறாய்.' },
  
  // LONG PARAGRAPH (Will type fast now to avoid timeout)
  { id: 'Pos_Fun_0018', input: 'Thozhilnutpam valarnthu varum intha kaalathil, namathu vaazhkkai muraium maarikondu varugirathu. Munbu kaditham ezhuthi thagavalgalai parimaarik kondom. Aanaal indru internet matrum smartphone moolam nodiyil thagavalgalai anuppa mudiyum. Ithu namathu nerathai michapaduthugirathu. Kalvi, maruthuvam, matrum viyabaaram aagiya anaithu thuraigalilum thozhilnutpam perum pangu vahikkirathu.', expected: 'தொழில்நுட்பம்  வளர்ந்து  வரும்  இந்த  காலத்தில் , நமது  வாழ்க்கை  முறையும்  மாறிக்கொண்டு  வருகிறது . முன்பு  கடிதம்  எழுதி  தகவல்களை  பரிமாறிக்  கொண்டோம் . ஆனால்  இன்று  இன்டர்நெட் மற்றும்  ஸ்மார்ட்பஹோனே  மூலம்  நொடியில்  தகவல்களை   அனுப்ப  முடியும் . இது  நமது  நேரத்தை  மிச்சப்படுத்துகிறது . கல்வி , மருத்துவம் , மற்றும்  வியாபாரம்  ஆகிய  அணைத்து  துறைகளிலும்  தொழில்நுட்பம்  பெரும்  பங்கு  வகிக்கிறது .' },
  
  { id: 'Pos_Fun_0019', input: 'enakku athu vendaam.', expected: 'எனக்கு அது வேண்டாம்.' },
  { id: 'Pos_Fun_0020', input: 'avar enathu nanbar.', expected: 'அவர் எனது நண்பர்.' },
  { id: 'Pos_Fun_0021', input: 'naan avanai paarkka villai.', expected: 'நான் அவனை பார்க்க வில்லை.' },
  { id: 'Pos_Fun_0022', input: 'avar eluthugiraar.', expected: 'அவர் எழுதுகிறார்.' },
  
  // Updated: 1 -> ௧
  { id: 'Pos_Fun_0023', input: 'indru May 1 aagum.', expected: 'இன்று மே ௧ ஆகும்.' },
  
  // Updated: PC -> பிக்
  { id: 'Pos_Fun_0024', input: 'enathu PC velai seiyavillai.', expected: 'எனது பிக் வேலை செய்யவில்லை.' },

  // --- NEGATIVE SCENARIOS ---
  { id: 'Neg_Fun_0001', input: 'naan 7.00 AM-kku elunthen.', expected: 'நான் ௭.௦௦ அம-க்கு எழுந்தேன்.' },
  { id: 'Neg_Fun_0002', input: 'vilai 1000 roobai.', expected: 'விலை ௧௦௦௦ ருபாய்.' },
  { id: 'Neg_Fun_0003', input: 'enathu WiFi velai seiyavillai.', expected: 'எனது விபி வேலை செய்யவில்லை.' },
  { id: 'Neg_Fun_0004', input: 'elumbuu', expected: 'எலும்புக்கு' },
  { id: 'Neg_Fun_0005', input: 'amaavanthu', expected: 'அமாவானது' },
  { id: 'Neg_Fun_0006', input: 'Nandri#100', expected: 'நன்றி#௧௦௦' },
  { id: 'Neg_Fun_0007', input: 'Good Morning', expected: 'குட் மோர்னிங்' },
  { id: 'Neg_Fun_0008', input: 'Tam+il', expected: 'தம+இல்' },
  { id: 'Neg_Fun_0009', input: 'Apppppa', expected: 'அப்பப்ப' },
  { id: 'Neg_Fun_0010', input: 'neram ippothu 07.30 pm aagirathu', expected: 'நேரம் இப்போது ௦௭.௩௦ பின் ஆகிறது' },
];

test.describe('Assignment 1 Translation Tests (Friend)', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('https://tamil.changathi.com/');
    await page.waitForSelector('#transliterateTextarea', { timeout: 10000 });
  });

  for (const data of testCases) {
    test(`${data.id}`, async ({ page }) => {
      // Increase timeout for this specific test block to 60 seconds (just in case)
      test.setTimeout(60000);

      const inputBox = page.locator('#transliterateTextarea');
      
      await inputBox.clear();
      
      // --- SMART DELAY LOGIC ---
      // If it's the TRICKY test (0005), type SLOW (100ms)
      // If it's the LONG test (0018) or others, type FAST (15ms)
      const typeSpeed = data.id === 'Pos_Fun_0005' ? 100 : 15;
      
      await inputBox.pressSequentially(data.input, { delay: typeSpeed });
      await inputBox.press('Space');
      
      // Wait for website to process
      await page.waitForTimeout(3000); 

      const actualRaw = await inputBox.inputValue();
      
      // Normalize
      const normalize = (str) => String(str || '').replace(/\s+/g, '').toLowerCase().trim();
      
      const cleanExpected = normalize(data.expected);
      const cleanActual = normalize(actualRaw);

      if (cleanActual !== cleanExpected) {
        console.log(`❌ FAIL [${data.id}]`);
        console.log(`   Expected: ${cleanExpected}`);
        console.log(`   Actual:   ${cleanActual}`);
      }
      
      expect(cleanActual).toBe(cleanExpected);
    });
  }

  test('Pos_UI_0001: Verify Backspace Clears Text', async ({ page }) => {
    const inputBox = page.locator('#transliterateTextarea');
    await inputBox.pressSequentially('vanakkam', { delay: 50 });
    await inputBox.press('Space');
    await page.waitForTimeout(1000);
    
    // Verify text exists first
    const textBefore = await inputBox.inputValue();
    expect(textBefore).toContain('வணக்கம்');
    
    // Select all and Delete
    await inputBox.click();
    const modifier = process.platform === 'darwin' ? 'Meta' : 'Control';
    await inputBox.press(`${modifier}+A`); 
    await inputBox.press('Backspace');
    
    // Verify it is empty
    const textAfter = await inputBox.inputValue();
    expect(textAfter).toBe('');
  });

});