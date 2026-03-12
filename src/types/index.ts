export type UserRole = 'customer' | 'admin';

export interface User {
    id: string;
    name: string;
    phone: string;
    role: UserRole;
    email?: string;
}

export type SlotStatus = 'available' | 'booked' | 'peak' | 'maintenance';

export interface Slot {
    id: string;
    time: string;
    status: SlotStatus;
    price: number;
    isBooked?: boolean;
}

export interface Service {
    id: string;
    name: string;
    description: string;
    imageUrl: string;
    basePrice: number;
    category: 'outdoor' | 'indoor' | 'aquatic' | 'coaching';
}

export type BookingStatus = 'Confirmed' | 'Pending' | 'Completed' | 'Cancelled';

export interface Booking {
    id: string;
    serviceId: string;
    serviceName: string;
    userId: string;
    date: string;
    timeSlot: string;
    amount: number;
    advanceAmount: number;
    advancePaid: boolean;
    balanceDue: number;
    status: BookingStatus;
    userName?: string; // For admin view
}

export type ItemStatus = 'In Stock' | 'Out of Stock' | 'Low Stock';

export interface SportsItem {
    id: string;
    name: string;
    category: string;
    price: number;
    stock: number;
    status: ItemStatus;
    imageUrl: string;
    description?: string;
}

export interface InventoryStats {
    totalItems: number;
    totalValue: number;
    lowStockItems: number;
}
