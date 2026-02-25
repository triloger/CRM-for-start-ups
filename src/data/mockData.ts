import { Customer, Product, Invoice, PurchaseOrder } from '../types';

export const initialCustomers: Customer[] = [
  { id: '1', name: 'Alice Johnson', email: 'alice@example.com', company: 'TechCorp', status: 'Active', lastContact: '2023-10-25' },
  { id: '2', name: 'Bob Smith', email: 'bob@example.com', company: 'DesignStudio', status: 'Lead', lastContact: '2023-10-26' },
  { id: '3', name: 'Charlie Davis', email: 'charlie@example.com', company: 'DevSolutions', status: 'Active', lastContact: '2023-10-20' },
];

export const initialProducts: Product[] = [
  { id: '1', name: 'Ergonomic Chair', sku: 'FURN-001', price: 250, stock: 45, category: 'Furniture' },
  { id: '2', name: 'Standing Desk', sku: 'FURN-002', price: 450, stock: 12, category: 'Furniture' },
  { id: '3', name: 'Mechanical Keyboard', sku: 'TECH-001', price: 120, stock: 85, category: 'Electronics' },
  { id: '4', name: 'Monitor Arm', sku: 'TECH-002', price: 85, stock: 4, category: 'Electronics' },
];

export const initialInvoices: Invoice[] = [
  { id: 'INV-1001', customerId: '1', amount: 1250.00, status: 'Paid', date: '2023-10-01', dueDate: '2023-10-15' },
  { id: 'INV-1002', customerId: '2', amount: 450.00, status: 'Pending', date: '2023-10-20', dueDate: '2023-11-04' },
  { id: 'INV-1003', customerId: '3', amount: 3200.00, status: 'Overdue', date: '2023-09-15', dueDate: '2023-09-30' },
];

export const initialPurchaseOrders: PurchaseOrder[] = [
  { id: 'PO-2001', vendor: 'OfficeSupplies Co.', amount: 850.00, status: 'Delivered', date: '2023-10-05' },
  { id: 'PO-2002', vendor: 'TechWholesale Inc.', amount: 4200.00, status: 'Pending', date: '2023-10-22' },
];
