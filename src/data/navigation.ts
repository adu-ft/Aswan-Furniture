import type { RoomCategory } from './catalog';

export type NavCategoryId =
  | 'Living'
  | 'Sofas'
  | 'Bedroom'
  | 'Mattress'
  | 'Dining'
  | 'Study Room'
  | 'Storage'
  | 'Outdoor';

export interface NavGroup {
  heading: string;
  items: string[];
}

export interface NavColumn {
  groups: NavGroup[];
}

export interface NavCategoryConfig {
  id: NavCategoryId;
  label: string;
  targetRoom: RoomCategory | 'All';
  defaultSubcategory?: string;
  columns: NavColumn[];
}

export const NAV_CATEGORIES: NavCategoryConfig[] = [
  {
    id: 'Living',
    label: 'Living',
    targetRoom: 'Living',
    columns: [
      {
        groups: [
          {
            heading: 'ALL SOFAS',
            items: [
              'Fabric Sofas',
              'L-Shape Sofas',
              'Wooden Sofas',
              '3-Seater Sofas',
              '2-Seater Sofas',
              '1-Seater Sofas',
              '3+1+1 Sofa Sets',
              'Chaise Loungers',
              'Leather Sofas',
              'Diwans',
            ],
          },
        ],
      },
      {
        groups: [
          {
            heading: 'SOFA CUM BEDS',
            items: [
              'All Sofa Cum Beds',
              'Wooden Sofa Cum Beds',
              'Fabric Sofa Cum Beds',
            ],
          },
        ],
      },
      {
        groups: [
          {
            heading: 'RECLINERS',
            items: [
              '1 Seater Recliners',
              '2 Seater Recliners',
              '3 Seater Recliners',
            ],
          },
        ],
      },
      {
        groups: [
          {
            heading: 'TV UNITS',
            items: ['Solid Wood TV Units'],
          },
          {
            heading: 'LIVING STORAGE',
            items: [
              'Bookshelves',
              'Chest of Drawers',
              'Cabinet & Sideboards',
              'Display Units',
              'Wall Shelves',
              'Home Temple',
              'Shoe Racks',
            ],
          },
        ],
      },
      {
        groups: [
          {
            heading: 'CHAIRS',
            items: [
              'Lounge Chairs',
              'Arm Chairs',
              'Wing Chairs',
              'Swing Chair',
              'Rocking Chairs',
            ],
          },
        ],
      },
      {
        groups: [
          {
            heading: 'SEATING',
            items: ['Stools', 'Bench', 'Loveseats', 'Ottomans & Pouffes'],
          },
        ],
      },
      {
        groups: [
          {
            heading: 'TABLES',
            items: [
              'Coffee Tables',
              'Coffee Table Sets',
              'Laptop Tables',
              'Nest of Tables',
              'Console Tables',
              'Side End Tables',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'Sofas',
    label: 'Sofas',
    targetRoom: 'Living',
    defaultSubcategory: 'Sofas',
    columns: [
      {
        groups: [
          {
            heading: 'SOFAS',
            items: [
              'Fabric Sofas',
              'Wooden Sofas',
              '3 Seater Sofas',
              '2 Seater Sofas',
              '1 Seater Sofas',
              '3+1+1 Sofa Sets',
              'L Shaped Sofas',
              'Leather Sofas',
              'Chaise Loungers',
              'Outdoor Sofas',
              'Diwans',
            ],
          },
        ],
      },
      {
        groups: [
          {
            heading: 'SOFA CUM BEDS',
            items: [
              'All Sofa Cum Beds',
              'Wooden Sofa Cum Beds',
              'Fabric Sofa Cum Beds',
            ],
          },
        ],
      },
      {
        groups: [
          {
            heading: 'RECLINERS',
            items: [
              '1 Seater Recliners',
              '2 Seater Recliners',
              '3 Seater Recliners',
            ],
          },
        ],
      },
      {
        groups: [
          {
            heading: 'SEATING',
            items: [
              'Lounge Chairs',
              'Accent Chairs',
              'Arm Chairs',
              'Wingback Chairs',
              'Loveseats',
              'Benches',
              'Ottomans',
              'Stools',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'Bedroom',
    label: 'Bedroom',
    targetRoom: 'Bedroom',
    columns: [
      {
        groups: [
          {
            heading: 'BEDS',
            items: [
              'King Size Beds',
              'Queen Size Beds',
              'Solid Wood Beds',
              'Single Beds',
              'Upholstered Beds',
              'Hydraulic Storage Beds',
              'Poster Beds',
              'Kids Beds',
            ],
          },
        ],
      },
      {
        groups: [
          {
            heading: 'STORAGE',
            items: ['Chest of Drawers', 'Wardrobes', 'Trunk Box'],
          },
        ],
      },
      {
        groups: [
          {
            heading: 'SOFA CUM BEDS',
            items: [
              'Wooden Sofa Cum Beds',
              'Fabric Sofa Cum Beds',
              'L Shaped Sofa Cum Beds',
            ],
          },
        ],
      },
      {
        groups: [
          {
            heading: 'WARDROBES',
            items: [
              '1 Door Wardrobes',
              '2 Door Wardrobes',
              '3 Door Wardrobes',
              'Sliding Door',
            ],
          },
        ],
      },
      {
        groups: [
          {
            heading: 'BEDROOM TABLES',
            items: ['Bedside Tables', 'Dressing Tables'],
          },
        ],
      },
    ],
  },
  {
    id: 'Mattress',
    label: 'Mattress',
    targetRoom: 'Bedroom',
    defaultSubcategory: 'Mattress',
    columns: [
      {
        groups: [
          {
            heading: 'MATTRESS',
            items: ['King Size Mattress', 'Queen Size Mattress'],
          },
        ],
      },
    ],
  },
  {
    id: 'Dining',
    label: 'Dining',
    targetRoom: 'Dining',
    columns: [
      {
        groups: [
          {
            heading: 'DINING SETS',
            items: [
              '6-Seater Dining Sets',
              '4-Seater Dining Sets',
              '2 Seater Dining Sets',
              '8 Seater Dining Sets',
            ],
          },
        ],
      },
      {
        groups: [
          {
            heading: 'SEATING',
            items: [
              'Wooden Dining Chairs',
              'Fabric Dining Chairs',
              'Dining Bench',
            ],
          },
        ],
      },
      {
        groups: [
          {
            heading: 'DINING TABLES',
            items: ['2 Seater Tables', '4 Seater Tables', '6 Seater Tables'],
          },
        ],
      },
      {
        groups: [
          {
            heading: 'KITCHEN STORAGE & ORGANISERS',
            items: [
              'Kitchen Cabinets',
              'Sideboards',
              'Chest of Drawers',
              'Kitchen Racks',
              'Kitchen Trolley',
              'Serving Trays',
            ],
          },
        ],
      },
      {
        groups: [
          {
            heading: 'BAR FURNITURE',
            items: ['Bar Cabinets', 'Bar Chairs', 'Bar Trolleys'],
          },
        ],
      },
    ],
  },
  {
    id: 'Study Room',
    label: 'Study Room',
    targetRoom: 'All',
    defaultSubcategory: 'Study Room',
    columns: [
      {
        groups: [
          {
            heading: 'TABLES',
            items: ['Study Tables', 'Office Tables', 'Laptop Tables'],
          },
        ],
      },
      {
        groups: [
          {
            heading: 'CHAIRS',
            items: ['Office Chairs', 'Study Chairs', 'Gaming Chairs'],
          },
        ],
      },
      {
        groups: [
          {
            heading: 'STORAGE',
            items: ['Wall Shelves', 'Bookshelves'],
          },
        ],
      },
    ],
  },
  {
    id: 'Storage',
    label: 'Storage',
    targetRoom: 'Storage',
    columns: [
      {
        groups: [
          {
            heading: 'TV UNITS',
            items: ['Solid Wood TV Units'],
          },
        ],
      },
      {
        groups: [
          {
            heading: 'LIVING STORAGE',
            items: [
              'Bookshelves',
              'Chest of Drawers',
              'Cabinet & Sideboards',
              'Display Units',
              'Wall Shelves',
              'Home Temples',
            ],
          },
        ],
      },
      {
        groups: [
          {
            heading: 'WARDROBES',
            items: [
              'Solid Wood Wardrobes',
              '1 Door Wardrobes',
              '2 Door Wardrobes',
              '3 Door Wardrobes',
            ],
          },
        ],
      },
      {
        groups: [
          {
            heading: 'BEDROOM STORAGE',
            items: [
              'Dressing Table',
              'Chest of Drawers',
              'Bedside Tables',
              'Trunk & Blanket Box',
            ],
          },
        ],
      },
      {
        groups: [
          {
            heading: 'KITCHEN STORAGE',
            items: [
              'Kitchen Cabinets',
              'Kitchen Trolley',
              'Crockery Unit',
              'Kitchen Racks',
              'Sideboards',
            ],
          },
        ],
      },
      {
        groups: [
          {
            heading: 'BAR FURNITURE',
            items: ['Bar Cabinets', 'Bar Trolleys'],
          },
        ],
      },
      {
        groups: [
          {
            heading: 'SHOE RACKS',
            items: ['Solid Wood Shoe Racks'],
          },
        ],
      },
    ],
  },
  {
    id: 'Outdoor',
    label: 'Outdoor',
    targetRoom: 'All',
    defaultSubcategory: 'Outdoor',
    columns: [
      {
        groups: [
          {
            heading: 'OUTDOOR',
            items: ['Swings', 'Balcony Chairs', 'Balcony Tables', 'Balcony Set'],
          },
        ],
      },
    ],
  },
];
