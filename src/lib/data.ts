export interface MenuItem {
  id: string;
  name: string;
  price: number;
  description: string;
  category: 'Soup' | 'Rice' | 'Yam' | 'Drinks';
  image: string;
  extras: { name: string; price: number }[];
}

export const MENU_ITEMS: MenuItem[] = [
  {
    id: '1',
    name: 'Signature Jollof',
    price: 4500,
    description: 'Smoky firewood Jollof served with moin-moin and plantain.',
    category: 'Rice', // Updated to 'Rice' from your snippet's 'Soup'
    image: '/jollof.jpg',
    extras: [{ name: 'Fried Chicken', price: 1500 }, { name: 'Beef', price: 1200 }, {name: 'Plantain', price: 500}]
  },
  {
    id: '2',
    name: 'Seafood Okra Supreme',
    price: 8500,
    description: 'Fresh coastal okra loaded with jumbo prawns, calamari, and Atlantic fish.',
    category: 'Soup',
    image: '/sea-soup.jpg',
    extras: [{ name: 'Extra Prawns', price: 2500 }, { name: 'Pounded Yam', price: 1000 }, { name: 'Oat Swallow', price: 1000 }]
  },
  {
    id: '3',
    name: 'Slow-Roasted Goat Meat Asun Rice',
    price: 5500,
    description: 'Spicy Basmati rice stir-fried with peppered goat meat and local herbs.',
    category: 'Rice',
    image: '/asun-rice.jpg',
    extras: [{ name: 'Grilled Turkey', price: 2200 }, { name: 'Spicy Dodo', price: 600 }]
  },
  {
    id: '4',
    name: 'Abia State Native Soup',
    price: 7000,
    description: 'Authentic Ofe Achara with Mbiopo, served with choice of swallow.',
    category: 'Soup',
    image: '/native-soup.jpg',
    extras: [{ name: 'Stockfish Ear', price: 1800 }, { name: 'Pounded Yam', price: 1000 }, { name: 'Garri', price: 500 }]
  },
  {
    id: '5',
    name: 'Garden City Fried Yam',
    price: 3500,
    description: 'Golden fried yam discs served with egg sauce or spicy peppered snails.',
    category: 'Yam',
    image: '/fried-yam.jpg',
    extras: [{ name: 'Peppered Snails', price: 3000 }, { name: 'Fried Eggs', price: 1200 }]
  },
  {
    id: '6',
    name: 'Chapman Gold Signature',
    price: 2500,
    description: 'Classic Nigerian mocktail with premium bitters, citrus, and cucumber.',
    category: 'Drinks',
    image: '/chapman.jpg',
    extras: [{ name: 'Extra Ice', price: 0 }, { name: 'Vodka Shot', price: 1500 }]
  }
];