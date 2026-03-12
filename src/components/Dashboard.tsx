import React, { useState } from 'react';
import { Card, Button, Typography, Row, Col } from 'antd';
import { ArrowRightOutlined, UserOutlined } from '@ant-design/icons';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { currentUser, services } from '../data/mockData';
import BookingModal from './BookingModal';
import '../styles/Dashboard.css';

const { Title, Text, Paragraph } = Typography;

const Dashboard: React.FC = () => {
    const navigate = useNavigate();
    const [searchParams, setSearchParams] = useSearchParams();

    // State for Booking Modal
    const [bookingModalOpen, setBookingModalOpen] = useState(false);
    const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null);

    // Check for bookService query param
    React.useEffect(() => {
        const bookServiceId = searchParams.get('bookService');
        if (bookServiceId) {
            setSelectedServiceId(bookServiceId);
            setBookingModalOpen(true);
            setSearchParams({});
        }
    }, [searchParams, setSearchParams]);

    const handleBookClick = (id: string) => {
        setSelectedServiceId(id);
        setBookingModalOpen(true);
    };

    // Get user from localStorage or fallback to mock (though auth guard ensures we should have valid data in real scenario)
    const [user, setUser] = useState(currentUser);

    React.useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            try {
                setUser(JSON.parse(storedUser));
            } catch (e) {
                console.error("Failed to parse user data");
            }
        }
    }, []);

    return (
        <div className="dashboard-container">
            {/* Welcome Section */}
            <div className="welcome-card">
                <div className="user-info">
                    <div className="user-avatar-large">
                        <UserOutlined />
                    </div>
                    <div>
                        <Title level={3} className="welcome-title">Hello, {user.name}</Title>
                        <Text type="secondary" className="welcome-subtitle">Ready to play? Book your slot now!</Text>
                    </div>
                </div>
                <div className="action-buttons">
                    <Button
                        size="large"
                        className="btn-pill btn-pill-secondary"
                        onClick={() => navigate('/app/my-bookings')}
                    >
                        My Bookings
                    </Button>
                    <Button
                        type="primary"
                        size="large"
                        className="btn-pill btn-pill-primary"
                        onClick={() => navigate('/store')}
                    >
                        Buy Equipment
                    </Button>
                </div>
            </div>

            <div className="section-header">
                <Title level={3} className="section-title">Book a Game</Title>
                <span className="h-1 flex-1 bg-gray-100 rounded-full"></span>
            </div>

            <div>
                <Row gutter={[24, 24]} className="booking-grid">
                    {services.map((service) => (
                        <Col xs={24} sm={12} lg={8} key={service.id}>
                            <div className="h-full">
                                <Card
                                    bordered={false}
                                    className="service-card h-full"
                                >
                                    <div className="card-image-wrapper">
                                        <img
                                            alt={service.name}
                                            src={service.imageUrl}
                                            className="card-image"
                                        />
                                        <div className="category-badge">
                                            {service.category}
                                        </div>
                                    </div>
                                    <div className="card-content">
                                        <Title level={4} className="card-title">{service.name}</Title>
                                        <Paragraph type="secondary" className="mb-4 flex-1 line-clamp-2">
                                            {service.description}
                                        </Paragraph>
                                        <div className="card-footer">
                                            <Text className="price-tag">From ₹{service.basePrice}/hr</Text>
                                            <Button
                                                className="btn-pill btn-pill-primary"
                                                onClick={() => handleBookClick(service.id)}
                                            >
                                                Book Now <ArrowRightOutlined />
                                            </Button>
                                        </div>
                                    </div>
                                </Card>
                            </div>
                        </Col>
                    ))}
                </Row>
            </div>

            {/* Booking Modal */}
            <BookingModal
                isOpen={bookingModalOpen}
                onClose={() => setBookingModalOpen(false)}
                serviceId={selectedServiceId}
            />
        </div>
    );
};

export default Dashboard;
