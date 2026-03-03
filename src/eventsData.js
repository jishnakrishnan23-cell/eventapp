export const events = [
  {
    id: "wedding",
    title: "Wedding",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552",
    description: "Complete wedding planning including decoration, catering, photography and venue management.",
    gallery: [
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622",
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed",
      "https://images.unsplash.com/photo-1465495910483-0d6749738f16",
      "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8"
    ],
    essentials: [
      { id: "w1", name: "Catering", multiSelect: true, options: ["Veg Buffet", "Non-Veg Buffet", "Live Pasta Counter", "Dessert Bar", "Mocktail Stall"], price: 150000 },
      { id: "w2", name: "Decoration", multiSelect: false, options: ["Floral Theme", "Royal Palace Theme", "Minimalist Modern", "Bohemian Style"], price: 100000 },
      { id: "w3", name: "Photography", multiSelect: true, options: ["Candid Photos", "Cinematic Film", "Drone Coverage", "Pre-wedding Shoot"], price: 80000 },
      { id: "w4", name: "Venue", multiSelect: false, options: ["Grand Ballroom", "Open Lawn", "Beachfront", "Poolside"], price: 200000 },
      { id: "w5", name: "Music & Sound", multiSelect: true, options: ["Live Band", "Professional DJ", "Traditional Instruments", "Sound System"], price: 40000 },
      { id: "w6", name: "Additional Services", multiSelect: true, options: ["Makeup Artist", "Luxury Cars", "Security Services", "Guest Management"], price: 30000 }
    ],
    price: 50000
  },
  {
    id: "birthday",
    title: "Birthday Party",
    image: "https://images.unsplash.com/photo-1464349153735-7db50ed83c84",
    description: "Creative birthday celebrations with themes, cake, DJ, games and full entertainment setup.",
    gallery: [
      "https://images.unsplash.com/photo-1530103862676-fa8c91abe97b",
      "https://images.unsplash.com/photo-1513151233558-d860c5398176",
      "https://images.unsplash.com/photo-1533294484187-4326a0a7ec3a",
      "https://images.unsplash.com/photo-1473177104440-ffe2f376098c"
    ],
    essentials: [
      { id: "b1", name: "Food & Drinks", multiSelect: true, options: ["Kids Special Menu", "Burger & Pizza Stall", "Ice Cream Cart", "Popcorn Machine"], price: 20000 },
      { id: "b2", name: "Decoration", multiSelect: false, options: ["Balloon Paradise", "Superhero Theme", "Princess Theme", "Space Theme"], price: 10000 },
      { id: "b3", name: "Cake", multiSelect: false, options: ["3D Fondant Cake", "Photo Cake", "Chocolate Overload", "Fruit Cake"], price: 5000 },
      { id: "b4", name: "Entertainment", multiSelect: true, options: ["Magic Show", "Puppet Show", "Face Painting", "Tattoo Artist", "Clown"], price: 12000 },
      { id: "b5", name: "Activity Area", multiSelect: true, options: ["Bouncy Castle", "Ball Pit", "Gaming Station", "DIY Craft Corner"], price: 15000 },
      { id: "b6", name: "Gifts", multiSelect: false, options: ["Customized Return Gifts", "Toy Hampers", "Stationery Kits"], price: 8000 }
    ],
    price: 5000
  },
  {
    id: "corporate",
    title: "Corporate Event",
    image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30",
    description: "Professional conferences, seminars and corporate meetings with complete arrangements.",
    gallery: [
      "https://images.unsplash.com/photo-1505373630572-2d1390bd1b72",
      "https://images.unsplash.com/photo-1511578314322-379afb476865",
      "https://images.unsplash.com/photo-1540575861501-7c91211c889d",
      "https://images.unsplash.com/photo-1528605248644-14dd04022da1"
    ],
    essentials: [
      { id: "c1", name: "Catering", multiSelect: false, options: ["Continental Lunch", "High Tea Buffet", "Executive Dinner"], price: 80000 },
      { id: "c2", name: "AV Setup", multiSelect: true, options: ["LED Wall", "Projection System", "Video Conferencing", "Recording"], price: 60000 },
      { id: "c3", name: "Stage & Seating", multiSelect: false, options: ["Theater Style", "Classroom Style", "U-Shape Setup"], price: 30000 },
      { id: "c4", name: "Branding", multiSelect: true, options: ["Backdrops", "Floor Stickers", "Exhibition Stalls", "Digital Signage"], price: 25000 },
      { id: "c5", name: "Speakers & Talent", multiSelect: true, options: ["Keynote Speaker", "Anchor/Host", "Live Band", "Motivational Speaker"], price: 40000 },
      { id: "c6", name: "Merchandise", multiSelect: true, options: ["Welcome Kits", "Custom T-shirts", "Tech Goodies", "Trophies"], price: 20000 }
    ],
    price: 25000
  },
  {
    id: "engagement",
    title: "Engagement",
    image: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3",
    description: "Elegant engagement ceremonies with stylish décor and catering services.",
    gallery: [
      "https://images.unsplash.com/photo-1522673607200-1648832cee98",
      "https://images.unsplash.com/photo-1544161515-4ab6ce6db874",
      "https://images.unsplash.com/photo-1510076857177-7470076d4098",
      "https://images.unsplash.com/photo-1520854221256-17451cc331bf"
    ],
    essentials: [
      { id: "e1", name: "Catering", multiSelect: true, options: ["Traditional Platter", "Global Fusion", "Snack Bar", "Signature Drinks"], price: 60000 },
      { id: "e2", name: "Decor Style", multiSelect: false, options: ["Floral Backdrop", "Crystal & Mirrors", "Vintage Garden", "Traditional Gold"], price: 40000 },
      { id: "e3", name: "Entertainment", multiSelect: true, options: ["Solo Singer", "Violinist", "Dance Troupe", "Interactive Games"], price: 25000 },
      { id: "e4", name: "Photo & Video", multiSelect: true, options: ["Candid Photography", "Teaser Video", "Social Media Live"], price: 35000 },
      { id: "e5", name: "Guest Comfort", multiSelect: true, options: ["Valet Parking", "Welcome Hostess", "Return Gifts"], price: 15000 },
      { id: "e6", name: "Special Effects", multiSelect: true, options: ["Cold Fire Entry", "Smoke Machine", "Bubble Blast"], price: 10000 }
    ],
    price: 15000
  },
  {
    id: "baby-shower",
    title: "Baby Shower",
    image: "https://images.unsplash.com/photo-1524678606370-a47ad25cb82a",
    description: "Beautiful baby shower celebrations with themed decorations and joyful arrangements.",
    gallery: [
      "https://images.unsplash.com/photo-1519751138087-5bf79df62d5b",
      "https://images.unsplash.com/photo-1555243896-c709700ad907",
      "https://images.unsplash.com/photo-1519748771451-a94c59ad3a75",
      "https://images.unsplash.com/photo-1519741624162-8e1f98d78534"
    ],
    essentials: [
      { id: "bs1", name: "Catering", multiSelect: false, options: ["Brunch Menu", "Afternoon Tea", "Dinner Buffet"], price: 25000 },
      { id: "bs2", name: "Themed Decor", multiSelect: false, options: ["Teddy Bear Theme", "Safari Theme", "Hot Air Balloon", "Floral Garden"], price: 15000 },
      { id: "bs3", name: "Games & Fun", multiSelect: true, options: ["Baby Trivia", "Nappy Changing Race", "Advice Cards", "Photo Booth"], price: 10000 },
      { id: "bs4", name: "Cakes & Sweets", multiSelect: true, options: ["Theme Cake", "Cupcake Wall", "Donut Tower", "Candy Bar"], price: 12000 },
      { id: "bs5", name: "Mom's Pampering", multiSelect: true, options: ["Foot Spa Station", "Flower Tiara", "Professional Makeup"], price: 8000 },
      { id: "bs6", name: "Keepsakes", multiSelect: false, options: ["Engraved Candles", "Plant Favors", "Baby Item Hampers"], price: 6000 }
    ],
    price: 10000
  },
  {
    id: "bridal-shower",
    title: "Bridal Shower",
    image: "https://images.unsplash.com/photo-1529636798458-92182e662485",
    description: "Fun and stylish bridal shower parties with customized décor and entertainment.",
    gallery: [
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed",
      "https://images.unsplash.com/photo-1520854221256-17451cc331bf",
      "https://images.unsplash.com/photo-1527529482837-4698179dc6ce",
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc"
    ],
    essentials: [
      { id: "br1", name: "Catering", multiSelect: true, options: ["Mimosa Bar", "Charcuterie Board", "Mini Desserts", "Gourmet Snacks"], price: 25000 },
      { id: "br2", name: "Glam Decor", multiSelect: false, options: ["Chic Rose Gold", "Vintage Tea Party", "Hollywood Glam", "Parisian Theme"], price: 20000 },
      { id: "br3", name: "Activities", multiSelect: true, options: ["Bridal Bingo", "DIY Bouquet Station", "Mixology Workshop"], price: 15000 },
      { id: "br4", name: "Music", multiSelect: false, options: ["Acoustic Duo", "Girl Power Playlist", "Live Pianist"], price: 10000 },
      { id: "br5", name: "Gifts", multiSelect: true, options: ["Luxury Robes", "Bride-to-be Box", "Personalized Frames"], price: 12000 },
      { id: "br6", name: "Beauty", multiSelect: true, options: ["Braid Bar", "Express Manicure", "Henna Artist"], price: 10000 }
    ],
    price: 10000
  }
];
