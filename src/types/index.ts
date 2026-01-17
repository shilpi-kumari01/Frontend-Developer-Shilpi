export type UserRole = 'manager' | 'storekeeper';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  category: string;
  quantity: number;
  price: number;
  unit: string;
  supplier: string;
  imageUrl: string;
  lastUpdated: string;
  status: 'in-stock' | 'low-stock' | 'out-of-stock';
}

export interface DashboardStats {
  totalProducts: number;
  lowStockItems: number;
  totalValue: number;
  categoriesCount: number;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export type Theme = 'light' | 'dark';
