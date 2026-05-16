import { Category, MenuItem, Restaurant } from '../types';

export const mockRestaurant: Restaurant = {
  id: 'rest_001',
  name: 'Truffe & Co.',
  slug: 'truffle-co',
  logo: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
  coverImage: 'https://images.unsplash.com/photo-1544148103-0773bf10d330?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
  address: '123 Premium Avenue, Southpark',
  phone: '+1 234 567 8900',
  currency: 'INR',
  currencySymbol: '₹',
  theme: {
    primaryColor: '#8B1E2D',
    secondaryColor: '#F8F5EE'
  },
  taxRate: 5,
};

export const mockCategories: Category[] = [
  { id: 'cat_recommend', name: 'Recommended', order: 1 },
  { id: 'cat_starters', name: 'Starters', order: 2 },
  { id: 'cat_mains', name: 'Main Course', order: 3 },
  { id: 'cat_pizzas', name: 'Woodfired Pizzas', order: 4 },
  { id: 'cat_desserts', name: 'Desserts', order: 5 },
  { id: 'cat_beverages', name: 'Beverages', order: 6 },
];

export const mockMenu: MenuItem[] = [
  {
    id: 'item_1',
    name: 'Truffle Mushroom Risotto',
    description: 'Creamy arborio rice with wild mushrooms, parmesan crisp, and white truffle oil drizzle.',
    price: 645,
    originalPrice: 750,
    image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    dietType: 'veg',
    categoryId: 'cat_mains',
    isBestseller: true,
    isAvailable: true,
    isRecommended: true,
    tags: ["Chef's Special"],
  },
  {
    id: 'item_2',
    name: 'Pan Seared Salmon',
    description: 'Fresh Norwegian salmon with asparagus, garlic mash, and lemon butter sauce.',
    price: 895,
    image: 'https://images.unsplash.com/photo-1485921325833-c519f76c4927?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    dietType: 'non-veg',
    categoryId: 'cat_mains',
    isBestseller: false,
    isAvailable: true,
    isRecommended: true,
  },
  {
    id: 'item_3',
    name: 'Burrata Avocado Toast',
    description: 'Sourdough toast with smashed avocado, heirloom tomatoes, balsamic glaze, and fresh burrata.',
    price: 495,
    image: 'https://images.unsplash.com/photo-1603048297172-c92544798d5e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    dietType: 'veg',
    categoryId: 'cat_starters',
    isBestseller: true,
    isAvailable: true,
    isRecommended: false,
  },
  {
    id: 'item_4',
    name: 'Spicy Pepperoni Pizza',
    description: 'Authentic woodfired naples pizza with spicy pepperoni, san marzano tomato sauce, and fresh mozzarella.',
    price: 795,
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    dietType: 'non-veg',
    categoryId: 'cat_pizzas',
    isBestseller: true,
    isAvailable: true,
    isRecommended: true,
    variants: [
      {
        id: 'var_size',
        name: 'Size',
        required: true,
        options: [
          { id: 'opt_reg', name: 'Regular 10"', priceAdjustment: 0 },
          { id: 'opt_lrg', name: 'Large 14"', priceAdjustment: 200 },
        ]
      }
    ],
    addons: [
      {
        id: 'add_toppings',
        name: 'Extra Toppings',
        minSelections: 0,
        maxSelections: 3,
        options: [
          { id: 'opt_olives', name: 'Black Olives', price: 50 },
          { id: 'opt_jalapenos', name: 'Jalapenos', price: 40 },
          { id: 'opt_cheese', name: 'Extra Cheese', price: 80 }
        ]
      }
    ]
  },
  {
    id: 'item_5',
    name: 'Classic Tiramisu',
    description: 'Espresso soaked ladyfingers layered with mascarpone cream and dusted with premium cocoa.',
    price: 425,
    image: 'https://images.unsplash.com/photo-1571115177098-24ec42ed204d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    dietType: 'veg',
    categoryId: 'cat_desserts',
    isBestseller: false,
    isAvailable: true,
    isRecommended: false,
  },
  {
    id: 'item_6',
    name: 'Artisan Iced Latte',
    description: 'Double shot of our house blend espresso over ice with creamy oat milk.',
    price: 295,
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    dietType: 'veg',
    categoryId: 'cat_beverages',
    isBestseller: true,
    isAvailable: true,
    isRecommended: false,
  }
];
