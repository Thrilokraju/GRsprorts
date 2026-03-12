import React, { useState } from 'react';
import { Button, Card, Col, Row, Typography, Tag } from 'antd';
import { ArrowRightOutlined, StarFilled, ThunderboltFilled, UserOutlined, TrophyOutlined, EnvironmentOutlined, TeamOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { services } from '../data/mockData';
import LoginModal from './LoginModal';
import BookingModal from './BookingModal';
import '../styles/Landing.css';

const { Title, Paragraph, Text } = Typography;

const Landing: React.FC = () => {
    const navigate = useNavigate();
    const [bookingModalOpen, setBookingModalOpen] = useState(false);
    const [loginModalOpen, setLoginModalOpen] = useState(false);
    const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null);


    return (
        <div className="landing-container">
            <LoginModal
                isOpen={loginModalOpen}
                onClose={() => setLoginModalOpen(false)}
            />
            <BookingModal
                isOpen={bookingModalOpen}
                onClose={() => setBookingModalOpen(false)}
                serviceId={selectedServiceId}
            />

            {/* Hero Section */}
            <section className="landing-section">
                {/* Background Shapes */}
                <div className="hero-shapes-blue"></div>
                <div className="hero-shapes-orange"></div>

                <div className="landing-section-content">
                    <div>
                        <Row gutter={[48, 48]} align="middle">
                            {/* Text Content - Left Column */}
                            <Col xs={24} lg={12} className="text-center lg:text-left">
                                <div className="hero-badge">
                                    <StarFilled className="text-brand-orange" />
                                    <span>Premium Sports Complex</span>
                                </div>

                                <div>
                                    <Title className="hero-title">
                                        Book Your <br className="hidden lg:block" />
                                        <span className="text-gradient">
                                            Winning Moment
                                        </span> Today
                                    </Title>
                                </div>

                                <div>
                                    <Paragraph className="hero-subtitle">
                                        Join the city's premier sports community. Access world-class grounds for Cricket, Badminton, Swimming, and more with instant online booking.
                                    </Paragraph>
                                </div>

                                <div className="hero-cta-group">
                                    <Button
                                        type="primary"
                                        size="large"
                                        className="btn-pill btn-pill-primary"
                                        onClick={() => {
                                            const isLoggedIn = localStorage.getItem('isAuthenticated') === 'true';
                                            if (isLoggedIn) {
                                                navigate('/app/dashboard');
                                            } else {
                                                setLoginModalOpen(true);
                                            }
                                        }}
                                    >
                                        {localStorage.getItem('isAuthenticated') === 'true' ? 'Go to Dashboard' : 'Login to Book'} <ArrowRightOutlined />
                                    </Button>
                                    <Button
                                        size="large"
                                        className="btn-pill btn-pill-secondary"
                                        onClick={() => {
                                            const element = document.getElementById('services');
                                            element?.scrollIntoView({ behavior: 'smooth' });
                                        }}
                                    >
                                        Explore Facilities
                                    </Button>
                                </div>
                            </Col>

                            <Col xs={24} lg={12} className="flex justify-center lg:justify-end">
                                <div className="hero-image-wrapper">
                                    <img
                                        src="https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=1000&q=80"
                                        alt="Sports Complex"
                                        className="hero-image"
                                    />
                                    {/* Floating Badge */}
                                    <div className="hero-float-card animate-bounce-slow">
                                        <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-brand-green shrink-0">
                                            <ThunderboltFilled className="text-xl" />
                                        </div>
                                        <div className="text-left">
                                            <div className="font-bold text-gray-900 leading-tight text-sm">Fast Booking</div>
                                            <div className="text-xs text-gray-500">Instant Confirmation</div>
                                        </div>
                                    </div>
                                </div>

                                {/* Decorative Elements */}
                                <div className="hero-decor-dot-orange"></div>
                                <div className="hero-decor-dot-blue"></div>
                            </Col>
                        </Row>
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section id="services" className="landing-section-content">
                <div className="services-header">
                    <Title level={2} className="services-title">Our Premium Services</Title>
                    <Paragraph type="secondary" className="services-desc">
                        Choose from our wide range of professional standard courts and grounds.
                        Maintained daily for your best performance.
                    </Paragraph>
                </div>

                <div>
                    <Row gutter={[32, 32]}>
                        {services.map((service) => (
                            <Col xs={24} sm={12} md={8} key={service.id}>
                                <div className="h-full">
                                    <Card
                                        hoverable
                                        className="h-full border-none shadow-md transition-all duration-300 flex flex-col landing-service-card"
                                        cover={
                                            <div className="service-card-cover group">
                                                <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-20 transition-opacity z-10" />
                                                <img
                                                    alt={service.name}
                                                    src={service.imageUrl}
                                                    className="service-card-img"
                                                />
                                                <Tag color={service.category === 'outdoor' ? 'green' : service.category === 'indoor' ? 'blue' : 'cyan'} className="service-card-tag">
                                                    {service.category}
                                                </Tag>
                                            </div>
                                        }
                                    >
                                        <div className="flex-1 flex flex-col">
                                            <div className="flex justify-between items-start mb-2">
                                                <Title level={4} className="!mb-0">{service.name}</Title>
                                                <Text className="service-price">₹{service.basePrice}<span className="text-xs font-normal text-gray-400">/hr</span></Text>
                                            </div>
                                            <Paragraph type="secondary" className="text-sm mb-4 line-clamp-3 flex-1">
                                                {service.description}
                                            </Paragraph>
                                        </div>

                                        {service.id === 'kids-coaching' ? (
                                            <Button
                                                disabled
                                                block
                                                size="large"
                                                className="mt-auto h-[48px] rounded-full font-medium text-gray-400 border border-gray-200 bg-gray-50 shadow-sm disabled:bg-gray-50 disabled:text-gray-400 disabled:border-gray-200 flex items-center justify-center"
                                                style={{ borderRadius: '9999px' }}
                                            >
                                                Coming Soon
                                            </Button>
                                        ) : (
                                            <Button
                                                type="primary"
                                                block
                                                size="large"
                                                className="mt-auto btn-pill btn-pill-primary h-12 text-base shadow-md shadow-green-100"
                                                style={{ backgroundColor: '#00D084', borderColor: '#00D084' }}
                                                onClick={() => {
                                                    const isLoggedIn = localStorage.getItem('isAuthenticated') === 'true';
                                                    if (isLoggedIn) {
                                                        setSelectedServiceId(service.id);
                                                        setBookingModalOpen(true);
                                                    } else {
                                                        setLoginModalOpen(true);
                                                    }
                                                }}
                                            >
                                                Book Now
                                            </Button>
                                        )}
                                    </Card>
                                </div>
                            </Col>
                        ))}
                    </Row>
                </div>
            </section>

            {/* Stats/Trust Section */}
            <section className="stats-section">
                <div className="landing-section-content">
                    <div className="stats-grid">
                        {[
                            { label: 'Happy Players', value: '5000+', icon: <UserOutlined /> },
                            { label: 'Bookings Done', value: '12k+', icon: <TrophyOutlined /> },
                            { label: 'Courts', value: '15+', icon: <EnvironmentOutlined /> },
                            { label: 'Coaches', value: '25+', icon: <TeamOutlined /> }
                        ].map((stat, idx) => (
                            <div key={idx} className="stat-card">
                                <div className="stat-icon">{stat.icon}</div>
                                <div>
                                    <Title level={2} className="stats-value">{stat.value}</Title>
                                    <Text type="secondary" className="font-medium stats-label">{stat.label}</Text>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Landing;
