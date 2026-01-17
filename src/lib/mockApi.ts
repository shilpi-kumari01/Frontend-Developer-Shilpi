import type { User, Product, DashboardStats, LoginCredentials } from '@/types';

// Mock user database
const MOCK_USERS: User[] = [
  {
    id: '1',
    email: 'manager@slooze.xyz',
    name: 'Alex Morgan',
    role: 'manager',
  },
  {
    id: '2',
    email: 'store@slooze.xyz',
    name: 'Jordan Smith',
    role: 'storekeeper',
  },
];

// Mock products database
let MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    sku: 'WHEAT-001',
    name: 'Premium Wheat Grain',
    category: 'Grains',
    quantity: 450,
    price: 12.50,
    unit: 'kg',
    supplier: 'Golden Harvest Co.',
    imageUrl: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400&h=300&fit=crop',
    lastUpdated: '2026-01-15',
    status: 'in-stock',
  },
  {
    id: '2',
    sku: 'RICE-002',
    name: 'Basmati Rice',
    category: 'Grains',
    quantity: 8,
    price: 18.75,
    unit: 'kg',
    supplier: 'Royal Rice Traders',
    imageUrl: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&h=300&fit=crop',
    lastUpdated: '2026-01-14',
    status: 'low-stock',
  },
  {
    id: '3',
    sku: 'COFFEE-003',
    name: 'Arabica Coffee Beans',
    category: 'Beverages',
    quantity: 120,
    price: 24.99,
    unit: 'kg',
    supplier: 'Mountain Coffee Co.',
    imageUrl: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400&h=300&fit=crop',
    lastUpdated: '2026-01-16',
    status: 'in-stock',
  },
  {
    id: '4',
    sku: 'COPPER-004',
    name: 'Copper Wire Roll',
    category: 'Metals',
    quantity: 0,
    price: 156.00,
    unit: 'roll',
    supplier: 'MetalPro Industries',
    imageUrl: 'https://images.unsplash.com/photo-1611176991650-f08c40d0f7ce?w=400&h=300&fit=crop',
    lastUpdated: '2026-01-10',
    status: 'out-of-stock',
  },
  {
    id: '5',
    sku: 'SUGAR-005',
    name: 'Refined White Sugar',
    category: 'Food',
    quantity: 230,
    price: 8.25,
    unit: 'kg',
    supplier: 'Sweet Valley Supplies',
    imageUrl: 'https://images.unsplash.com/photo-1582735689631-c27ff49cf446?w=400&h=300&fit=crop',
    lastUpdated: '2026-01-17',
    status: 'in-stock',
  },
  {
    id: '6',
    sku: 'STEEL-006',
    name: 'Steel Rebar',
    category: 'Metals',
    quantity: 5,
    price: 245.00,
    unit: 'ton',
    supplier: 'Construction Materials Ltd.',
    imageUrl: 'https://images.unsplash.com/photo-1572981779307-38b8cabb2407?w=400&h=300&fit=crop',
    lastUpdated: '2026-01-12',
    status: 'low-stock',
  },
];

// Simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const mockApi = {
  async login(credentials: LoginCredentials): Promise<{ user: User; token: string }> {
    await delay(800);
    
    const user = MOCK_USERS.find(u => u.email === credentials.email);
    
    // For demo: password is "demo123" for all users
    if (!user || credentials.password !== 'demo123') {
      throw new Error('Invalid email or password');
    }
    
    return {
      user,
      token: `mock-token-${user.id}-${Date.now()}`,
    };
  },

  async getProducts(): Promise<Product[]> {
    await delay(500);
    return [...MOCK_PRODUCTS];
  },

  async getProduct(id: string): Promise<Product | undefined> {
    await delay(300);
    return MOCK_PRODUCTS.find(p => p.id === id);
  },

  async createProduct(product: Omit<Product, 'id' | 'lastUpdated' | 'status'>): Promise<Product> {
    await delay(600);
    
    const newProduct: Product = {
      ...product,
      id: `${Date.now()}`,
      lastUpdated: new Date().toISOString().split('T')[0],
      status: product.quantity === 0 ? 'out-of-stock' : product.quantity <= 10 ? 'low-stock' : 'in-stock',
    };
    
    MOCK_PRODUCTS.push(newProduct);
    return newProduct;
  },

  async updateProduct(id: string, updates: Partial<Product>): Promise<Product> {
    await delay(600);
    
    const index = MOCK_PRODUCTS.findIndex(p => p.id === id);
    if (index === -1) throw new Error('Product not found');
    
    const updatedProduct = {
      ...MOCK_PRODUCTS[index],
      ...updates,
      lastUpdated: new Date().toISOString().split('T')[0],
      status: updates.quantity !== undefined 
        ? (updates.quantity === 0 ? 'out-of-stock' : updates.quantity <= 10 ? 'low-stock' : 'in-stock')
        : MOCK_PRODUCTS[index].status,
    };
    
    MOCK_PRODUCTS[index] = updatedProduct;
    return updatedProduct;
  },

  async deleteProduct(id: string): Promise<void> {
    await delay(400);
    MOCK_PRODUCTS = MOCK_PRODUCTS.filter(p => p.id !== id);
  },

  async getDashboardStats(): Promise<DashboardStats> {
    await delay(400);
    
    const products = MOCK_PRODUCTS;
    const categories = new Set(products.map(p => p.category));
    
    return {
      totalProducts: products.length,
      lowStockItems: products.filter(p => p.status === 'low-stock' || p.status === 'out-of-stock').length,
      totalValue: products.reduce((sum, p) => sum + (p.price * p.quantity), 0),
      categoriesCount: categories.size,
    };
  },
};
