// src/types/index.ts

export interface Review {
  id: string | number;
  productId: number;
  username: string;
  rating: number;
  comment: string;
  date: string;
}
export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  images?: string[];
  category: string;
  description: string;
  longDescription?: string;
  rating?: number;
  reviews?: number;
  inStock: boolean;
  sku?: string;
  tags?: string[];
}

export interface CartItem {
  id: number;
  product: Product;
  quantity: number;
}

export interface UserInfo {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  pincode: string;
  state: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  userInfo: UserInfo;
  total: number;
  subtotal: number;
  tax: number;
  shipping: number;
  status: 'pending' | 'pending_whatsapp' | 'completed' | 'cancelled';
  createdAt: Date;
  paymentId?: string;
}

export interface ToastNotification {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info' | 'warning';
  duration?: number;
}
