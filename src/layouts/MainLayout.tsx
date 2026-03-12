import React, { useState } from 'react';
import { Layout, Button, Drawer } from 'antd';
import {
    MenuOutlined,
    UserOutlined,
    TrophyFilled,
    PhoneFilled,
    LogoutOutlined,
    CloseOutlined
} from '@ant-design/icons';
import { Link, useNavigate } from 'react-router-dom';
import LoginModal from '../components/LoginModal';
import '../styles/Layout.css';

const { Header, Content, Footer } = Layout;

const MainLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [loginModalOpen, setLoginModalOpen] = useState(false);
    const navigate = useNavigate();

    // Check persistent login state OR path
    const isLoggedIn = localStorage.getItem('isAuthenticated') === 'true';

    const handleLogout = () => {
        localStorage.removeItem('isAuthenticated');
        navigate('/');
    };



    return (
        <Layout className="main-layout">
            <LoginModal
                isOpen={loginModalOpen}
                onClose={() => setLoginModalOpen(false)}
            />

            {/* Header */}
            <Header className="main-header">
                <div className="header-container">
                    {/* Logo */}
                    <Link to="/" className="header-logo">
                        <div className="logo-icon-box">
                            <TrophyFilled />
                        </div>
                        <span className="logo-text">
                            GR<span className="text-brand-blue">Sports</span>
                        </span>
                    </Link>

                    {/* Desktop Nav */}
                    <div className="desktop-nav">
                        <Link to="/" className="nav-link">Home</Link>
                        <Link to="/store" className="nav-link">Sports Items</Link>

                        {isLoggedIn ? (
                            <div className="user-actions">
                                <Link to="/app/my-bookings">
                                    <Button className="header-btn-secondary">
                                        My Bookings
                                    </Button>
                                </Link>
                                <div
                                    className="user-avatar-btn"
                                    title="Go to Profile"
                                    onClick={() => navigate('/app/profile')}
                                    style={{ cursor: 'pointer' }}
                                >
                                    <UserOutlined />
                                </div>
                            </div>
                        ) : (
                            <div className="user-actions">
                                <Button
                                    className="header-btn-secondary"
                                    onClick={() => setLoginModalOpen(true)}
                                >
                                    Login
                                </Button>
                                <Button
                                    type="primary"
                                    className="header-btn"
                                >
                                    <PhoneFilled /> Call Now
                                </Button>
                            </div>
                        )}
                    </div>

                    {/* Mobile Menu Toggle */}
                    <Button
                        type="text"
                        className="mobile-only-toggle text-2xl"
                        icon={<MenuOutlined />}
                        onClick={() => setMobileMenuOpen(true)}
                    />
                </div>
            </Header>

            {/* Mobile Drawer */}
            <Drawer
                title={<span style={{ fontSize: '1.2rem', fontWeight: 700 }}>Menu</span>}
                placement="right"
                onClose={() => setMobileMenuOpen(false)}
                open={mobileMenuOpen}
                width={280}
                className="mobile-menu-drawer"
                zIndex={2500}
                closeIcon={<CloseOutlined style={{ fontSize: '1.25rem', color: '#1f2937' }} />}
            >
                <div className="mobile-menu-container">
                    <Link to="/" onClick={() => setMobileMenuOpen(false)} className="mobile-nav-link">
                        Home
                    </Link>
                    <Link to="/store" onClick={() => setMobileMenuOpen(false)} className="mobile-nav-link">
                        Sports Items
                    </Link>

                    {isLoggedIn ? (
                        <>
                            <Link to="/app/profile" onClick={() => setMobileMenuOpen(false)} className="mobile-nav-link text-brand-blue">
                                Profile
                            </Link>
                            <Link to="/app/my-bookings" onClick={() => setMobileMenuOpen(false)} className="mobile-nav-link text-brand-blue">
                                My Bookings
                            </Link>
                            <div
                                onClick={() => { setMobileMenuOpen(false); handleLogout(); }}
                                className="mobile-nav-link text-red-500 cursor-pointer flex items-center gap-2 border-none mt-2"
                            >
                                <LogoutOutlined /> Logout
                            </div>
                        </>
                    ) : (
                        <span
                            onClick={() => {
                                setMobileMenuOpen(false);
                                setLoginModalOpen(true);
                            }}
                            className="mobile-nav-link text-brand-blue cursor-pointer"
                        >
                            Login
                        </span>
                    )}

                    <Button type="primary" block className="btn-pill btn-pill-primary mt-4">
                        Call Now
                    </Button>
                </div>
            </Drawer>

            {/* Content */}
            <Content className="pt-0">
                {children}
            </Content>

            {/* Footer */}
            <Footer className="main-footer">
                <div className="footer-container">
                    <div className="footer-grid">
                        <div>
                            <div className="flex items-center gap-2 mb-4">
                                <TrophyFilled className="text-brand-green text-xl" />
                                <h3 className="text-xl font-bold text-white m-0">GR Sports</h3>
                            </div>
                            <p className="text-gray-400">Your premier destination for sports and fitness bookings. World-class facilities just a click away.</p>
                        </div>
                        <div>
                            <h4 className="text-lg font-semibold mb-4 text-white">Contact Us</h4>
                            <p className="text-gray-400 mb-2"><PhoneFilled className="mr-2" /> +91 98765 43210</p>
                            <p className="text-gray-400">123 Sports Avenue, City Center</p>
                        </div>
                        <div>
                            <h4 className="text-lg font-semibold mb-4 text-white">Opening Hours</h4>
                            <p className="text-gray-400">Mon - Fri: 6:00 AM - 10:00 PM</p>
                            <p className="text-gray-400">Sat - Sun: 6:00 AM - 11:00 PM</p>
                        </div>
                    </div>
                </div>
                <div className="footer-bottom">
                    © 2024 GR Sports Complex. All rights reserved.
                </div>
            </Footer>
        </Layout>
    );
};

export default MainLayout;
