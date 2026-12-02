'use client';

export type DemoUser = {
  name: string;
  email: string;
  phone: string;
};

export type DemoOrderItem = {
  name: string;
  slug: string;
  image: string;
  size: string;
  price: number;
  qty: number;
};

export type DemoOrder = {
  orderNo: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  items: DemoOrderItem[];
  subtotal: number;
  discount: number;
  couponCode: string;
  shipping: number;
  total: number;
  paymentMethod: 'cod' | 'online';
  status: 'placed' | 'confirmed' | 'packed' | 'shipped' | 'delivered' | 'cancelled';
  createdAt: string;
};

const USER_KEY = 'aval_demo_user';
const ORDERS_KEY = 'aval_demo_orders';

const SAMPLE_ORDER: DemoOrder = {
  orderNo: 'AV100241',
  name: 'Ananya Krishnan',
  email: 'demo@avalboutique.in',
  phone: '+91 98765 43210',
  address: '14 Race Course Road',
  city: 'Coimbatore',
  state: 'Tamil Nadu',
  pincode: '641018',
  items: [
    {
      name: 'Ivory Meadow Royale Set',
      slug: 'ivory-meadow-royale-set',
      image: '/images/catalog/p-ivory-meadow-royale-set-1.webp',
      size: 'M',
      price: 1490,
      qty: 1,
    },
  ],
  subtotal: 1490,
  discount: 149,
  couponCode: 'AVAL10',
  shipping: 99,
  total: 1440,
  paymentMethod: 'cod',
  status: 'confirmed',
  createdAt: new Date(Date.UTC(2026, 10, 15)).toISOString(),
};

export function getDemoUser(): DemoUser | null {
  try {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? (JSON.parse(raw) as DemoUser) : null;
  } catch {
    return null;
  }
}

export function setDemoUser(user: DemoUser | null) {
  try {
    if (user) localStorage.setItem(USER_KEY, JSON.stringify(user));
    else localStorage.removeItem(USER_KEY);
  } catch {
    /* ignore */
  }
}

export function getDemoOrders(): DemoOrder[] {
  try {
    const raw = localStorage.getItem(ORDERS_KEY);
    const saved = raw ? (JSON.parse(raw) as DemoOrder[]) : [];
    return [...saved, SAMPLE_ORDER];
  } catch {
    return [SAMPLE_ORDER];
  }
}

export function saveDemoOrder(order: DemoOrder) {
  try {
    const raw = localStorage.getItem(ORDERS_KEY);
    const prev = raw ? (JSON.parse(raw) as DemoOrder[]) : [];
    localStorage.setItem(ORDERS_KEY, JSON.stringify([order, ...prev]));
  } catch {
    /* ignore */
  }
}
