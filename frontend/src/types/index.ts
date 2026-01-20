// Tipos de datos para la aplicación ServiFlow

export interface Company {
  id: number;
  name: string;
  tax_id: string | null;
  address: string | null;
  phone: string | null;
  email: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface User {
  id: number;
  username: string;
  email: string;
  first_name: string;
  last_name: string;
  role: 'ADMIN' | 'TECHNICIAN';
  company: number | null;
  company_detail?: Company;
  phone: string | null;
}

export interface Client {
  id: number;
  company: number;
  name: string;
  phone: string | null;
  email: string | null;
  address: string | null;
  notes: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export type ServiceOrderStatus = 'PENDING' | 'IN_PROGRESS' | 'FINISHED' | 'INVOICED' | 'CANCELLED';

export interface ServiceOrder {
  id: number;
  company: number;
  client: number;
  client_detail?: Client;
  technician: number | null;
  technician_detail?: User;
  service_type: string;
  description: string;
  scheduled_date: string;
  status: ServiceOrderStatus;
  estimated_cost: string;
  final_cost: string;
  notes: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export type ExpenseType = 'FUEL' | 'SPARE_PARTS' | 'TRAVEL' | 'OTHER';

export interface Expense {
  id: number;
  company: number;
  service_order: number | null;
  expense_type: ExpenseType;
  amount: string;
  date: string;
  observations: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export type InvoiceStatus = 'PENDING' | 'PAID' | 'CANCELLED';

export interface Invoice {
  id: number;
  company: number;
  service_order: number;
  total: string;
  status: InvoiceStatus;
  issue_date: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

// Auth types
export interface LoginCredentials {
  username: string;
  password: string;
}

export interface AuthTokens {
  access: string;
  refresh: string;
}

export interface AuthState {
  user: User | null;
  tokens: AuthTokens | null;
  isAuthenticated: boolean;
}

// API Response types
export interface ApiError {
  detail?: string;
  message?: string;
  [key: string]: unknown;
}

// Dashboard metrics
export interface DashboardMetrics {
  ordersThisMonth: number;
  estimatedIncome: number;
  totalExpenses: number;
  pendingOrders: number;
  activeTechnicians: number;
}
