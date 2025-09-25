// Mock data for the voice assistant app

export const mockChats = [
  {
    id: '1',
    message: 'Hujambo, nataka kujua kuhusu akaunti ya benki',
    response: 'Habari yako! Ninasaidia katika masuala ya benki. Unahitaji msaada gani hasa? Unaweza kuniuliza kuhusu kufungua akaunti, mikopo, au huduma nyingine za benki.',
    language: 'swahili',
    timestamp: new Date(Date.now() - 1000 * 60 * 5)
  },
  {
    id: '2',
    message: 'Ningĩkorwo ngwenda kũhurũkĩra mbeeca',
    response: 'Nĩngũgũteithia na ũhoro wa gũtũma mbeeca. Nĩ kũrĩ na njĩra nyingi cia gũtũma mbeeca ta M-Pesa, benki, kana matũme ma mbeeca. Nĩ njĩra ĩrĩkũ ũrenda gũtũmĩra?',
    language: 'kikuyu',
    timestamp: new Date(Date.now() - 1000 * 60 * 10)
  }
];

export const mockBankingServices = [
  {
    id: '1',
    title: 'Kufungua Akaunti ya Benki',
    description: 'Jifunze hatua za kufungua akaunti ya benki na vitu unavyohitaji',
    steps: [
      'Chukua kitambulisho chako (ID au pasipoti)',
      'Piga picha za pasipoti 2',
      'Enda benki na fomu ya maombi',
      'Weka fedha za awali (kwa kawaida Sh. 1,000)',
      'Subiri kadi yako ya ATM siku 5-7'
    ],
    requirements: ['Kitambulisho halali', 'Picha za pasipoti', 'Fedha za awali', 'Kazi au mapato']
  },
  {
    id: '2',
    title: 'Mikopo ya Benki',
    description: 'Aina mbalimbali za mikopo na mahitaji yake',
    steps: [
      'Jaza fomu ya ombi la mkopo',
      'Toa vielelezo vya mapato yako',
      'Patia dhamana au kitu cha kuongoza mkopo',
      'Subiri ukaguzi wa benki (siku 7-14)',
      'Pokea mkopo na anza kulipa'
    ],
    requirements: ['Akaunti ya benki', 'Kazi ya kudumu', 'Ripoti ya mapato', 'Dhamana']
  }
];

export const mockHealthcareServices = [
  {
    id: '1',
    title: 'NHIF Registration',
    description: 'Jinsi ya kujisajili na NHIF na faida zake',
    steps: [
      'Enda ofisi ya NHIF karibu nawe',
      'Jaza fomu ya usajili',
      'Toa kitambulisho na picha',
      'Lipa ada ya kwanza',
      'Pokea kadi ya NHIF'
    ],
    requirements: ['Kitambulisho halali', 'KRA PIN', 'Picha za pasipoti', 'Ada ya kwanza Sh. 500']
  },
  {
    id: '2',
    title: 'Kupata Huduma za Hospitali',
    description: 'Hospitali za karibu na huduma zinazotolewa',
    steps: [
      'Tafuta hospitali ya karibu',
      'Chukua kitambulisho na kadi ya NHIF',
      'Enda kwenye reception',
      'Jaza fomu ya huduma',
      'Subiri kupimwa na daktari'
    ],
    requirements: ['Kitambulisho', 'Kadi ya NHIF (ikiwa unazo)', 'Historia ya matibabu']
  }
];

export const mockGovernmentServices = [
  {
    id: '1',
    title: 'Kupata Kitambulisho (ID)',
    description: 'Hatua za kupata kitambulisho cha kwanza au badala',
    steps: [
      'Enda huduma center karibu nawe',
      'Jaza fomu ya ombi',
      'Toa hati za kuzaliwa',
      'Piga picha na vidole vyako',
      'Lipa ada ya Sh. 100',
      'Subiri ID yako kufika (wiki 2-4)'
    ],
    requirements: ['Hati za kuzaliwa', 'Picha za pasipoti', 'Ada ya Sh. 100']
  },
  {
    id: '2',
    title: 'KRA PIN Registration',
    description: 'Jinsi ya kupata KRA PIN kwa ushuru',
    steps: [
      'Tembelea tovuti ya KRA',
      'Jaza taarifa zako za kibinafsi',
      'Toa kitambulisho na picha',
      'Subiri barua pepe ya uthibitisho',
      'Pokea PIN yako'
    ],
    requirements: ['Kitambulisho halali', 'Barua pepe', 'Nambari ya simu']
  }
];

export const languages = [
  { code: 'sw', name: 'Kiswahili' },
  { code: 'en', name: 'English' },
  { code: 'ki', name: 'Kikuyu' },
  { code: 'luo', name: 'Luo' }
];

export const commonPhrases = {
  greeting: {
    sw: 'Hujambo, ninaweza kukusaidia?',
    en: 'Hello, how can I help you?',
    ki: 'Wĩ mwega, no gũkũteithia atĩa?',
    luo: 'Misawa, kaka anyalo konyie nade?'
  },
  goodbye: {
    sw: 'Asante kwa kutembelea. Rudi tena!',
    en: 'Thank you for visiting. Come back again!',
    ki: 'Asante nĩ gũũka. Ũcooke rĩngĩ!',
    luo: 'Erokamano kuom biro. Duwuru kendo!'
  }
};