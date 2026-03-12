import React, { useState, useEffect } from 'react';
import { Avatar, Button, Input, message } from 'antd';
import {
    UserOutlined,
    HistoryOutlined,
    WalletOutlined,
    HeartOutlined,
    CustomerServiceOutlined,
    EnvironmentOutlined,
    CameraOutlined,
    LogoutOutlined,
    SearchOutlined,
    CarOutlined,
    ProfileOutlined
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { getBookings } from '../utils/storage';
import InvoiceModal from './InvoiceModal';
import type { Booking } from '../types';
import { motion, AnimatePresence } from 'framer-motion';
import { revealUp, revealRight, staggerContainer, buttonInteraction, cardInteraction } from '../utils/motion';
import '../styles/Profile.css';

// Grid removed

interface UserDetails {
    name: string;
    email: string;
    phone: string;
    memberSince: string;
}

type ProfileView = 'dashboard' | 'bookings' | 'payments';

const Profile: React.FC = () => {
    // Screens removed
    const navigate = useNavigate();

    // State
    const [view, setView] = useState<ProfileView>('dashboard');
    const [isEditing, setIsEditing] = useState(false);
    const [user, setUser] = useState<UserDetails>({
        name: 'Guest User',
        email: 'guest@example.com',
        phone: '+91 XXXXX XXXXX',
        memberSince: 'Jan 2024'
    });

    // Data & Modal State
    const [bookings, setBookings] = useState<any[]>([]);
    const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
    const [isInvoiceOpen, setIsInvoiceOpen] = useState(false);

    useEffect(() => {
        // Load User
        const storedUser = localStorage.getItem('user');
        let currentUserEmail = '';

        if (storedUser) {
            try {
                const parsedUser = JSON.parse(storedUser);
                setUser(parsedUser);
                currentUserEmail = parsedUser.email;
            } catch (e) {
                console.error("Failed to parse user data", e);
            }
        }

        // Load and Filter Bookings
        const allBookings = getBookings();
        const userBookings = allBookings.filter((b: any) => {
            if (!currentUserEmail) return false;
            return (
                b.userId === currentUserEmail ||
                b.customerEmail === currentUserEmail ||
                b.userEmail === currentUserEmail
            );
        });

        setBookings(userBookings);
    }, []);

    const handleSaveProfile = () => {
        localStorage.setItem('user', JSON.stringify(user));
        setIsEditing(false);
        message.success('Profile updated successfully!');
    };

    const handleLogout = () => {
        localStorage.removeItem('isAuthenticated');
        localStorage.removeItem('user');
        navigate('/');
    };

    const openInvoice = (booking: any) => {
        const safeBooking: Booking = {
            id: booking.id || 'INV-001',
            serviceId: booking.serviceId || '1',
            serviceName: booking.serviceName || 'Service',
            date: booking.date,
            timeSlot: booking.timeSlot,
            amount: booking.amount,
            advanceAmount: booking.advanceAmount || Math.ceil(booking.amount * 0.5),
            advancePaid: booking.advancePaid ?? true,
            balanceDue: booking.balanceDue ?? (booking.amount - Math.ceil(booking.amount * 0.5)),
            status: 'Confirmed',
            userName: user.name,
            userId: user.email
        };
        setSelectedBooking(safeBooking);
        setIsInvoiceOpen(true);
    };

    // --- Render Components ---

    const renderSidebar = () => (
        <motion.div
            variants={revealRight}
            initial="hidden"
            animate="visible"
            className="profile-sidebar"
        >
            <div className="sidebar-user-info">
                <div className="sidebar-avatar-wrapper">
                    <Avatar size={80} icon={<UserOutlined />} className="sidebar-avatar" />
                    <div className="sidebar-camera-badge"><CameraOutlined /></div>
                </div>
                <div className="sidebar-user-badge">Premium Member</div>
            </div>

            <div className="sidebar-menu">
                <motion.div whileTap={buttonInteraction.tap} className={`menu-item ${view === 'dashboard' ? 'active' : ''}`} onClick={() => setView('dashboard')}>
                    <div className="menu-left">
                        <ProfileOutlined className="menu-icon" />
                        <span>My Account</span>
                    </div>
                </motion.div>
                <motion.div whileTap={buttonInteraction.tap} className={`menu-item ${view === 'bookings' ? 'active' : ''}`} onClick={() => setView('bookings')}>
                    <div className="menu-left">
                        <WalletOutlined className="menu-icon" />
                        <span>My Orders</span>
                    </div>
                    <span className="menu-count">{bookings.length}</span>
                </motion.div>
                <motion.div whileTap={buttonInteraction.tap} className="menu-item" onClick={() => message.info('Wishlist coming soon!')}>
                    <div className="menu-left">
                        <HeartOutlined className="menu-icon" />
                        <span>Wishlist</span>
                    </div>
                    <span className="menu-count">12</span>
                </motion.div>
                <motion.div whileTap={buttonInteraction.tap} className="menu-item" onClick={() => message.info('Coming soon!')}>
                    <div className="menu-left">
                        <WalletOutlined className="menu-icon" />
                        <span>Payment Methods</span>
                    </div>
                </motion.div>
                <motion.div whileTap={buttonInteraction.tap} className="menu-item" onClick={() => setIsEditing(!isEditing)}>
                    <div className="menu-left">
                        <UserOutlined className="menu-icon" />
                        <span>Account Settings</span>
                    </div>
                </motion.div>
            </div>

            <div className="sidebar-footer">
                <motion.div whileTap={buttonInteraction.tap} className="menu-item" onClick={() => message.info('Help center')}>
                    <div className="menu-left">
                        <CustomerServiceOutlined className="menu-icon" />
                        <span>Help Center</span>
                    </div>
                </motion.div>
                <motion.div whileTap={buttonInteraction.tap} className="menu-item logout" onClick={handleLogout}>
                    <div className="menu-left">
                        <LogoutOutlined className="menu-icon" />
                        <span>Log Out</span>
                    </div>
                </motion.div>
            </div>
        </motion.div>
    );

    const renderDashboard = () => (
        <motion.div
            variants={revealUp}
            initial="hidden"
            animate="visible"
            className="account-settings-view"
        >
            <h1 className="view-title">Account Settings</h1>
            <div className="settings-card card-modern">
                <div className="settings-header">
                    <h3>Personal Information</h3>
                    <motion.div whileHover={buttonInteraction.hover} whileTap={buttonInteraction.tap}>
                        <Button type="link" onClick={() => setIsEditing(!isEditing)} className="green-link">
                            {isEditing ? 'Cancel' : 'Edit'}
                        </Button>
                    </motion.div>
                </div>
                <div className="settings-form">
                    <div className="form-row">
                        <div className="form-group">
                            <label>Full Name</label>
                            {isEditing ? (
                                <Input value={user.name} onChange={(e) => setUser({ ...user, name: e.target.value })} />
                            ) : (
                                <p>{user.name}</p>
                            )}
                        </div>
                        <div className="form-group">
                            <label>Email Address</label>
                            {isEditing ? (
                                <Input value={user.email} onChange={(e) => setUser({ ...user, email: e.target.value })} />
                            ) : (
                                <p>{user.email}</p>
                            )}
                        </div>
                    </div>
                    <div className="form-row">
                        <div className="form-group">
                            <label>Phone Number</label>
                            {isEditing ? (
                                <Input value={user.phone} onChange={(e) => setUser({ ...user, phone: e.target.value })} />
                            ) : (
                                <p>{user.phone}</p>
                            )}
                        </div>
                    </div>
                    {isEditing && (
                        <Button type="primary" className="btn-green mt-4" onClick={handleSaveProfile}>Save Changes</Button>
                    )}
                </div>
            </div>

            <div className="settings-card card-modern mt-6">
                <div className="settings-header">
                    <h3>Shipping Addresses</h3>
                    <Button type="link" className="green-link">Add New</Button>
                </div>
                <div className="address-item">
                    <EnvironmentOutlined className="address-icon" />
                    <div className="address-info">
                        <p className="address-label">Primary Address</p>
                        <p className="address-text">123 Sports Avenue, City Center, 560001</p>
                    </div>
                </div>
            </div>
        </motion.div>
    );

    const renderOrders = () => (
        <motion.div
            variants={revealUp}
            initial="hidden"
            animate="visible"
            className="orders-view"
        >
            <div className="view-header-flex">
                <h1 className="view-title">My Orders</h1>
                <div className="view-controls">
                    <Input prefix={<SearchOutlined />} placeholder="Search orders..." className="search-pill" />
                    <motion.div whileHover={buttonInteraction.hover} whileTap={buttonInteraction.tap}>
                        <Button icon={<SearchOutlined />} className="filter-btn">Filter</Button>
                    </motion.div>
                </div>
            </div>

            <motion.div
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                className="order-list-modern"
            >
                {bookings.length === 0 ? (
                    <motion.div variants={revealUp} className="empty-state-modern">
                        <HistoryOutlined />
                        <p>No orders yet</p>
                    </motion.div>
                ) : (
                    bookings.map((item: Booking, idx: number) => (
                        <motion.div
                            key={idx}
                            variants={revealUp}
                            whileHover={cardInteraction.hover}
                            whileTap={cardInteraction.tap}
                            className="order-block-modern card-modern"
                        >
                            <div className="order-header-modern">
                                <div className="order-id-group">
                                    <span className="order-label">Order ID:</span>
                                    <span className="order-id">#ORD-2024-{1278 - idx}</span>
                                </div>
                                <span className="order-date-modern">{item.date}</span>
                            </div>

                            <div className="order-items-preview">
                                <div className="thumbnail-group">
                                    <div className="item-thumbnail"><Avatar shape="square" size={60} icon={<CarOutlined />} /></div>
                                    <div className="item-thumbnail"><Avatar shape="square" size={60} icon={<WalletOutlined />} /></div>
                                    <div className="item-thumbnail"><Avatar shape="square" size={60} icon={<ProfileOutlined />} /></div>
                                </div>
                                <div className="order-summary-tags">
                                    <div className="status-tag tag-processing">Processing</div>
                                    <div className="order-info-mini">
                                        <span>3 items</span>
                                        <span className="price-bold">₹{item.amount}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="order-actions-modern">
                                <motion.div whileHover={buttonInteraction.hover} whileTap={buttonInteraction.tap}>
                                    <Button className="btn-track">Track Order</Button>
                                </motion.div>
                                <motion.div whileHover={buttonInteraction.hover} whileTap={buttonInteraction.tap}>
                                    <Button className="btn-details" onClick={() => openInvoice(item)}>View Details</Button>
                                </motion.div>
                            </div>
                        </motion.div>
                    ))
                )}
            </motion.div>
        </motion.div>
    );

    return (
        <div className="account-layout-wrapper">
            <div className="layout-container-modern">
                {renderSidebar()}
                <main className="layout-content">
                    <AnimatePresence mode="wait">
                        {view === 'dashboard' && renderDashboard()}
                        {view === 'bookings' && renderOrders()}
                        {view === 'payments' && renderOrders() /* Reusing orders view for payments map */}
                    </AnimatePresence>
                </main>
            </div>

            {selectedBooking && (
                <InvoiceModal
                    isOpen={isInvoiceOpen}
                    onClose={() => setIsInvoiceOpen(false)}
                    booking={selectedBooking}
                />
            )}
        </div>
    );
};

export default Profile;
