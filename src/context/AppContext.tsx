import React, { createContext, useContext, useState, ReactNode } from 'react';
import { AppState, Customer, Product, Invoice, PurchaseOrder } from '../types';
import { initialCustomers, initialProducts, initialInvoices, initialPurchaseOrders } from '../data/mockData';

interface AppContextType extends AppState {
  addCustomer: (customer: Customer) => void;
  addProduct: (product: Product) => void;
  addInvoice: (invoice: Invoice) => void;
  addPurchaseOrder: (po: PurchaseOrder) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [customers, setCustomers] = useState<Customer[]>(initialCustomers);
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [invoices, setInvoices] = useState<Invoice[]>(initialInvoices);
  const [purchaseOrders, setPurchaseOrders] = useState<PurchaseOrder[]>(initialPurchaseOrders);

  const addCustomer = (customer: Customer) => setCustomers(prev => [...prev, customer]);
  const addProduct = (product: Product) => setProducts(prev => [...prev, product]);
  const addInvoice = (invoice: Invoice) => setInvoices(prev => [...prev, invoice]);
  const addPurchaseOrder = (po: PurchaseOrder) => setPurchaseOrders(prev => [...prev, po]);

  return (
    <AppContext.Provider value={{
      customers, products, invoices, purchaseOrders,
      addCustomer, addProduct, addInvoice, addPurchaseOrder
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}
