import type { Booking, Service, Slot, SportsItem, User } from '../types';
import sportImg from '../assets/sports-tools (1).jpg';
import wilsonImg from '../assets/wilson_basketball.jpg';


import niviaImg from '../assets/nivia_football.jpg';
import sgBatImg from '../assets/sg_bat.jpg';
import speedoGogglesImg from '../assets/speedo_goggles.jpg';

export const currentUser: User = {
    id: 'U001',
    name: 'Rahul Sharma',
    phone: '+91 98765 43210',
    role: 'customer'
};

export const services: Service[] = [
    {
        id: 'box-cricket',
        name: 'Box Cricket',
        description: 'Professional turf with floodlights and all equipment. Perfect for 6v6 matches.',
        imageUrl: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=800&q=80',
        basePrice: 500,
        category: 'outdoor'
    },
    {
        id: 'badminton',
        name: 'Badminton Court',
        description: '4 premium courts with wooden flooring and anti-skid mats.',
        imageUrl: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=800&q=80',
        basePrice: 400,
        category: 'indoor'
    },
    {
        id: 'swimming',
        name: 'Swimming Pool',
        description: 'Olympic size pool with temperature control and trained lifeguards.',
        imageUrl: 'https://images.unsplash.com/photo-1576610616656-d3aa5d1f4534?w=800&q=80',
        basePrice: 300,
        category: 'aquatic'
    },
    {
        id: 'snooker',
        name: 'Snooker & Billiards',
        description: 'Premium English tables in air-conditioned private rooms.',
        imageUrl: 'https://images.unsplash.com/photo-1534158914592-062992fbe900?w=800&q=80',
        basePrice: 200,
        category: 'indoor'
    },
    {
        id: 'table-tennis',
        name: 'Sport Items',
        description: 'International ITTF approved tables with pro rackets provided.',
        imageUrl: sportImg,
        basePrice: 150,
        category: 'indoor'
    },
    {
        id: 'kids-coaching',
        name: 'Kids Coaching',
        description: 'Professional training programs for cricket, football, and swimming.',
        imageUrl: 'https://images.unsplash.com/photo-1551958219-acbc608c6377?w=800&q=80',
        basePrice: 1000,
        category: 'coaching'
    }
];

export const generateSlots = (basePrice: number): Slot[] => {
    const slots: Slot[] = [];
    const startHour = 6; // 6 AM
    const endHour = 22; // 10 PM

    const formatTime = (hour: number) => {
        const ampm = hour >= 12 ? 'PM' : 'AM';
        const h = hour % 12 || 12;
        return `${h} ${ampm}`;
    };

    for (let i = startHour; i < endHour; i++) {
        const isPeak = (i >= 6 && i < 9) || (i >= 18 && i < 22);
        const price = isPeak ? basePrice + 100 : basePrice;

        // Generate concise time label like "6 - 7 AM"
        const startTime = formatTime(i);
        const endTime = formatTime(i + 1);

        // Condense if same period
        let timeLabel = "";
        const startPeriod = i >= 12 ? 'PM' : 'AM';
        const endPeriod = (i + 1) >= 12 ? 'PM' : 'AM';

        if (startPeriod === endPeriod) {
            const hStart = i % 12 || 12;
            const hEnd = (i + 1) % 12 || 12;
            timeLabel = `${hStart} - ${hEnd} ${startPeriod}`;
        } else {
            timeLabel = `${startTime} - ${endTime}`;
        }

        slots.push({
            id: i.toString(),
            time: timeLabel,
            price: price,
            status: Math.random() > 0.7 ? 'booked' : 'available'
        });
    }
    return slots;
};

export const bookings: Booking[] = [
    { id: 'BK1001', serviceId: 'box-cricket', serviceName: 'Box Cricket', userId: 'U001', date: '2024-01-15', timeSlot: '6:00 PM - 7:00 PM', amount: 800, advanceAmount: 400, advancePaid: true, balanceDue: 400, status: 'Confirmed', userName: 'Rahul Sharma' },
    { id: 'BK1002', serviceId: 'badminton', serviceName: 'Badminton', userId: 'U001', date: '2024-01-10', timeSlot: '7:00 AM - 8:00 AM', amount: 400, advanceAmount: 200, advancePaid: true, balanceDue: 200, status: 'Completed', userName: 'Rahul Sharma' },
    { id: 'BK1003', serviceId: 'swimming', serviceName: 'Swimming Pool', userId: 'U002', date: '2024-01-16', timeSlot: '9:00 AM - 10:00 AM', amount: 300, advanceAmount: 150, advancePaid: false, balanceDue: 150, status: 'Pending', userName: 'Amit Kumar' },
    { id: 'BK1004', serviceId: 'box-cricket', serviceName: 'Box Cricket', userId: 'U003', date: '2024-01-16', timeSlot: '8:00 PM - 9:00 PM', amount: 600, advanceAmount: 300, advancePaid: true, balanceDue: 300, status: 'Confirmed', userName: 'Sneha Gupta' },
    { id: 'BK1005', serviceId: 'snooker', serviceName: 'Snooker', userId: 'U001', date: '2024-01-18', timeSlot: '2:00 PM - 3:00 PM', amount: 200, advanceAmount: 100, advancePaid: true, balanceDue: 100, status: 'Cancelled', userName: 'Rahul Sharma' },
];

export const sportsItems: SportsItem[] = [
    { id: 'I001', name: 'SS Ton Grade 1 Bat', category: 'Cricket', price: 8500, stock: 5, status: 'In Stock', imageUrl: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=400&q=80' },
    { id: 'I002', name: 'Yonex Muscle Power 29', category: 'Badminton', price: 2800, stock: 12, status: 'In Stock', imageUrl: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=400&q=80' },
    { id: 'I003', name: 'Speedo Competition Goggles', category: 'Swimming', price: 1200, stock: 0, status: 'Out of Stock', imageUrl: speedoGogglesImg },
    { id: 'I004', name: 'Stag 4 Star TT Bat', category: 'Table Tennis', price: 950, stock: 8, status: 'In Stock', imageUrl: 'https://images.unsplash.com/photo-1609710228159-0fa9bd7c0827?w=400&q=80' },
    { id: 'I005', name: 'SG Test Bat', category: 'Cricket', price: 450, stock: 50, status: 'In Stock', imageUrl: sgBatImg },
    { id: 'I006', name: 'Cosco Tennis Ball Pack', category: 'Cricket', price: 300, stock: 25, status: 'Low Stock', imageUrl: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=400&q=80' },
    { id: 'I007', name: 'Nivia Football', category: 'Football', price: 1100, stock: 15, status: 'In Stock', imageUrl: niviaImg },
    { id: 'I008', name: 'Basketball Wilson NBA', category: 'Basketball', price: 2500, stock: 8, status: 'In Stock', imageUrl: wilsonImg },
];