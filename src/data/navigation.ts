import type { RoomCategory } from './catalog';

export interface NavGroup {
  heading: string;
  items: string[];
}

export interface NavColumn {
  groups: NavGroup[];
}

export interface NavCategoryConfig {
  id: RoomCategory;
  label: string;
  columns: NavColumn[];
}

export const NAV_CATEGORIES: NavCategoryConfig[] = [
  {
    id: 'Living',
    label: 'Living',
    columns: [
      {
        groups: [
          {
            heading: 'SOFAS',
            items: [
              'Sofas',
              'Fabric Sofa',
              'Wooden Sofa',
              'Sofa Set',
              'Sofa Cum Bed',
            ],
          },
        ],
      },
      {
        groups: [
          {
            heading: 'CHAIRS',
            items: ['Lounge Chair', 'Arm Chair'],
          },
        ],
      },
      {
        groups: [
          {
            heading: 'RECLINERS',
            items: [
              'Recliner 1 Seater',
              'Recliner 2 Seater',
              'Recliner 3 Seater',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'Bedroom',
    label: 'Bedroom',
    columns: [
      {
        groups: [
          {
            heading: 'BEDS',
            items: [
              'King Size Beds',
              'Queen Size Beds',
              'Single Beds',
              'Poster Beds',
              'Sofa Cum Bed',
            ],
          },
        ],
      },
      {
        groups: [
          {
            heading: 'WARDROBES',
            items: [
              '1 Door Wardrobe',
              '2 Door Wardrobe',
              '3 Door Wardrobe',
            ],
          },
        ],
      },
      {
        groups: [
          {
            heading: 'TABLES & DRESSING',
            items: ['Bed Side Table', 'Dressing Table'],
          },
        ],
      },
    ],
  },
  {
    id: 'Storage',
    label: 'Storage',
    columns: [
      {
        groups: [
          {
            heading: 'STORAGE UNITS',
            items: [
              'Sideboard Cabinet',
              'Chest of Drawers',
              'Crockery Unit',
              'Bar Cabinet',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'Dining',
    label: 'Dining',
    columns: [
      {
        groups: [
          {
            heading: 'DINING SETS',
            items: [
              '6 Seater Dining Set',
              '4 Seater Dining Set',
              '2 Seater Dining Set',
              '8 Seater Dining Set',
            ],
          },
        ],
      },
      {
        groups: [
          {
            heading: 'SEATING',
            items: [
              'Wooden Dining Chair',
              'Fabric Dining Chair',
              'Dining Bench',
            ],
          },
        ],
      },
    ],
  },
];
