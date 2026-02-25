export type Customer = {
  id: string;
  name: string;
  email: string;
  company: string;
  status: 'Active' | 'Lead' | 'Inactive';
  lastContact: string;
};

export type Product = {
  id: string;
  name: string;
  sku: string;
  price: number;
  stock: number;
  category: string;
};

export type Invoice = {
  id: string;
  customerId: string;
  amount: number;
  status: 'Paid' | 'Pending' | 'Overdue';
  date: string;
  dueDate: string;
};

export type PurchaseOrder = {
  id: string;
  vendor: string;
  amount: number;
  status: 'Delivered' | 'Pending' | 'Cancelled';
  date: string;
};

export type AppState = {
  customers: Customer[];
  products: Product[];
  invoices: Invoice[];
  purchaseOrders: PurchaseOrder[];
};
