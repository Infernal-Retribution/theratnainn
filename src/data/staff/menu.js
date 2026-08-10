// MOCK — menu management (05_BUILD_SPEC.md ### Menu Management)
// Shape (spec): items[{ name, description, priceNpr, category, tags[],
//   visible, status: 'published'|'draft', imageUrl,
//   stock: 'in_stock'|'low_stock'|null }]
// Exported as reactive menuItems (+ id) so Guest Orders can filter
// visible:true options from the same array (03_BLUEPRINT.md connection).
// Currency: NPR (blueprint $ → NPR display magnitudes).

import { reactive } from 'vue'

export const menuItems = reactive([
  {
    id: 'mi-001',
    name: 'Ratna Signature Lamb',
    description: 'Slow-roasted Himalayan lamb with saffron jus and seasonal greens.',
    priceNpr: 4200,
    category: 'main',
    tags: ['Popular'],
    visible: true,
    status: 'published',
    imageUrl: null,
    stock: 'in_stock',
  },
  {
    id: 'mi-002',
    name: 'Spring Harvest Salad',
    description: 'Garden greens, citrus vinaigrette, toasted seeds.',
    priceNpr: 1800,
    category: 'starters',
    tags: [],
    visible: true,
    status: 'published',
    imageUrl: null,
    stock: 'in_stock',
  },
  {
    id: 'mi-003',
    name: 'Lobster Bisque',
    description: 'Silky shellfish bisque finished with cream and chives.',
    priceNpr: 2200,
    category: 'starters',
    tags: ['Signature'],
    visible: true,
    status: 'published',
    imageUrl: null,
    stock: 'in_stock',
  },
  {
    id: 'mi-004',
    name: 'Crispy Duck Confit',
    description: 'Confit duck leg, cherry reduction, roasted root vegetables.',
    priceNpr: 3400,
    category: 'main',
    tags: [],
    visible: true,
    status: 'published',
    imageUrl: null,
    stock: 'in_stock',
  },
  {
    id: 'mi-005',
    name: 'Truffle Mushroom Risotto',
    description: 'Arborio rice, wild mushrooms, black truffle oil.',
    priceNpr: 2800,
    category: 'main',
    tags: [],
    visible: true,
    status: 'published',
    imageUrl: null,
    stock: 'low_stock',
  },
  {
    id: 'mi-006',
    name: 'Classic Beef Wellington',
    description: 'Beef fillet in puff pastry with mushroom duxelles.',
    priceNpr: 5200,
    category: 'main',
    tags: ['Popular'],
    visible: true,
    status: 'published',
    imageUrl: null,
    stock: 'in_stock',
  },
  {
    id: 'mi-007',
    name: 'Saffron Risotto',
    description: 'Creamy saffron risotto with aged parmesan.',
    priceNpr: 2600,
    category: 'main',
    tags: [],
    visible: true,
    status: 'published',
    imageUrl: null,
    stock: 'in_stock',
  },
  {
    id: 'mi-008',
    name: 'Truffle Pasta',
    description: 'House pasta, truffle cream, shaved pecorino.',
    priceNpr: 3100,
    category: 'main',
    tags: [],
    visible: true,
    status: 'published',
    imageUrl: null,
    stock: 'in_stock',
  },
  {
    id: 'mi-009',
    name: 'Midnight Ganache',
    description: 'Dark chocolate ganache tart with berry coulis.',
    priceNpr: 1400,
    category: 'desserts',
    tags: [],
    visible: true,
    status: 'published',
    imageUrl: null,
    stock: 'in_stock',
  },
  {
    id: 'mi-010',
    name: 'Imperial Lobster Thermidor',
    description: 'Whole lobster thermidor — chef draft awaiting publish.',
    priceNpr: 8500,
    category: 'main',
    tags: ['New Addition'],
    visible: false,
    status: 'draft',
    imageUrl: null,
    stock: null,
  },
  {
    id: 'mi-011',
    name: 'Masala Chai Latte',
    description: 'Spiced Nepali chai with steamed milk.',
    priceNpr: 450,
    category: 'beverage',
    tags: [],
    visible: true,
    status: 'published',
    imageUrl: null,
    stock: 'in_stock',
  },
  {
    id: 'mi-012',
    name: 'Himalayan Cold Brew',
    description: 'Slow-steeped cold brew with cardamom notes.',
    priceNpr: 550,
    category: 'beverage',
    tags: [],
    visible: true,
    status: 'published',
    imageUrl: null,
    stock: 'in_stock',
  },
])

export function formatMenuPrice(amountNpr) {
  return `रू ${Number(amountNpr).toLocaleString('en-NP')}`
}

export function toggleMenuVisible(id) {
  const item = menuItems.find((m) => m.id === id)
  if (item) item.visible = !item.visible
}

export function publishMenuItem(id) {
  const item = menuItems.find((m) => m.id === id)
  if (item && item.status === 'draft') {
    item.status = 'published'
    item.visible = true
  }
}

/** Async-shaped accessor — same reactive array (not cloned) for cross-panel binding. */
export function fetchMenu() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ items: menuItems })
    }, 400)
  })
}
