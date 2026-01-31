const { test, expect } = require('@playwright/test');

// Configuration
const CONFIG = {
  url: 'https://www.swifttranslator.com/',
  timeouts: {
    pageLoad: 2000,
    afterClear: 1000,
    translation: 3000,
    betweenTests: 2000
  },
  selectors: {
    inputField: 'Input Your Singlish Text Here.',
    outputContainer: 'div.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap'
  }
};

// Test Data - Completely New Test Cases
const TEST_DATA = {
  positive: [
    // Simple Sentences
    {
      tcId: 'Pos_Fun_001',
      name: 'Simple future tense statement',
      input: 'api adha havasa pansal yanavaa',
      expected: 'අපි අද හවස පන්සල් යනවා',
      category: 'Daily language usage',
      grammar: 'Simple sentence',
      length: 'S'
    },
    {
      tcId: 'Pos_Fun_002',
      name: 'Simple food request',
      input: 'api adha raeeta chayiniis kamu',
      expected: 'අපි අද රෑට චයිනීස් කමු',
      category: 'Daily language usage',
      grammar: 'Simple sentence',
      length: 'S'
    },
    {
      tcId: 'Pos_Fun_003',
      name: 'Going home statement',
      input: 'mama heta havasa nuvara yanavaa',
      expected: 'මම හෙට හවස නුවර යනවා',
      category: 'Daily language usage',
      grammar: 'Simple sentence',
      length: 'S'
    },
    
    // Compound Sentences
    {
      tcId: 'Pos_Fun_004',
      name: 'Two activities connected',
      input: 'mata adha godak mahansi saha nidhimathayi, api heta kathaa karamu',
      expected: 'මට අද ගොඩක් මහන්සි සහ නිදිමතයි, අපි හෙට කතා කරමු',
      category: 'Daily language usage',
      grammar: 'Compound sentence',
      length: 'M'
    },
    {
      tcId: 'Pos_Fun_005',
      name: 'Two activities connected',
      input: 'mama yaaluvoth ekka heta eliyata yanna hitiyee, haebaeyi ammaa yanna dhunne naehae',
      expected: 'මම යාලුවොත් එක්ක හෙට එලියට යන්න හිටියේ, හැබැයි අම්මා යන්න දුන්නෙ නැහැ',
      category: 'Daily language usage',
      grammar: 'Compound sentence',
      length: 'M'
    },
    
    // Complex Sentences
    {
      tcId: 'Pos_Fun_006',
      name: 'Conditional complex sentence',
      input: 'oyaa adha apith ekka eliyata yanna enavadha naedhdha kiyalaa hariyata kiyanna,mokadha naethnam api oyaa enakan balan innvaa ne',
      expected: 'ඔයා අද අපිත් එක්ක එලියට යන්න එනවද නැද්ද කියලා හරියට කියන්න,මොකද නැත්නම් අපි ඔයා එනකන් බලන් ඉන්න්වා නේ',
      category: 'Daily language usage',
      grammar: 'Complex sentence',
      length: 'M'
    },
    
    // Questions
    {
      tcId: 'Pos_Fun_007',
      name: 'Simple question about state',
      input: 'oyaata adha viva eka mokadha vunea leesi unaadha? Amaaru unaadha?',
      expected: 'ඔයාට අද viva එක මොකද වුනේ ලේසි උනාද? අමාරු උනාද?',
      category: 'Daily language usage',
      grammar: 'Interrogative (question)',
      length: 'M'
    },
    {
      tcId: 'Pos_Fun_008',
      name: 'informal language',
      input: 'ee unaata ubata ehema nokara inna thibbaa machan. eeki hodha kellek',
      expected: 'ඒ උනාට උබට එහෙම නොකර ඉන්න තිබ්බා මචන්. ඒකි හොද කෙල්ලෙක්',
      category: 'Daily language usage',
      grammar: 'Slang / informal language',
      length: 'M'
    },
    {
      tcId: 'Pos_Fun_009',
      name: 'Question request',
      input: 'mama campus ekee assignment ekaka hira velaa inne. dhaen mata oyath ekka kathaa kara kara inna velaavak naehae. api passe kathaa karamudha?',
      expected: 'මම campus එකේ assignment එකක හිර වෙලා ඉන්නේ. දැන් මට ඔයත් එක්ක කතා කර කර ඉන්න වෙලාවක් නැහැ. අපි පස්සෙ කතා කරමුද?',
      category: 'Greeting / request / response',
      grammar: 'Interrogative (question)',
      length: 'M'
    },
    
    // Commands
    {
      tcId: 'Pos_Fun_010',
      name: 'command',
      input: 'karuNaakaralaa oyaa ee viBhaagayata suudhaanam vuna vidhiha gaena mata kiyanna puluvandha? eeka mata loku udhavvak veevi',
      expected: 'කරුණාකරලා ඔයා ඒ විභාගයට සූදානම් වුන විදිහ ගැන මට කියන්න පුලුවන්ද? ඒක මට ලොකු උදව්වක් වේවි',
      category: 'Greeting / request / response',
      grammar: 'Imperative (command)',
      length: 'S'
    },
    {
      tcId: 'Pos_Fun_011',
      name: 'Polite command',
      input: 'karuNaakaralaa dhiilaa thiyena upadhes pathrikaava hodhin kiyavaa ee anuva pathrikaava puravaa apa vetha baara dhenna',
      expected: 'කරුණාකරලා දීලා තියෙන උපදෙස් පත්‍රිකාව හොදින් කියවා ඒ අනුව පත්‍රිකාව පුරවා අප වෙත බාර දෙන්න',
      category: 'Greeting / request / response',
      grammar: 'Imperative (command)',
      length: 'M'
    },
    
    // Greetings and Responses
    {
      tcId: 'Pos_Fun_012',
      name: 'greeting',
      input: 'suBha dhahavalak veevaa! Uthsava saBhaavata paemiNi siyaluma samBhaavaniiya amuththan saadharayen piLigannavaa!',
      expected: 'සුභ දහවලක් වේවා! උත්සව සභාවට පැමිණි සියලුම සම්භාවනීය අමුත්තන් සාදරයෙන් පිළිගන්නවා!',
      category: 'Greeting / request / response',
      grammar: 'Simple sentence',
      length: 'M'
    },
    {
      tcId: 'Pos_Fun_013',
      name: 'Simple tense',
      input: 'mama adha vaeda ivara vedhdhi rae venavaa, ee nisaa oyaa heta apea gedhara enna',
      expected: 'මම අද වැඩ ඉවර වෙද්දි රැ වෙනවා, ඒ නිසා ඔයා හෙට අපේ ගෙදර එන්න',
      category: 'Input formatting',
      grammar: 'Simple sentence',
      length: 'M'
    },
    
    // Tense Variations
    {
      tcId: 'Pos_Fun_014',
      name: 'Past tense action',
      input: 'mama mahansi velaa paadam karapu nisaa avasan viBhaagaya hodhin kara ganna puluvan unaa',
      expected: 'මම මහන්සි වෙලා පාඩම් කරපු නිසා අවසන් විභාගය හොදින් කර ගන්න පුලුවන් උනා',
      category: 'Daily language usage',
      grammar: 'Past tense',
      length: 'M'
    },
    {
      tcId: 'Pos_Fun_015',
      name: 'Present tense plan',
      input: 'atha hoodhan enna kaeema kanna dhaen godak rae velaa thiyenne',
      expected: 'අත හෝදන් එන්න කෑම කන්න දැන් ගොඩක් රැ වෙලා තියෙන්නෙ',
      category: 'Daily language usage',
      grammar: 'Simple tense',
      length: 'M'
    },
    
    // Negations
    {
      tcId: 'Pos_Fun_016',
      name: 'Simple tence',
      input: 'mata adha havasata paan kanna oonee. oyaa paan valin rasa sandwich ekak hadhanna mata kanna',
      expected: 'මට අද හවසට පාන් කන්න ඕනේ. ඔයා පාන් වලින් රස sandwich එකක් හදන්න මට කන්න',
      category: 'Daily language usage',
      grammar: 'Input robustness',
      length: 'M'
    },
    {
      tcId: 'Pos_Fun_017',
      name: 'Simple statement',
      input: 'oyaagee NIC number eka dhepaarak check karalaa methanin liyanna',
      expected: 'ඔයාගේ NIC number එක දෙපාරක් check කරලා මෙතනින් ලියන්න',
      category: 'Daily language usage',
      grammar: 'Simple sentence',
      length: 'M'
    },
    
    // Plural and Pronouns
    {
      tcId: 'Pos_Fun_018',
      name: 'Plural pronoun usage',
      input: 'api giya sathiyee gedhara gihin edhdhi gamen genaapu aluth palathuru thamayi mevaa',
      expected: 'අපි ගිය සතියේ ගෙදර ගිහින් එද්දි ගමෙන් ගෙනාපු අලුත් පලතුරු තමයි මෙවා',
      category: 'Daily language usage',
      grammar: 'Plural form',
      length: 'M'
    },
    
    // Word Combinations
    {
      tcId: 'Pos_Fun_019',
      name: 'Common phrase pattern',
      input: 'eyaa sathiyak vithara kaalaya aran podda podda lassanata ee chithraya aedhalaa ivara kalaa',
      expected: 'එයා සතියක් විතර කාලය අරන් පොඩ්ඩ පොඩ්ඩ ලස්සනට ඒ චිත්‍රය ඇදලා ඉවර කලා',
      category: 'Repeated word expressions used for emphasis',
      grammar: 'Simple sentence',
      length: 'M'
    },
    
    // Mixed Language
    {
      tcId: 'Pos_Fun_020',
      name: 'English brand term embedded',
      input: 'mama anthimata dhaapu youtube video eka oyaa baeluvadha? eekata lassana comments godak thibbaa',
      expected: 'මම අන්තිමට දාපු youtube video එක ඔයා බැලුවද? ඒකට ලස්සන comments ගොඩක් තිබ්බා',
      category: 'Mixed Singlish + English',
      grammar: 'Simple sentence',
      length: 'M'
    },
    {
      tcId: 'Pos_Fun_021',
      name: 'Place name preservation',
      input: 'api iiLaga match eka balanna kandy yamudha?',
      expected: 'අපි ඊළග match එක බලන්න kandy යමුද?',
      category: 'Names / places / common English words',
      grammar: 'Future tense',
      length: 'M'
    },
    
    // Punctuation
    {
      tcId: 'Pos_Fun_022',
      name: 'Exclamation mark handling',
      input: 'eyaata horen oyaa oya karana vaedee haridha?',
      expected: 'එයාට හොරෙන් ඔයා ඔය කරන වැඩේ හරිද?',
      category: 'Punctuation / numbers',
      grammar: 'Simple sentence',
      length: 'M'
    },
    
    // Numbers and Formats
    {
      tcId: 'Pos_Fun_023',
      name: 'Currency amount',
      input: 'adha mama gedharata gaththu badu vala mila RS.5520',
      expected: 'අද මම ගෙදරට ගත්තු බඩු වල මිල RS.5520',
      category: 'numbers',
      grammar: 'Simple sentence',
      length: 'M'
    },
    
    // Medium Length
    {
      tcId: 'Pos_Fun_024',
      name: 'Medium length conversation',
      input: 'adha api lectures ivara velaa havasata cafe ekakata yanavaa assignment eka ivara karanna eeka ivra velaa presentation ekath hadhanna thiyenavaa. ee nisaa mama adha gedhara edhdhi rae veyi, oyaa nidhaa ganna.',
      expected: 'අද අපි lectures ඉවර වෙලා හවසට cafe එකකට යනවා assignment එක ඉවර කරන්න ඒක ඉව්‍ර වෙලා presentation එකත් හදන්න තියෙනවා. ඒ නිසා මම අද ගෙදර එද්දි රැ වෙයි, ඔයා නිදා ගන්න.',
      category: 'Daily language usage',
      grammar: 'Compound sentence',
      length: 'M'
    }
  ],
  
  negative: [
    {
      tcId: 'Neg_Fun_001',
      name: 'Missing space between words',
      input: 'mamapodivaedakainnee',
      expected: 'මම පොඩි වැඩක ඉන්නේ',
      category: 'Typographical error handling',
      grammar: 'Simple sentence',
      length: 'S'
    },
    {
      tcId: 'Neg_Fun_002',
      name: 'Joined compound words',
      input: 'apicampusyanavahaeta',
      expected: 'අපි campus යනවා හෙට',
      category: 'Typographical error handling',
      grammar: 'Future tense',
      length: 'S'
    },
    {
      tcId: 'Neg_Fun_003',
      name: 'Mixed spacing issues',
      input: 'mama    mee    sellam    baduva gaththee magee akkaagee dhuvata',
      expected: 'මම මේ සෙල්ලම් බඩුව ගත්තේ මගේ අක්කාගේ දුවට',
      category: 'Formatting (spaces / line breaks / paragraph)',
      grammar: 'Simple sentence',
      length: 'M'
    },
    {
      tcId: 'Neg_Fun_004',
      name: 'Unsupported language',
      input: 'api ichigo kadanna giyaa',
      expected: 'අපි ස්ට්‍රව්බෙරි කඩන්න ගියා',
      category: 'Unsupported language input',
      grammar: 'Simple sentence',
      length: 'S'
    },
    {
      tcId: 'Neg_Fun_005',
      name: 'Informal slang phrase',
      input: 'adoo bn patta ah',
      expected: 'අඩෝ බන් පට්ට අහා',
      category: 'Slang / informal language',
      grammar: 'Simple sentence',
      length: 'S'
    },
    {
      tcId: 'Neg_Fun_006',
      name: 'Colloquial expression',
      input: 'adoo eeka harima lassanayi',
      expected: 'අඩෝඕ ඒක හරිම ලස්සනයි',
      category: 'Slang / informal language',
      grammar: 'Interrogative (question)',
      length: 'S'
    },
    {
      tcId: 'Neg_Fun_007',
      name: 'Mixed English with errors',
      input: 'mamainstergramekeelassanastoryekakuploadkaLaa',
      expected: 'මම ඉන්ස්ටෙර්ග්‍රම් එකේ ලස්සන story එකක් upload කළා',
      category: 'Mixed Singlish + English',
      grammar: 'Past tense',
      length: 'M'
    },
    {
      tcId: 'Neg_Fun_008',
      name: 'Mixed English',
      input: 'This is for you',
      expected: 'දිස් ඊස් for යූ',
      category: 'Mixed Singlish + English',
      grammar: 'Simple sentence',
      length: 'S'
    },
    {
      tcId: 'Neg_Fun_009',
      name: 'Daytoday words',
      input: 'tnx fr u hlpng',
      expected: 'තෑන්ක්ස් for යුවර් හෙල්පින්',
      category: 'Unsupported abbreviations',
      grammar: 'Simple sentence',
      length: 'S'
    },
    {
      tcId: 'Neg_Fun_010',
      name: 'Joined compound words',
      input: 'mageebaeegekalassanadha',
      expected: 'මගේ බෑග් එක ලස්සනද',
      category: 'Typographical error handling',
      grammar: 'Question',
      length: 'S'
    }
  ],
  
  ui: {
    tcId: 'Pos_UI_001',
    name: 'Real-time translation updates as typing',
    input: 'mama gedhara yanavaa',
    partialInput: 'mama gedhara',
    expectedFull: 'මම ගෙදර යනවා',
    category: 'Usability flow',
    grammar: 'Present tense',
    length: 'S'
  }
};

// Helper Functions
class TranslatorPage {
  constructor(page) {
    this.page = page;
  }

  async navigateToSite() {
    await this.page.goto(CONFIG.url);
    await this.page.waitForLoadState('networkidle');
    await this.page.waitForTimeout(CONFIG.timeouts.pageLoad);
  }

  async getInputField() {
    return this.page.getByRole('textbox', { name: CONFIG.selectors.inputField });
  }

  async getOutputField() {
    return this.page
      .locator(CONFIG.selectors.outputContainer)
      .filter({ hasNot: this.page.locator('textarea') })
      .first();
  }

  async clearAndWait() {
    const input = await this.getInputField();
    await input.clear();
    await this.page.waitForTimeout(CONFIG.timeouts.afterClear);
  }

  async typeInput(text) {
    const input = await this.getInputField();
    await input.fill(text);
  }

  async waitForOutput() {
    await this.page.waitForFunction(
      () => {
        const elements = Array.from(
          document.querySelectorAll('.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap')
        );
        const output = elements.find(el => {
          const isInputField = el.tagName === 'TEXTAREA' || el.getAttribute('role') === 'textbox';
          return !isInputField && el.textContent && el.textContent.trim().length > 0;
        });
        return output !== undefined;
      },
      { timeout: 10000 }
    );
    await this.page.waitForTimeout(CONFIG.timeouts.translation);
  }

  async getOutputText() {
    const output = await this.getOutputField();
    const text = await output.textContent();
    return text.trim();
  }

  async performTranslation(inputText) {
    await this.clearAndWait();
    await this.typeInput(inputText);
    await this.waitForOutput();
    return await this.getOutputText();
  }
}

// Test Suite
test.describe('SwiftTranslator - Singlish to Sinhala Conversion Tests', () => {
  let translator;

  test.beforeEach(async ({ page }) => {
    translator = new TranslatorPage(page);
    await translator.navigateToSite();
  });

  // Positive Functional Tests
  test.describe('Positive Functional Tests', () => {
    for (const testCase of TEST_DATA.positive) {
      test(`${testCase.tcId} - ${testCase.name}`, async () => {
        const actualOutput = await translator.performTranslation(testCase.input);
        expect(actualOutput).toBe(testCase.expected);
        await translator.page.waitForTimeout(CONFIG.timeouts.betweenTests);
      });
    }
  });

  // Negative Functional Tests
  test.describe('Negative Functional Tests', () => {
    for (const testCase of TEST_DATA.negative) {
      test(`${testCase.tcId} - ${testCase.name}`, async () => {
        const actualOutput = await translator.performTranslation(testCase.input);
        expect(actualOutput).toBe(testCase.expected);
        await translator.page.waitForTimeout(CONFIG.timeouts.betweenTests);
      });
    }
  });

  // UI Test
  test.describe('UI Functionality Tests', () => {
    test(`${TEST_DATA.ui.tcId} - ${TEST_DATA.ui.name}`, async ({ page }) => {
      const translator = new TranslatorPage(page);
      const input = await translator.getInputField();
      const output = await translator.getOutputField();

      await translator.clearAndWait();
      
      // Type partial input
      await input.pressSequentially(TEST_DATA.ui.partialInput, { delay: 150 });
      
      // Wait for partial output
      await page.waitForTimeout(1500);
      
      // Verify partial translation appears
      let outputText = await output.textContent();
      expect(outputText.trim().length).toBeGreaterThan(0);
      
      // Complete typing
      await input.pressSequentially(TEST_DATA.ui.input.substring(TEST_DATA.ui.partialInput.length), { delay: 150 });
      
      // Wait for full translation
      await translator.waitForOutput();
      
      // Verify full translation
      outputText = await translator.getOutputText();
      expect(outputText).toBe(TEST_DATA.ui.expectedFull);
      
      await page.waitForTimeout(CONFIG.timeouts.betweenTests);
    });
  });
});
