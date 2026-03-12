import type { Booking } from '../types';

const STORAGE_KEY = 'gr_sports_bookings';

export const saveBooking = (booking: Booking): void => {
    try {
        const existingBookings = getBookings();
        const updatedBookings = [booking, ...existingBookings];
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedBookings));
    } catch (error) {
        console.error('Failed to save booking:', error);
    }
};

export const getBookings = (): Booking[] => {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        return stored ? JSON.parse(stored) : [];
    } catch (error) {
        console.error('Failed to fetch bookings:', error);
        return [];
    }
};

export const clearBookings = (): void => {
    localStorage.removeItem(STORAGE_KEY);
};
