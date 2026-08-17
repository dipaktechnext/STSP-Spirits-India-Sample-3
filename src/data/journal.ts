import { CocktailRecipe } from '../types';

export const COCKTAILS: CocktailRecipe[] = [
  {
    id: 'royal-saffron-old-fashioned',
    name: 'The Royal Saffron Old Fashioned',
    spiritCategory: 'Whisky',
    spiritUsed: 'STSP Amrutayus 12-Year Single Malt',
    difficulty: 'Intermediate',
    prepTime: '4 mins',
    glassware: 'Cut Crystal Old Fashioned Tumbler',
    garnish: 'Torched orange peel with saffron strands',
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=1000&auto=format&fit=crop',
    flavourProfile: 'Rich, Smoky, Saffron-infused, Aromatic Citrus',
    ingredients: [
      { amount: '60 ml', name: 'STSP Amrutayus 12-Year Single Malt Whisky' },
      { amount: '10 ml', name: 'Artisanal Kashmiri Saffron Sugar Syrup' },
      { amount: '2 dashes', name: 'Angostura Aromatic Bitters' },
      { amount: '1 dash', name: 'Orange Bitters' },
      { amount: '1 block', name: 'Hand-carved Crystal Clear Ice' }
    ],
    instructions: [
      'Add saffron syrup and both bitters to a chilled mixing glass.',
      'Pour 60 ml of STSP Amrutayus Single Malt and fill with solid ice cubes.',
      'Stir smoothly with a bar spoon for 35 revolutions until perfectly chilled and integrated.',
      'Strain over a single large hand-carved crystal ice sphere in a heavy rocks glass.',
      'Express the essential oils of a fresh orange peel over the glass rim and flame briefly.'
    ]
  },
  {
    id: 'nilgiri-monsoon-gimlet',
    name: 'Nilgiri Monsoon Cloud Gimlet',
    spiritCategory: 'Gin',
    spiritUsed: 'STSP Nilgiri Botanical Craft Gin',
    difficulty: 'Easy',
    prepTime: '3 mins',
    glassware: 'Chilled Vintage Nick & Nora Glass',
    garnish: 'Thin Gondhoraj lime wheel & bruised tea leaf',
    image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?q=80&w=1000&auto=format&fit=crop',
    flavourProfile: 'Crisp, Citrus-forward, Botanical, Herbaceous',
    ingredients: [
      { amount: '60 ml', name: 'STSP Nilgiri Botanical Craft Gin' },
      { amount: '25 ml', name: 'Fresh Bengali Gondhoraj Lime Juice' },
      { amount: '15 ml', name: 'Nilgiri Earl Grey Infused Honey Cordial' },
      { amount: '1 sprig', name: 'Fresh Rosemary or Kaffir Leaf' }
    ],
    instructions: [
      'Chill your Nick & Nora stem glass in the freezer for 10 minutes.',
      'Add STSP Nilgiri Gin, fresh Gondhoraj lime juice, and tea-infused honey cordial into a cocktail shaker.',
      'Fill with fresh ice cubes and shake vigorously for 12 seconds.',
      'Fine strain through a tea strainer into the chilled glass.',
      'Garnish with a floating Gondhoraj wheel and slapped fresh tea leaf.'
    ]
  },
  {
    id: 'mandovi-solera-espresso-punch',
    name: 'Mandovi Solera Velvet Espresso Punch',
    spiritCategory: 'Rum',
    spiritUsed: 'STSP Mandovi Solera Reserve 10-Year Rum',
    difficulty: 'Intermediate',
    prepTime: '5 mins',
    glassware: 'Coupe Glass with Gold Rim',
    garnish: 'Three roasted Chikmagalur coffee beans & freshly grated nutmeg',
    image: 'https://images.unsplash.com/photo-1574056067201-ac83fb22f772?q=80&w=1000&auto=format&fit=crop',
    flavourProfile: 'Decadent, Rich Molasses, Bold Coffee, Velvety Crema',
    ingredients: [
      { amount: '50 ml', name: 'STSP Mandovi Solera 10-Year Rum' },
      { amount: '30 ml', name: 'Fresh Hot Espresso or Chikmagalur Filter Decoction' },
      { amount: '15 ml', name: 'Goan Jaggery Liqueur or Dark Syrup' },
      { amount: '10 ml', name: 'Almond Orgeat' }
    ],
    instructions: [
      'Pull a fresh, hot shot of concentrated coffee decoction.',
      'Add Mandovi Solera Rum, hot espresso, jaggery syrup, and almond orgeat into shaker.',
      'Pack immediately with large ice cubes to shock-chill without excess dilution.',
      'Shake with maximum velocity for 15 seconds to produce a thick, silky crema foam.',
      'Double strain into a pre-chilled gold rim coupe glass.'
    ]
  },
  {
    id: 'himalayan-glacier-dry-martini',
    name: 'Himalayan Glacier Quartz Martini',
    spiritCategory: 'Vodka',
    spiritUsed: 'STSP Kanchenjunga Glacial Craft Vodka',
    difficulty: 'Master Craftsman',
    prepTime: '4 mins',
    glassware: 'Diamond Cut Martini Glass',
    garnish: 'Castelvetrano Olive & Lemon Ribbon',
    image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?q=80&w=1000&auto=format&fit=crop',
    flavourProfile: 'Sub-Zero Clean, Silk Texture, Delicate Saline Mineral',
    ingredients: [
      { amount: '70 ml', name: 'STSP Kanchenjunga Glacial Craft Vodka (Sub-Zero chilled)' },
      { amount: '10 ml', name: 'Dry French Vermouth' },
      { amount: '2 drops', name: 'Himalayan Pink Salt Mineral Saline' },
      { amount: '1 dash', name: 'Orange Peel Essence' }
    ],
    instructions: [
      'Ensure both the vodka and martini glass have been resting in the freezer.',
      'In an insulated crystal mixing glass, combine vermouth and glacial vodka with dense ice.',
      'Slowly stir for 45 continuous revolutions to reach optimal velvet texture without clouding.',
      'Strain into the frosted martini glass and add two drops of Himalayan mineral saline.',
      'Express fresh lemon zest and discard, or place a queen green olive.'
    ]
  }
];

export const DISTILLATION_PILLARS = [
  {
    step: '01',
    title: 'Himalayan Glacial Provenance',
    subtitle: 'Pure Glacial Meltwater & Terroir',
    description: 'Every drop begins with pristine water trickling through ancient Himalayan quartz beds. High in natural mineral complexity, low in carbonates, providing the ultimate catalyst for delicate esters.',
    icon: 'Droplets',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=800&auto=format&fit=crop'
  },
  {
    step: '02',
    title: 'Indigenous 6-Row Malt & Vedic Botanicals',
    subtitle: 'Biodiversity of the Indian Subcontinent',
    description: 'We source 100% native Indian 6-row malted barley, offering smaller kernels richer in husk depth and enzymatic sugar yield. Our gins and rums infuse botanicals harvested across 8 Indian bio-reserves.',
    icon: 'Sparkles',
    image: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?q=80&w=800&auto=format&fit=crop'
  },
  {
    step: '03',
    title: 'Hand-Forged Copper Pot Stills',
    subtitle: 'Slow Batch Fractional Alembics',
    description: 'Hand-hammered by generational coppersmiths. The extended copper contact scrubs harsh sulfur compounds and coaxes out floral, honeyed, and dried tropical fruit congeners in slow micro-batches.',
    icon: 'Flame',
    image: 'https://images.unsplash.com/photo-1569529465841-dfecdab7503b?q=80&w=800&auto=format&fit=crop'
  },
  {
    step: '04',
    title: 'Dynamic Climate Maturation',
    subtitle: 'Accelerated Tropical & Alpine Aging',
    description: 'Unlike Scottish cellars, India’s extreme temperature swings cause wood pores to contract and expand intensely. Our spirits absorb 3 to 4 times the oak tannins and caramel sugars in a fraction of the time.',
    icon: 'Clock',
    image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=800&auto=format&fit=crop'
  }
];

export const GLOBAL_AWARDS = [
  {
    title: 'San Francisco World Spirits Competition',
    year: '2025',
    award: 'Double Gold Medal',
    spirit: 'STSP Amrutayus 12-Year Single Malt',
    quote: '“A revelation in global single malts. The convergence of peat and Indian port finish is world-class.”'
  },
  {
    title: 'World Gin Awards - London',
    year: '2025',
    award: 'Best Contemporary Indian Gin',
    spirit: 'STSP Nilgiri Botanical Craft Gin',
    quote: '“Masterful integration of rare tea varietals and Gondhoraj citrus that redefines contemporary craft gin.”'
  },
  {
    title: 'International Wine & Spirit Competition (IWSC)',
    year: '2024',
    award: '98 Points - Gold Outstanding',
    spirit: 'STSP Rajwada Royal Reserve 15-Year',
    quote: '“Extravagant, oily, bursting with sun-ripened dates, saffron honey, and profound desert wood complexity.”'
  },
  {
    title: 'World Rum Awards',
    year: '2025',
    award: 'Best Solera Aged Dark Rum',
    spirit: 'STSP Mandovi Solera Reserve 10-Year',
    quote: '“Captures the coastal tropical soul of Goa with unctuous jaggery and rich toasted bourbon oak.”'
  }
];
