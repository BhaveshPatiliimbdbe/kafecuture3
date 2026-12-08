(function (root) {
  const base =
    typeof document !== 'undefined' && document.documentElement
      ? document.documentElement.getAttribute('data-base') || '.'
      : '.';

  const img = function (filename) {
    return base + '/assets/images/' + filename;
  };

  const BUSINESS_INFO = {
    name: 'Kafe Culture',
    tagline: 'Specialty Coffee, Croissants & All-Day Brunch in the heart of Jalgaon',
    addressLine1: 'Ganesh Nagar, near Union Bank',
    addressLine2: 'Sindhi Colony Road, Akashwani',
    cityStatePin: 'Jalgaon, Maharashtra 425001',
    phoneDisplay: '+91 70303 70370',
    phoneHref: 'tel:+917030370370',
    instagramHandle: '@kafe.culture',
    instagramUrl: 'https://www.instagram.com/kafe.culture/',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Kafe+Culture+Ganesh+Nagar+Sindhi+Colony+Road+Jalgaon+Maharashtra+425001',
    coordinates: {
      lat: 21.0059,
      lng: 75.5579,
    },
    hours: {
      daily: '8:30 AM – 10:30 PM',
      bakes: '8:30 AM – 12:30 PM (Morning Batch)',
      brunch: '9:30 AM – 10:30 PM (All-Day)',
    },
  };

  const CAFE_IMAGES = {
    heroCollage: img('hero_brunch_coffee_collage_1796656771166.jpg'),
    coffeePourOver: img('coffee_pour_over_espresso_1796656771063.jpg'),
    butterCroissants: img('golden_butter_croissants_1796656771381.jpg'),
    sourdoughAvocado: img('brunch_sourdough_avocado_1796656772056.jpg'),
    icedMatchaColdBrew: img('iced_matcha_cold_brew_1796656771621.jpg'),
    cafeInterior: img('cafe_interior_workspace_1796656772636.jpg'),
  };

  const GALLERY_PHOTOS = [
    {
      id: 'g1',
      src: CAFE_IMAGES.butterCroissants,
      alt: 'Flaky golden butter and almond croissants served with espresso at Kafe Culture Jalgaon',
      title: 'Morning Croissant Batch',
      caption: 'Laminated French butter croissants & roasted almond croissants straight from the deck oven.',
      aspect: 'landscape',
    },
    {
      id: 'g2',
      src: CAFE_IMAGES.icedMatchaColdBrew,
      alt: 'Iced caramel latte and ceremonial iced matcha latte on sandstone table',
      title: 'Iced Matcha & Salted Caramel Cold Brew',
      caption: 'Cool, balanced afternoon pours built for slow study sessions and warm Jalgaon afternoons.',
      aspect: 'portrait',
    },
    {
      id: 'g3',
      src: CAFE_IMAGES.sourdoughAvocado,
      alt: 'Artisan sourdough avocado toast with heirloom cherry tomatoes and feta crumble',
      title: 'Heirloom Avocado Sourdough',
      caption: 'Crisp country sourdough layered with smashed avocado, cherry tomatoes, feta, and herb oil.',
      aspect: 'landscape',
    },
    {
      id: 'g4',
      src: CAFE_IMAGES.coffeePourOver,
      alt: 'Terracotta cup flat white with tulip latte art beside glass V60 pour-over',
      title: 'V60 Filter & Terracotta Flat White',
      caption: '100% Chikmagalur Arabica pulled velvety as a flat white or hand-poured through a V60.',
      aspect: 'landscape',
    },
    {
      id: 'g5',
      src: CAFE_IMAGES.cafeInterior,
      alt: 'Sunlit interior of Kafe Culture with teak tables, terracotta arches, and remote workers',
      title: 'The Sunlit Window Tables',
      caption: 'Quiet teak desks, fast Wi-Fi, and power outlets at every corner in Ganesh Nagar.',
      aspect: 'landscape',
    },
    {
      id: 'g6',
      src: CAFE_IMAGES.heroCollage,
      alt: 'Specialty coffee flat whites, croissants, berry pancakes, and granola brunch table spread',
      title: 'Weekend Brunch Spread',
      caption: 'Shareable morning plates, berry ricotta pancakes, cold brew bottles, and warm bakes.',
      aspect: 'square',
    },
  ];

  const MENU_ITEMS = [
    {
      id: 'flat-white',
      name: 'Signature Flat White',
      category: 'coffee',
      categoryLabel: 'Specialty Coffee',
      priceInr: 190,
      description: 'Double ristretto pulled from Chikmagalur estate beans with silky steamed microfoam.',
      notes: 'Available with oat or almond milk · Zero-sugar option',
      dietary: 'Veg · House Classic',
      featured: true,
    },
    {
      id: 'v60-pourover',
      name: 'Single-Origin V60 Pour-Over',
      category: 'coffee',
      categoryLabel: 'Specialty Coffee',
      priceInr: 220,
      description: 'Clean, aromatic hand-brewed filter coffee highlighting roasted hazelnut and cacao nib notes.',
      notes: 'Served hot or flash-chilled over clear ice',
      dietary: 'Vegan · Slow Brew',
      featured: true,
    },
    {
      id: 'iced-matcha',
      name: 'Uji Ceremonial Iced Matcha',
      category: 'coffee',
      categoryLabel: 'Specialty Coffee',
      priceInr: 250,
      description: 'Hand-whisked Japanese green tea poured gently over cold milk and crushed ice.',
      notes: 'Lightly sweetened with raw forest honey on request',
      dietary: 'Veg · Caffeine Balance',
    },
    {
      id: 'cold-brew-tonic',
      name: '18-Hour Salted Caramel Cold Brew',
      category: 'coffee',
      categoryLabel: 'Specialty Coffee',
      priceInr: 210,
      description: 'Slow-steeped Chikmagalur cold brew topped with house sea-salt caramel cream.',
      notes: 'Low acidity, smooth chocolate finish',
      dietary: 'Veg · Afternoon Favourite',
    },
    {
      id: 'butter-croissant',
      name: 'Cultured Butter Croissant',
      category: 'bakes',
      categoryLabel: 'Croissants & Bakes',
      priceInr: 180,
      description: 'Honeycomb-crumbed, shatteringly crisp pastry laminated over three days with cultured butter.',
      notes: 'Fresh morning batch from 8:30 AM · Pairs with espresso',
      dietary: 'Veg · Baked Daily',
      featured: true,
    },
    {
      id: 'almond-croissant',
      name: 'Toasted Frangipane Almond Croissant',
      category: 'bakes',
      categoryLabel: 'Croissants & Bakes',
      priceInr: 230,
      description: 'Twice-baked butter croissant filled with roasted almond cream and flaked almonds.',
      notes: 'Warm dusting of vanilla bean sugar',
      dietary: 'Veg · Bestseller',
      featured: true,
    },
    {
      id: 'pain-au-chocolat',
      name: '70% Dark Chocolate Pain au Chocolat',
      category: 'bakes',
      categoryLabel: 'Croissants & Bakes',
      priceInr: 210,
      description: 'Flaky laminated pastry folded around twin batons of dark single-origin couverture.',
      notes: 'Crisp crust, molten centre',
      dietary: 'Veg · Morning Bake',
    },
    {
      id: 'avocado-sourdough',
      name: 'Heirloom Avocado Sourdough',
      category: 'brunch',
      categoryLabel: 'All-Day Brunch',
      priceInr: 340,
      description: 'Country sourdough toast with smashed avocado, blistered cherry tomatoes, feta, and dukkah.',
      notes: 'Jain preparation available on request',
      dietary: 'Veg · All-Day Brunch',
      featured: true,
    },
    {
      id: 'pesto-focaccia',
      name: 'Burrata & Basil Pesto Focaccia',
      category: 'brunch',
      categoryLabel: 'All-Day Brunch',
      priceInr: 360,
      description: 'House rosemary focaccia pressed warm with fresh basil pesto, rocket leaves, and confit tomato.',
      notes: 'Served with herb-roasted baby potatoes',
      dietary: 'Veg · House Favourite',
      featured: true,
    },
    {
      id: 'berry-pancakes',
      name: 'Whipped Mascarpone Berry Pancakes',
      category: 'brunch',
      categoryLabel: 'All-Day Brunch',
      priceInr: 310,
      description: 'Three tall buttermilk pancakes layered with whipped mascarpone, seasonal berries, and maple.',
      notes: 'Ideal for sharing at weekend brunch',
      dietary: 'Veg · Sweet Plate',
    },
    {
      id: 'granola-bowl',
      name: 'Toasted Maple Granola & Yogurt Bowl',
      category: 'brunch',
      categoryLabel: 'All-Day Brunch',
      priceInr: 280,
      description: 'House-baked oat & pecan clusters over chilled Greek yogurt, compote, and orchard fruit.',
      notes: 'Light, wholesome desk breakfast',
      dietary: 'Veg · Light Bite',
    },
    {
      id: 'tandoori-paneer-melt',
      name: 'Smoked Herb Paneer Sourdough Melt',
      category: 'brunch',
      categoryLabel: 'All-Day Brunch',
      priceInr: 320,
      description: 'Charred cottage cheese, caramelized onion jam, and aged cheddar grilled on rustic sourdough.',
      notes: 'Local Jalgaon favourite for late lunches',
      dietary: 'Veg · Comfort Plate',
    },
  ];

  root.KafeData = {
    BUSINESS_INFO: BUSINESS_INFO,
    CAFE_IMAGES: CAFE_IMAGES,
    GALLERY_PHOTOS: GALLERY_PHOTOS,
    MENU_ITEMS: MENU_ITEMS,
  };
})(typeof globalThis !== 'undefined' ? globalThis : window);
