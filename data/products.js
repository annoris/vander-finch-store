/**
 * VANDER & FINCH — Complete E-Commerce Product Catalog, Brand Spotlights & Lookbook Data
 * Contemporary Menswear, Heritage Footwear & Rare Publications — Melbourne / Copenhagen
 */

window.VANDER_FINCH_DATA = {
  currencies: {
    AUD: { code: 'AUD', symbol: '$', rate: 1.0, label: 'Australia | AUD $' },
    USD: { code: 'USD', symbol: '$', rate: 0.66, label: 'United States | USD $' },
    GBP: { code: 'GBP', symbol: '£', rate: 0.52, label: 'United Kingdom | GBP £' },
    EUR: { code: 'EUR', symbol: '€', rate: 0.61, label: 'European Union | EUR €' },
    NZD: { code: 'NZD', symbol: '$', rate: 1.09, label: 'New Zealand | NZD $' },
    DKK: { code: 'DKK', symbol: 'kr ', rate: 4.55, label: 'Denmark | DKK kr' },
    JPY: { code: 'JPY', symbol: '¥', rate: 102.5, label: 'Japan | JPY ¥' }
  },

  /* Verified realistic backup photography used by the onerror handler in app.js */
  fallbackImages: {
    product: 'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?auto=format&fit=crop&w=1200&q=80',
    editorial: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=1200&q=80',
    storefront: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1600&q=80'
  },

  heroMedia: {
    videoUrl: 'https://atticusfinchclothing.com.au/cdn/shop/videos/c/vp/ef2f543ac1074c43abd6a5229983e332/ef2f543ac1074c43abd6a5229983e332.HD-1080p-7.2Mbps-100822573.mp4',
    posterUrl: 'https://atticusfinchclothing.com.au/cdn/shop/collections/NN07FRACAP_Atticus_Finch_Clothing.jpg?v=1790300120&width=2400',
    storefrontImageUrl: 'https://atticusfinchclothing.com.au/cdn/shop/files/d162f7989059e0a068b248ffce80ec143a5d644b.png?height=938&v=1776406985'
  },

  products: [
    // =========================================================================
    // A. FLAGSHIP FOOTWEAR (The 8 Homepage Hero Products matching live site)
    // =========================================================================
    {
      id: 'vf-fw-01',
      title: 'NN.07 + Clarks Originals Wallabee - Brown',
      brand: 'NN.07',
      category: 'Footwear',
      subcategory: 'Shoes',
      price: 335.00,
      compareAtPrice: null,
      featuredHome: true,
      isNew: true,
      isSale: false,
      variantsCountLabel: '+8 SIZES AVAILABLE',
      sizes: ['EU 40', 'EU 41', 'EU 41.5', 'EU 42', 'EU 42.5', 'EU 43', 'EU 44', 'EU 45'],
      images: [
        'https://cdn.shopify.com/s/files/1/0477/1305/8978/files/4397_9f5a7fea44-xxxx_xxx-1-_3-original.avif?v=1794100447',
        'https://cdn.shopify.com/s/files/1/0477/1305/8978/files/4397_b4228a5007-nn07-x-clarks-1901269382-original.avif?v=1794100538',
        'https://cdn.shopify.com/s/files/1/0477/1305/8978/files/4397_3b6fdcc366-xxxx_xxx-1-_1-original.avif?v=1794100469'
      ],
      description: 'A limited-edition collaboration between Copenhagen house NN.07 and British footwear icon Clarks Originals. Crafted from supple Charles F. Stead suede in a rich espresso brown with bespoke tonal whipstitching, natural plantation crepe sole, and dual embossed leather fobs.',
      details: [
        'Charles F. Stead English suede upper',
        'Natural FSC-certified plantation crepe sole',
        'Co-branded NN.07 & Clarks Originals leather fobs',
        'Full leather lining and archival moccasin construction'
      ]
    },
    {
      id: 'vf-fw-02',
      title: 'NN.07 x Fracap Italian Leather Boots M127 - Grey Pony',
      brand: 'Fracap',
      secondaryBrand: 'NN.07',
      category: 'Footwear',
      subcategory: 'Boots',
      price: 620.00,
      compareAtPrice: null,
      featuredHome: true,
      isNew: true,
      isSale: false,
      variantsCountLabel: '+4 SIZES AVAILABLE',
      sizes: ['EU 41', 'EU 42', 'EU 43', 'EU 44'],
      images: [
        'https://cdn.shopify.com/s/files/1/0477/1305/8978/files/4505_92293c4822-xxxxx_xxx_-2-_2-original.jpg?v=1790058998',
        'https://cdn.shopify.com/s/files/1/0477/1305/8978/files/4505_d5e854d4da-xxxxx_xxx_-2-_1-original.avif?v=1790059011',
        'https://cdn.shopify.com/s/files/1/0477/1305/8978/files/4505_a386e3f330-xxxxx_xxx_-2-_5-original.avif?v=1790059005'
      ],
      description: 'Handcrafted in Monteroni di Lecce, Puglia, the NN.07 × Fracap M127 Scarponcino boot reimagines Italian alpine heritage through Scandinavian restraint. Built with tactile grey hair-on calf leather, gunmetal D-ring eyelets, and a lightweight Vibram Commando lug sole.',
      details: [
        'Handmade in Puglia, Italy by third-generation artisans',
        '100% Italian hair-on pony leather upper with calfskin lining',
        'Vibram® Commando lug sole with storm-welt construction',
        'Includes tonal and contrast hiking laces plus leather care brush'
      ]
    },
    {
      id: 'vf-fw-03',
      title: 'NN.07 x Fracap Italian Leather Boots M127 - Black',
      brand: 'Fracap',
      secondaryBrand: 'NN.07',
      category: 'Footwear',
      subcategory: 'Boots',
      price: 620.00,
      compareAtPrice: null,
      featuredHome: true,
      isNew: true,
      isSale: false,
      variantsCountLabel: '+6 SIZES AVAILABLE',
      sizes: ['EU 40', 'EU 41', 'EU 42', 'EU 43', 'EU 44', 'EU 45'],
      images: [
        'https://cdn.shopify.com/s/files/1/0477/1305/8978/files/4505_ca875fb415-xxxxx_xxx_-3-_2-original.avif?v=1790057911',
        'https://cdn.shopify.com/s/files/1/0477/1305/8978/files/4505_f714c90c38-xxxxx_xxx_-3-_1-original.avif?v=1790057924',
        'https://cdn.shopify.com/s/files/1/0477/1305/8978/files/4505_69df265b2d-xxxxx_xxx_-3-_3-original.avif?v=1790057931'
      ],
      description: 'An architectural monochrome iteration of the M127 Scarponcino boot by NN.07 and Fracap. Cut from full-grain vegetable-tanned Italian calfskin in deep obsidian black, paired with a bellows tongue for weather resistance and a rugged Vibram lug outsole.',
      details: [
        'Hand-built in Monteroni, Italy since 1908',
        'Full-grain vegetable-tanned Italian calfskin leather',
        'Ideal-welt construction on Vibram® Commando sole',
        'Debossed NN.07 × Fracap heel & tongue branding'
      ]
    },
    {
      id: 'vf-fw-04',
      title: 'NN.07 x Fracap Italian Leather Boots M127 - Dark Brown',
      brand: 'Fracap',
      secondaryBrand: 'NN.07',
      category: 'Footwear',
      subcategory: 'Boots',
      price: 620.00,
      compareAtPrice: null,
      featuredHome: true,
      isNew: true,
      isSale: false,
      variantsCountLabel: '+6 SIZES AVAILABLE',
      sizes: ['EU 40', 'EU 41', 'EU 42', 'EU 43', 'EU 44', 'EU 45'],
      images: [
        'https://cdn.shopify.com/s/files/1/0477/1305/8978/files/4505_7c0fc5dd8a-xxxxx_xxx_-1-_2-original.jpg?v=1790057303',
        'https://cdn.shopify.com/s/files/1/0477/1305/8978/files/4505_a3d00efc22-xxxxx_xxx_-1-_1-original.avif?v=1790057326',
        'https://cdn.shopify.com/s/files/1/0477/1305/8978/files/4505_58a99229f9-xxxxx_xxx_-1-_3-original.avif?v=1790057332'
      ],
      description: 'Crafted from waxed dark brown Tuscan leather that develops a rich patina over decades of wear. The NN.07 × Fracap M127 combines traditional Italian mountain bootmaking with a sleek urban silhouette and cushioned anatomical footbed.',
      details: [
        'Waxed Tuscan full-grain calf leather in Dark Espresso',
        'Padded calfskin ankle collar for immediate comfort',
        'Authentic Vibram® Morflex / Commando sole unit',
        'Handcrafted in Fracap’s original Puglian workshop'
      ]
    },
    {
      id: 'vf-fw-05',
      title: 'Fred Perry x Sanders Chukka Boots - Black',
      brand: 'Fred Perry',
      secondaryBrand: 'Sanders',
      category: 'Footwear',
      subcategory: 'Boots',
      price: 660.00,
      compareAtPrice: null,
      featuredHome: true,
      isNew: false,
      isSale: false,
      variantsCountLabel: '+3 SIZES AVAILABLE',
      sizes: ['UK 8', 'UK 9', 'UK 10'],
      images: [
        'https://cdn.shopify.com/s/files/1/0477/1305/8978/files/SB1331_102_V2_Q425_FLAT1_69437f49-395c-44e3-be56-5810f0540817.jpg?v=1785041292',
        'https://cdn.shopify.com/s/files/1/0477/1305/8978/files/SB1331_102_V2_Q425_FLAT3.jpg?v=1771563209',
        'https://cdn.shopify.com/s/files/1/0477/1305/8978/files/SB1331_102_V2_Q425_FLAT6.jpg?v=1771563209'
      ],
      description: 'Made in Rushden, Northamptonshire by heritage shoemaker Sanders & Sanders (est. 1873) exclusively for Fred Perry. Features a refined waxy suede upper, signature mudguard foxing in pure crepe rubber, and subtle Laurel Wreath heel embossing.',
      details: [
        'Made in Northamptonshire, England by Sanders & Sanders',
        'Premium water-resistant black suede upper',
        'Thick vulcanized natural crepe mudguard sole ("Playboy Chukka" profile)',
        'Full glove-leather lining with gold foil insole stamp'
      ]
    },
    {
      id: 'vf-fw-06',
      title: 'Sebago Campsides Ranger Waxy - Brown',
      brand: 'Sebago',
      category: 'Footwear',
      subcategory: 'Loafers',
      price: 380.00,
      compareAtPrice: null,
      featuredHome: true,
      isNew: false,
      isSale: false,
      variantsCountLabel: '+5 SIZES AVAILABLE',
      sizes: ['US 8', 'US 9', 'US 9.5', 'US 10.5', 'US 11.5'],
      images: [
        'https://cdn.shopify.com/s/files/1/0477/1305/8978/files/waxy_ranger.jpg?v=1785041772',
        'https://cdn.shopify.com/s/files/1/0477/1305/8978/files/Nydock65c119b60d8c1265c119b60d917.2432396465c119b60d917_1800x1800_e884b405-153d-4b72-8cb4-36fff6346e29.jpg?v=1764464062',
        'https://cdn.shopify.com/s/files/1/0477/1305/8978/files/Nydock65c119b6186cd065c119b618715.3132691065c119b618715_1800x1800_36df4e83-d582-436a-9756-48a1ec0b51f6.jpg?v=1764464062'
      ],
      description: 'Born from New England outdoor heritage, the Sebago Campsides Ranger Moccasin is hand-sewn from hot-stuffed oiled and waxed leather that shrugs off moisture. Mounted on a honey gum commando lug sole for all-season grip and effortless styling.',
      details: [
        'Genuine hand-sewn tubular moccasin construction',
        'Oiled pull-up waxy leather upper in rich Cognac Brown',
        '360-degree rawhide lace system with antique brass eyelets',
        'Slip-resistant honey rubber lugged Ranger outsole'
      ]
    },
    {
      id: 'vf-fw-07',
      title: 'Fred Perry x Sanders Chukka Boots - Olive',
      brand: 'Fred Perry',
      secondaryBrand: 'Sanders',
      category: 'Footwear',
      subcategory: 'Boots',
      price: 660.00,
      compareAtPrice: null,
      featuredHome: true,
      isNew: false,
      isSale: false,
      variantsCountLabel: '+4 SIZES AVAILABLE',
      sizes: ['UK 8', 'UK 9', 'UK 10', 'UK 11'],
      images: [
        'https://cdn.shopify.com/s/files/1/0477/1305/8978/files/SB1331_225_V2_Q425_FLAT1_49cd556b-a9df-43f6-aaac-8683d9308eaf.jpg?v=1785041251',
        'https://cdn.shopify.com/s/files/1/0477/1305/8978/files/SB1331_102_V2_Q425_FLAT3.jpg?v=1771563209'
      ],
      description: 'An archival subcultural icon handcrafted in England by Sanders & Sanders for Fred Perry. Finished in deep British olive suede with the unmistakable thick crepe mudguard sole worn by mid-century cinema legends and modernist icons.',
      details: [
        'Handcrafted in Rushden, Northamptonshire, England',
        'Rich olive-moss English suede with tonal waxed cotton laces',
        'Genuine plantation crepe mudguard sole for cushioned stride',
        'Embossed Laurel Wreath insignia at heel counter'
      ]
    },
    {
      id: 'vf-fw-08',
      title: 'Sebago Aksook Suede Boat Shoe - Sand',
      brand: 'Sebago',
      category: 'Footwear',
      subcategory: 'Loafers',
      price: 295.00,
      compareAtPrice: 440.00,
      featuredHome: true,
      isNew: false,
      isSale: true,
      variantsCountLabel: '+6 SIZES AVAILABLE',
      sizes: ['US 8', 'US 8.5', 'US 9', 'US 10', 'US 11', 'US 12'],
      images: [
        'https://cdn.shopify.com/s/files/1/0477/1305/8978/files/BEEF_N_BROKAS.jpg?v=1785042049',
        'https://cdn.shopify.com/s/files/1/0477/1305/8978/files/2880865_23874713_21578002.jpg?v=1764463546',
        'https://cdn.shopify.com/s/files/1/0477/1305/8978/files/2880865_23874713_21578003.jpg?v=1764463546'
      ],
      description: 'Named after the Algonquin word for "fox", the Sebago Aksook elevates the classic 3-eyelet deck shoe with a plush two-tone suede apron, hand-stitched moccasin toe, and rugged outdoor-ready lugged sole.',
      details: [
        'Two-tone butter-soft suede upper with hand-sewn vamp',
        '360-degree square rawhide leather lacing',
        'Leather-lined footbed with arch support',
        'Non-marking high-traction rubber outsole'
      ]
    },

    // =========================================================================
    // B. APPAREL, KNITWEAR & DENIM (12 Curated Storefront Catalog Products)
    // =========================================================================
    {
      id: 'vf-cl-09',
      title: 'NN.07 Kevin Ribbed Sweater 6600 - Khaki Beige',
      brand: 'NN.07',
      category: 'Clothing',
      subcategory: 'Knitwear',
      price: 200.00,
      compareAtPrice: null,
      featuredHome: false,
      isNew: true,
      isSale: false,
      variantsCountLabel: '+4 SIZES AVAILABLE',
      sizes: ['S', 'M', 'L', 'XL'],
      images: [
        'https://cdn.shopify.com/s/files/1/0477/1305/8978/files/2729_d621e33d6a-2366600726_119_1-original.jpg?v=1794440617',
        'https://cdn.shopify.com/s/files/1/0477/1305/8978/files/2366600726-119_2.jpg?v=1794440849',
        'https://cdn.shopify.com/s/files/1/0477/1305/8978/files/2366600726-119_1.jpg?v=1794440849'
      ],
      description: 'Knitted from a breathable organic cotton blend in an architectural half-cardigan fisherman rib. The Kevin 6600 sweater showcases Copenhagen label NN.07’s mastery of texture, offering a relaxed drop-shoulder drape in warm Khaki Beige.',
      details: [
        'Mid-weight organic cotton ribbed structure',
        'Relaxed Scandinavian silhouette with raglan saddle shoulders',
        'Tubular ribbed crewneck, cuffs, and hem',
        'Designed in Copenhagen, Denmark'
      ]
    },
    {
      id: 'vf-cl-10',
      title: 'NN.07 Lars Knitted Polo Cardigan 60019 - Ivory Multi',
      brand: 'NN.07',
      category: 'Clothing',
      subcategory: 'Knitwear',
      price: 300.00,
      compareAtPrice: null,
      featuredHome: false,
      isNew: true,
      isSale: false,
      variantsCountLabel: '+4 SIZES AVAILABLE',
      sizes: ['S', 'M', 'L', 'XL'],
      images: [
        'https://cdn.shopify.com/s/files/1/0477/1305/8978/files/4202_7c62d0a8ab-2620000866-016_1-original.jpg?v=1793756169',
        'https://cdn.shopify.com/s/files/1/0477/1305/8978/files/4202_ee284da691-2620000866-16_1-original.jpg?v=1793756157',
        'https://cdn.shopify.com/s/files/1/0477/1305/8978/files/4202_d8ddda5ea2-2620000866-16_3-original.jpg?v=1793756164'
      ],
      description: 'A tactile open-stitch polo cardigan crafted from space-dyed Italian cotton bouclé yarn. Finished with mother-of-pearl buttons and a sharp spread collar that transitions effortlessly from layered shirting to standalone evening knitwear.',
      details: [
        'Italian space-dyed cotton bouclé knit in Ivory Multi',
        'Full button-through front with genuine mother-of-pearl buttons',
        'Regular boxy cut with fine-ribbed trim',
        'Dry hand-feel ideal for transitional climates'
      ]
    },
    {
      id: 'vf-cl-11',
      title: 'NN.07 Kay Relaxed Linen Trouser 1454 - Black',
      brand: 'NN.07',
      category: 'Clothing',
      subcategory: 'Chinos & Trousers',
      price: 280.00,
      compareAtPrice: null,
      featuredHome: false,
      isNew: true,
      isSale: false,
      variantsCountLabel: '+4 SIZES AVAILABLE',
      sizes: ['30', '32', '34', '36'],
      images: [
        'https://cdn.shopify.com/s/files/1/0477/1305/8978/files/3637_a9f1de8a38-2541154165-999_1-copy-original.jpg?v=1793760135',
        'https://cdn.shopify.com/s/files/1/0477/1305/8978/files/3637_2e0ee55be2-2541154165-999_2-original.jpg?v=1793760116',
        'https://cdn.shopify.com/s/files/1/0477/1305/8978/files/3637_590c6df049-2541154165-999_4-original.jpg?v=1793760123'
      ],
      description: 'Tailored with a relaxed, wide-straight leg and subtle front pleats, the Kay 1454 trouser is woven from 100% European Masters of Linen® certified fabric. Combines formal sartorial drape with a concealed internal drawstring waistband.',
      details: [
        '100% European Masters of Linen® certified weave',
        'Relaxed wide-leg profile with single front pleat',
        'Concealed internal drawstring plus belt loops and zip fly',
        'Horn-effect buttons and tailored jetted back pockets'
      ]
    },
    {
      id: 'vf-cl-12',
      title: 'Larriet Archer Harrington Jacket - Clayburn',
      brand: 'Larriet',
      category: 'Clothing',
      subcategory: 'Jackets',
      price: 385.00,
      compareAtPrice: null,
      featuredHome: false,
      isNew: true,
      isSale: false,
      variantsCountLabel: '+4 SIZES AVAILABLE',
      sizes: ['S', 'M', 'L', 'XL'],
      images: [
        'https://cdn.shopify.com/s/files/1/0477/1305/8978/files/Brown-harrington.jpg?v=1793932402',
        'https://cdn.shopify.com/s/files/1/0477/1305/8978/files/M3AR-U67-72_D1.jpg?v=1793841796',
        'https://cdn.shopify.com/s/files/1/0477/1305/8978/files/M3AR-U67-72_D2.jpg?v=1793841797'
      ],
      description: 'Designed in Melbourne, the Larriet Archer Harrington updates classic mid-century outerwear in a rich Clayburn cotton-twill shell. Cut with a boxy cropped proportion, two-way YKK Excella metal zipper, and custom check cotton lining.',
      details: [
        'Heavyweight water-repellent organic cotton cavalry twill',
        'Custom yarn-dyed Melbourne check body lining',
        'Two-button storm collar and angled welt hand pockets',
        'Elasticated side-hem adjusters for a clean waist break'
      ]
    },
    {
      id: 'vf-cl-13',
      title: "Levi's 501 Original Jeans - Found In Cave Selvedge",
      brand: "Levi's",
      category: 'Clothing',
      subcategory: 'Denim',
      price: 220.00,
      compareAtPrice: null,
      featuredHome: false,
      isNew: false,
      isSale: false,
      variantsCountLabel: '+8 SIZES AVAILABLE',
      sizes: ['29', '30', '31', '32', '33', '34', '36', '38'],
      images: [
        'https://cdn.shopify.com/s/files/1/0477/1305/8978/files/cave-found-in.jpg?v=1794197816',
        'https://cdn.shopify.com/s/files/1/0477/1305/8978/files/levis-mens-501-original-selvedge-jeans-005013908-1-GLO-CM-DA_1600x1600_crop_center.progressive_c68bc68b-cc01-43ae-8a84-653b9f9656a2.jpg?v=1793927309',
        'https://cdn.shopify.com/s/files/1/0477/1305/8978/files/levis-mens-501-original-selvedge-jeans-005013908-2-GLO-CM-BV_1600x1600_crop_center.progressive_8d8e1efb-3928-4680-9030-b234d882d405.jpg?v=1793927317'
      ],
      description: 'The blueprint of modern denim since 1873. This limited shuttle-loom selvedge edition of the 501® Original features an authentic mineral-washed patina inspired by archival miner denim discovered in Nevada caverns, complete with red-line selvedge ID.',
      details: [
        '14.2oz 100% cotton shuttle-loom selvedge denim',
        'Signature button fly with copper rivets and Red Tab™',
        'Classic straight leg that sits at the waist',
        'Turn up the cuff to reveal the woven red-line selvedge edge'
      ]
    },
    {
      id: 'vf-cl-14',
      title: 'Fred Perry Twin Tipped Fred Perry Shirt - Forest Night / Ecru',
      brand: 'Fred Perry',
      category: 'Clothing',
      subcategory: 'Shirts',
      price: 160.00,
      compareAtPrice: null,
      featuredHome: false,
      isNew: false,
      isSale: false,
      variantsCountLabel: '+5 SIZES AVAILABLE',
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      images: [
        'https://cdn.shopify.com/s/files/1/0477/1305/8978/files/twin_tip_forrest_green.jpg?v=1785641450',
        'https://cdn.shopify.com/s/files/1/0477/1305/8978/files/M3600_T50_V2_BASELINE_ED2.jpg?v=1770767466',
        'https://cdn.shopify.com/s/files/1/0477/1305/8978/files/M3600_T50_V2_BASELINE_MOD1_FRONT.jpg?v=1770767466'
      ],
      description: 'The iconic M3600 Twin Tipped Fred Perry Shirt in deep Forest Night green with contrast 5-4-4 tipping at the collar and cuffs. Crafted from traditional breathable cotton piqué with a contemporary streamlined fit.',
      details: [
        'Classic breathable 100% cotton honeycomb piqué',
        'Signature 5-4-4 ratio twin tipping on collar and cuffs',
        'Embroidered Laurel Wreath crest on left chest',
        'Two-button set-in placket with recycled Fred Perry buttons'
      ]
    },
    {
      id: 'vf-cl-15',
      title: 'Larriet Cliff Short Sleeve Shirt - Flinders Blue Check',
      brand: 'Larriet',
      category: 'Clothing',
      subcategory: 'Shirts',
      price: 165.00,
      compareAtPrice: null,
      featuredHome: false,
      isNew: true,
      isSale: false,
      variantsCountLabel: '+4 SIZES AVAILABLE',
      sizes: ['S', 'M', 'L', 'XL'],
      images: [
        'https://cdn.shopify.com/s/files/1/0477/1305/8978/files/short-sleeve-check.jpg?v=1794198014',
        'https://cdn.shopify.com/s/files/1/0477/1305/8978/files/M7CS-U72-45_D1.jpg?v=1793839778',
        'https://cdn.shopify.com/s/files/1/0477/1305/8978/files/M7CS-U72-45_B.jpg?v=1793839778'
      ],
      description: 'Woven from lightweight yarn-dyed organic cotton in a custom Flinders Blue plaid inspired by Victorian coastal geometry. Features a relaxed camp-meets-button-down collar, mitred chest pocket, and back box pleat.',
      details: [
        '100% yarn-dyed brushed organic cotton check',
        'Relaxed boxy fit with straight split hem',
        'Pattern-matched chest patch pocket',
        'Trochus shell buttons throughout'
      ]
    },
    {
      id: 'vf-cl-16',
      title: 'NN.07 Bari Textured Stitch T-Shirt 6686 - Ivory Multi',
      brand: 'NN.07',
      category: 'Clothing',
      subcategory: 'T-Shirts',
      price: 145.00,
      compareAtPrice: 180.00,
      featuredHome: false,
      isNew: false,
      isSale: true,
      variantsCountLabel: '+4 SIZES AVAILABLE',
      sizes: ['S', 'M', 'L', 'XL'],
      images: [
        'https://cdn.shopify.com/s/files/1/0477/1305/8978/files/nn07-bari-textured-stitch-t-shirt-6686-71d-ivory-multi-1.jpg?v=1793337328',
        'https://cdn.shopify.com/s/files/1/0477/1305/8978/files/3729_e19a5422b4-2546686719-71d_2-original.jpg?v=1793345837',
        'https://cdn.shopify.com/s/files/1/0477/1305/8978/files/3729_fb0f2ac452-2546686719-71d_1-original.jpg?v=1793345845'
      ],
      description: 'Elevating the everyday tee into fine knitwear, the NN.07 Bari 6686 is knitted in a variegated multi-tone cotton stitch that offers depth, breathability, and refined structure under a jacket or worn solo.',
      details: [
        '100% combed cotton multi-yarn textured knit',
        'Heavy ribbed crew collar and cuffs',
        'Regular tailored fit',
        'Archive seasonal release on special markdown'
      ]
    },

    // =========================================================================
    // C. ACCESSORIES & RARE PUBLICATIONS
    // =========================================================================
    {
      id: 'vf-ac-17',
      title: 'Moscot Lemtosh Eyeglasses - Tortoise / G-15 Glass',
      brand: 'Moscot',
      category: 'Accessories',
      subcategory: 'Sunglasses',
      price: 490.00,
      compareAtPrice: null,
      featuredHome: false,
      isNew: true,
      isSale: false,
      variantsCountLabel: '+3 SIZES AVAILABLE',
      sizes: ['44mm (Narrow)', '46mm (Average)', '49mm (Wide)'],
      images: [
        'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=1200&q=85',
        'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=1200&q=85'
      ],
      description: 'Handcrafted from Italian tortoiseshell acetate across five generations of Lower East Side New York optical heritage. The iconic Moscot Lemtosh features diamond-shaped rivets, a keyhole bridge, and authentic G-15 mineral glass sun lenses.',
      details: [
        'Handcrafted from premium Italian tortoiseshell acetate',
        'Signature raised diamond rivets on front and temples',
        '5-barrel hinge with Moscot temple engravings',
        'Includes vintage leather case, chamois cloth & tote box'
      ]
    },
    {
      id: 'vf-ac-18',
      title: "Anderson's Woven Stretch Leather Belt - Dark Tan",
      brand: "Anderson's",
      category: 'Accessories',
      subcategory: 'Belts',
      price: 279.00,
      compareAtPrice: null,
      featuredHome: false,
      isNew: false,
      isSale: false,
      variantsCountLabel: '+4 SIZES AVAILABLE',
      sizes: ['85cm', '90cm', '95cm', '100cm'],
      images: [
        'https://cdn.shopify.com/s/files/1/0477/1305/8978/files/brown_leather_woven.jpg?v=1785721765',
        'https://cdn.shopify.com/s/files/1/0477/1305/8978/files/A1097PI178C1_1.jpg?v=1766458346',
        'https://cdn.shopify.com/s/files/1/0477/1305/8978/files/A1097PI178C1_2.jpg?v=1766458346'
      ],
      description: 'Hand-braided in Parma, Italy across over 100 individual artisan steps. Anderson’s signature woven calfskin belt allows the solid brass pin buckle to fasten anywhere along the braid for a custom, micro-adjustable fit.',
      details: [
        '100% hand-woven full-grain Italian calfskin leather',
        'Made in Parma, Italy since 1966',
        '3.5cm width with polished solid brass D-buckle',
        'No fixed holes — fastens seamlessly at any point in the weave'
      ]
    },
    {
      id: 'vf-pb-19',
      title: 'Science Fiction Cinema Posters 1960s–1980s by Yoshikazu Inoue',
      brand: 'Two Virgins',
      category: 'Publications',
      subcategory: 'Japanese Magazines',
      price: 100.00,
      compareAtPrice: null,
      featuredHome: false,
      isNew: true,
      isSale: false,
      variantsCountLabel: 'HARDCOVER EDITION',
      sizes: ['First Print Edition'],
      images: [
        'https://cdn.shopify.com/s/files/1/0477/1305/8978/files/SF-Cine-Posters.jpg?v=1795132571',
        'https://cdn.shopify.com/s/files/1/0477/1305/8978/files/vintage-t.jpg?v=1795132672'
      ],
      description: 'Published in Tokyo by Two Virgins, this rare archival monograph curates over 300 Japanese Chirashi and B2 theatrical posters from the golden era of speculative science-fiction cinema (1960–1989), examining typography, airbrush illustration, and avant-garde layout design.',
      details: [
        'Published by Two Virgins Publishing, Tokyo, Japan',
        '256 full-color heavy matte art pages with gatefold spreads',
        'Bilingual Japanese & English curatorial essays by Yoshikazu Inoue',
        'Imported directly from Tokyo in limited boutique quantities'
      ]
    },
    {
      id: 'vf-pb-20',
      title: 'Vintage Archive T-Shirt Catalog by Chillweeb (Tokyo Edition)',
      brand: 'Two Virgins',
      category: 'Publications',
      subcategory: 'Books',
      price: 100.00,
      compareAtPrice: null,
      featuredHome: false,
      isNew: true,
      isSale: false,
      variantsCountLabel: 'FIRST EDITION',
      sizes: ['First Print Edition'],
      images: [
        'https://cdn.shopify.com/s/files/1/0477/1305/8978/files/vintage-t.jpg?v=1795132672',
        'https://cdn.shopify.com/s/files/1/0477/1305/8978/files/SF-Cine-Posters.jpg?v=1795132571'
      ],
      description: 'An exhaustive collector’s reference book compiled by Tokyo archive curator Chillweeb. Documents rare 1980s and 1990s silkscreened animation, cyber-culture, and promotional garments, complete with tag authentication guides and single-stitch Macro photography.',
      details: [
        'Published by Two Virgins, Tokyo — First Edition Softcover with Dust Jacket',
        'Over 450 high-resolution archival garment & neck-tag plates',
        'Detailed printing technique analysis (plastisol, discharge, four-color process)',
        'Essential coffee-table reference for textile collectors and designers'
      ]
    }
  ],

  brandSpotlights: [
    {
      id: 'spotlight-nn07',
      brand: 'NN.07',
      image: 'https://atticusfinchclothing.com.au/cdn/shop/collections/nn07-collection-tall-03.jpg?v=1779800264&width=1200',
      description: 'Founded in Copenhagen in 2007, NN.07 creates contemporary menswear that blends Scandinavian minimalism with refined everyday functionality. The brand is known for premium fabrics, relaxed tailoring, and understated design that moves effortlessly between casual and elevated dressing. Focused on longevity rather than trends, NN.07 delivers versatile wardrobe essentials designed with craftsmanship, comfort and modern sophistication at their core.',
      ctaText: 'Shop now',
      filterBrand: 'NN.07'
    },
    {
      id: 'spotlight-fracap',
      brand: 'Fracap',
      image: 'https://atticusfinchclothing.com.au/cdn/shop/collections/NN07FRACAP_Atticus_Finch_Clothing.jpg?v=1790300120&width=1200',
      description: 'Fracap has been making Italian footwear since 1908, when the family-run factory in Monteroni, Puglia, started out producing boots for local farmers and the military. That same craftsmanship — waxed leathers, Vibram soles, hand-built construction — now goes into every pair, from the alpine-inspired M120 to the rugged M127 Commando Sole Scarponcino. Still made in the original factory, Fracap boots are built the old-school way: to last.',
      ctaText: 'Shop now',
      filterBrand: 'Fracap'
    },
    {
      id: 'spotlight-fred-perry',
      brand: 'Fred Perry',
      image: 'https://atticusfinchclothing.com.au/cdn/shop/collections/Q3-Paralax-desktop-FP-Shirt-01.jpg?v=1604634094&width=1200',
      description: 'Fred Perry stands as one of Britain’s most iconic fashion labels, rooted in sport and adopted by generations of music and youth subcultures. Established by the legendary tennis player, the brand’s signature laurel wreath has become synonymous with sharp styling, individuality, and cultural relevance. Combining clean silhouettes with heritage sportswear influences, Fred Perry continues to bridge tradition and contemporary street culture worldwide.',
      ctaText: 'Shop now',
      filterBrand: 'Fred Perry'
    }
  ],

  lookbookFeed: [
    {
      id: 'ig-01',
      image: 'https://cdn.shopify.com/s/files/1/0477/1305/8978/files/4505_7c0fc5dd8a-xxxxx_xxx_-1-_2-original.jpg?v=1790057303',
      caption: 'Hand-welted in Puglia: The NN.07 × Fracap M127 Scarponcino capsule has arrived on Gertrude Street.',
      tagProductId: 'vf-fw-04',
      tagLabel: 'NN.07 × Fracap M127'
    },
    {
      id: 'ig-02',
      image: 'https://cdn.shopify.com/s/files/1/0477/1305/8978/files/2729_d621e33d6a-2366600726_119_1-original.jpg?v=1794440617',
      caption: 'Tactile Copenhagen knitwear. The NN.07 Kevin 6600 half-cardigan rib in Khaki Beige.',
      tagProductId: 'vf-cl-09',
      tagLabel: 'NN.07 Kevin Ribbed Sweater'
    },
    {
      id: 'ig-03',
      image: 'https://cdn.shopify.com/s/files/1/0477/1305/8978/files/4397_9f5a7fea44-xxxx_xxx-1-_3-original.avif?v=1794100447',
      caption: 'Charles F. Stead suede meets natural plantation crepe. NN.07 + Clarks Originals Wallabee.',
      tagProductId: 'vf-fw-01',
      tagLabel: 'NN.07 + Clarks Wallabee'
    },
    {
      id: 'ig-04',
      image: 'https://cdn.shopify.com/s/files/1/0477/1305/8978/files/Brown-harrington.jpg?v=1793932402',
      caption: 'Melbourne design, mid-century poise. Larriet Archer Harrington in Clayburn cavalry twill.',
      tagProductId: 'vf-cl-12',
      tagLabel: 'Larriet Archer Harrington'
    },
    {
      id: 'ig-05',
      image: 'https://cdn.shopify.com/s/files/1/0477/1305/8978/files/SF-Cine-Posters.jpg?v=1795132571',
      caption: 'Fresh airfreight from Tokyo: Rare Two Virgins cinema & vintage textile monographs on the reading table.',
      tagProductId: 'vf-pb-19',
      tagLabel: 'Sci-Fi Cinema Posters Monograph'
    },
    {
      id: 'ig-06',
      image: 'https://cdn.shopify.com/s/files/1/0477/1305/8978/files/SB1331_102_V2_Q425_FLAT1_69437f49-395c-44e3-be56-5810f0540817.jpg?v=1785041292',
      caption: 'Northamptonshire bench-made icons. Fred Perry × Sanders mudguard crepe Chukka boots.',
      tagProductId: 'vf-fw-05',
      tagLabel: 'Fred Perry × Sanders Chukka'
    }
  ]
};
