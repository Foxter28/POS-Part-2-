import Dexie, { type Table } from 'dexie';

export interface Product {
    id?: number;
    name: string;
    price: number;
    stock: number;
    category: string;
    image?: string;
    sku: string;
}

export interface Transaction {
    id?: number;
    timestamp: number;
    items: {
        productId: number;
        quantity: number;
        priceAtTime: number;
        name: string;
    }[];
    total: number;
    paymentMethod: 'cash' | 'card' | 'qris';
}

export interface PC {
    id?: number;
    name: string;
    type: 'General' | 'VIP';
    status: 'available' | 'in-use' | 'maintenance';
    currentUser?: string;
    ipAddress?: string;
}

export interface Member {
    id?: number;
    name: string;
    tier: 'VIP' | 'Regular';
    timeBalance: number;
}

export class POSDatabase extends Dexie {
    products!: Table<Product>;
    transactions!: Table<Transaction>;
    pcs!: Table<PC>;
    members!: Table<Member>;

    constructor() {
        super('POSDatabase');
        this.version(1).stores({
            products: '++id, name, sku, category',
            transactions: '++id, timestamp, total'
        });
        this.version(2).stores({
            products: '++id, name, sku, category',
            transactions: '++id, timestamp, total',
            pcs: '++id, name, status',
            members: '++id, name, tier'
        });
        this.version(3).stores({
            products: '++id, name, sku, category',
            transactions: '++id, timestamp, total',
            pcs: '++id, name, type, status',
            members: '++id, name, tier'
        });
    }
}

export const db = new POSDatabase();

// Seed data
export const seedDatabase = async () => {
    const count = await db.products.count();
    if (count === 0) {
        await db.products.bulkAdd([
            { name: 'Quantum Latte', price: 45000, stock: 50, category: 'Beverage', sku: 'BVG001' },
            { name: 'Cyber Espresso', price: 30000, stock: 100, category: 'Beverage', sku: 'BVG002' },
            { name: 'Neon Donut', price: 15000, stock: 30, category: 'Food', sku: 'FOD001' },
            { name: 'Plasma Sandwich', price: 55000, stock: 20, category: 'Food', sku: 'FOD002' },
        ]);
    }

    const pcCount = await db.pcs.count();
    if (pcCount === 0) {
        const defaultPCs: PC[] = [];
        for (let i = 1; i <= 20; i++) {
            defaultPCs.push({ name: `PC-${i.toString().padStart(2, '0')}`, type: 'General', status: 'available' });
        }
        for (let i = 1; i <= 10; i++) {
            defaultPCs.push({ name: `VIP-${i.toString().padStart(2, '0')}`, type: 'VIP', status: 'available' });
        }
        await db.pcs.bulkAdd(defaultPCs);
    }
};
