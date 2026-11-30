export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};

export const PRODUCTS: Product[] = [
  {
    id: 'st-1',
    categoryId: 'stationery',
    name: 'A4 Spiral Grid Notebook Set',
    price: 180,
    quantity: '2 x 180 pages',
    image:
      'https://images.unsplash.com/photo-1616627981431-ed306bb11ac0?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'st-2',
    categoryId: 'stationery',
    name: 'Fine-Tip Gel Pens Pack',
    price: 110,
    quantity: '5 x 0.5 mm pens',
    image:
      'https://images.unsplash.com/photo-1525278070609-779c7adb7b71?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'st-3',
    categoryId: 'stationery',
    name: 'Assorted Sticky Notes & Tabs',
    price: 95,
    quantity: '400 sheets',
    image:
      'https://images.unsplash.com/photo-1544830281-1d5169d6b2af?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'sn-1',
    categoryId: 'snacks',
    name: 'Dark Chocolate Almond Bites',
    price: 165,
    quantity: '150 g pack',
    image:
      'https://images.unsplash.com/photo-1772985195909-a5e3018e4bc3?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'sn-2',
    categoryId: 'snacks',
    name: 'Instant Filter Coffee Pack',
    price: 140,
    quantity: '10 sachets',
    image:
      'https://images.unsplash.com/photo-1620300538985-77a2168e90bd?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'sn-3',
    categoryId: 'snacks',
    name: 'Classic Hot Cocoa Mix',
    price: 150,
    quantity: '6 sachets',
    image:
      'https://images.unsplash.com/photo-1771623117490-58382d47f882?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'sg-1',
    categoryId: 'study-gear',
    name: 'Aluminum Folding Laptop Stand',
    price: 649,
    quantity: '1 unit • 6 angles',
    image:
      'https://images.unsplash.com/photo-1763568258255-3072dd4579a7?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'sg-2',
    categoryId: 'study-gear',
    name: 'Rechargeable LED Desk Lamp',
    price: 420,
    quantity: '1 lamp • 3 modes',
    image:
      'https://images.unsplash.com/photo-1779444480529-7df3c5645991?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'sg-3',
    categoryId: 'study-gear',
    name: 'Braided Fast Type-C Cable',
    price: 249,
    quantity: '1.5 m cable',
    image:
      'https://images.unsplash.com/photo-1777861845890-19fcc843e33a?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'rb-1',
    categoryId: 'room-bottles',
    name: 'Insulated Steel Campus Flask',
    price: 540,
    quantity: '750 ml',
    image:
      'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'rb-2',
    categoryId: 'room-bottles',
    name: 'Desk Organizer Storage Caddy',
    price: 299,
    quantity: '1 organizer',
    image:
      'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'rb-3',
    categoryId: 'room-bottles',
    name: 'Microfiber Quick-Dry Towel',
    price: 220,
    quantity: '40 x 80 cm',
    image:
      'https://images.unsplash.com/photo-1639298107851-058984903954?auto=format&fit=crop&w=600&q=80',
  },
];
