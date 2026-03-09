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
    category: 'Soup',
    image: '/jollof.jpg',
    extras: [{ name: 'Fried Chicken', price: 1500 }, { name: 'Beef', price: 1200 }, {name: 'Plantian', price: 500}]
  },
  // We will add more as we build
];