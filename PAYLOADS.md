# 📦 Data Payloads & Structures

This document outlines the core data structures and payloads used throughout the GR Sports application for state management, API responses, and local storage persistence.

## 1. User
Represents a registered customer or administrator within the system.

```typescript
interface User {
    /** Unique identifier for the user (typically phone number) */
    id: string;
    
    /** Full name of the user */
    name: string;
    
    /** User's phone number */
    phone: string;
    
    /** User role for permission management */
    role: 'customer' | 'admin';
    
    /** Optional email address */
    email?: string;
}
```

## 2. Booking
Represents a facility reservation made by a user.

```typescript
interface Booking {
    /** Unique booking identifier (e.g., "BK173...") */
    id: string;
    
    /** ID of the service being booked */
    serviceId: string;
    
    /** Name of the service (e.g., "Badminton Court") */
    serviceName: string;
    
    /** ID of the user who created the booking */
    userId: string;
    
    /** Date of booking in YYYY-MM-DD format */
    date: string;
    
    /** Selected time slot (e.g., "6 - 7 AM") */
    timeSlot: string;
    
    /** Total cost of the booking */
    amount: number;
    
    /** Current status of the booking */
    status: 'Confirmed' | 'Pending' | 'Completed' | 'Cancelled';
    
    /** (Optional) User name for admin dashboard display */
    userName?: string;
}
```

## 3. Sports Item (Inventory)
Represents a physical product available for purchase in the store.

```typescript
interface SportsItem {
    /** Unique item identifier */
    id: string;
    
    /** Product name (e.g., "Yonex Muscle Power 29") */
    name: string;
    
    /** Product category (e.g., "Badminton", "Cricket") */
    category: string;
    
    /** Price per unit */
    price: number;
    
    /** Quantity currently in stock */
    stock: number;
    
    /** Inventory status indicator */
    status: 'In Stock' | 'Out of Stock' | 'Low Stock';
    
    /** URL to the product image */
    imageUrl: string;
    
    /** Detailed product description */
    description?: string;
}
```

## 4. Service (Facility)
Represents a facility or service that can be booked.

```typescript
interface Service {
    /** Unique service identifier */
    id: string;
    
    /** Display name of the service */
    name: string;
    
    /** Description of the facility */
    description: string;
    
    /** URL to the facility image */
    imageUrl: string;
    
    /** Base cost per slot */
    basePrice: number;
    
    /** Service category type */
    category: 'outdoor' | 'indoor' | 'aquatic' | 'coaching';
}
```

## 5. Slot Status
Represents the state of a specific time slot on the calendar.

```typescript
type SlotStatus = 'available' | 'booked' | 'peak' | 'maintenance';

interface Slot {
    id: string;
    time: string;
    status: SlotStatus;
    price: number;
    isBooked?: boolean;
}
```
