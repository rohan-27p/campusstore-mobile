export type Category = {
  id: string;
  name: string;
  image: string;
};

export const CATEGORIES: Category[] = [
  {
    id: 'stationery',
    name: 'Stationery & Notes',
    image:
      'https://images.unsplash.com/photo-1651936716527-c92d541cf630?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'snacks',
    name: 'Late-Night Snacks',
    image:
      'https://images.unsplash.com/photo-1772985195909-a5e3018e4bc3?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'study-gear',
    name: 'Study Gear',
    image:
      'https://images.unsplash.com/photo-1522951657911-1d13d070d883?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'room-bottles',
    name: 'Bottles & Room',
    image:
      'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=600&q=80',
  },
];
