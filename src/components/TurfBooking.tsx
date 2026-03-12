import React, { useState, useEffect } from 'react';
import { Button, Card, Col, DatePicker, Row, Select, TimePicker, Typography, message } from 'antd';
import { ShoppingCartOutlined, PlusOutlined, MinusOutlined, DeleteOutlined, CloseOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';

dayjs.extend(customParseFormat);
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import { services } from '../data/mockData';

import '../styles/TurfBooking.css';

const { Title, Text } = Typography;
const { Option } = Select;

interface CartItem {
    id: string;
    sport: string;
    date: string;
    startTime: string;
    duration: number;
    court: string;
    price: number;
}

interface TurfBookingProps {
    isModal?: boolean;
    serviceId?: string;
    propDate?: string;
    propTime?: string;
    propDuration?: number;
    onClose?: () => void;
}

const TurfBooking: React.FC<TurfBookingProps> = ({ isModal, serviceId: propServiceId, propDate, propTime, propDuration, onClose }) => {
    // If used as component, use propServiceId. If route, use params.
    const { serviceId: paramServiceId } = useParams();
    const serviceId = propServiceId || paramServiceId;

    const navigate = useNavigate();
    const location = useLocation();

    // Find service from mock data, or default if not found/generic
    const service = services.find(s => s.id === serviceId);

    const [duration, setDuration] = useState(propDuration || 1);
    const [date, setDate] = useState<dayjs.Dayjs | null>(dayjs());
    const [startTime, setStartTime] = useState<dayjs.Dayjs | null>(dayjs().hour(9).minute(0));
    const [sport, setSport] = useState<string>('');
    const [court, setCourt] = useState<string | null>(null);

    // Initialize state from props (Modal mode) or navigation state (Route mode)
    useEffect(() => {
        // Priority to props
        if (propDate) setDate(dayjs(propDate));
        if (propTime) {
            const timePart = propTime.split(' - ')[0];
            setStartTime(dayjs(timePart, 'h:mm A'));
        }

        // Fallback to location state
        if (!propDate && !propTime && location.state) {
            const { date: initialDate, time: initialTime } = location.state;
            if (initialDate) setDate(dayjs(initialDate));
            if (initialTime) {
                const timePart = initialTime.split(' - ')[0];
                setStartTime(dayjs(timePart, 'h:mm A'));
            }
        }
    }, [propDate, propTime, location.state]);

    // Initialize sport based on service Name or ID
    useEffect(() => {
        if (service) {
            setSport(service.name);
        }
    }, [service]);


    const [cartItems, setCartItems] = useState<CartItem[]>([]);

    if (!service && serviceId !== 'box-cricket') {
        // handle case where ID might be special or invalid
    }

    const handleAddToCart = () => {
        if (!date || !startTime || !court) {
            message.error("Please select all fields");
            return;
        }

        const pricePerHour = service ? service.basePrice : 800;
        const totalPrice = pricePerHour * duration;

        const newItem: CartItem = {
            id: Date.now().toString(),
            sport: sport || (service?.name || "Sport"),
            date: date.format('YYYY-MM-DD'),
            startTime: startTime.format('h:mm A'),
            duration,
            court,
            price: totalPrice
        };

        setCartItems([newItem]);
        message.success('Added to cart successfully!');
    };

    const handlePayNow = () => {
        message.success("Payment Successful! Booking Confirmed.");
        navigate('/app/my-bookings');
    };

    const removeItem = (id: string) => {
        setCartItems(prev => prev.filter(item => item.id !== id));
    };

    const totalAmount = cartItems.reduce((sum, item) => sum + item.price, 0);

    return (
        <div className={`turf-booking-container relative ${isModal ? 'p-0' : 'p-4 md:p-8'}`}>
            {/* Close Button for Modal */}
            {isModal && (
                <Button
                    type="text"
                    icon={<CloseOutlined className="text-gray-500 text-lg" />}
                    onClick={onClose}
                    className="absolute top-3 right-3 z-50 rounded-full hover:bg-gray-100"
                />
            )}
            <Row gutter={[{ xs: 16, sm: 16, md: 24, lg: 24 }, { xs: 16, sm: 16, md: 24, lg: 24 }]}>
                {/* Left Column - Booking Form */}
                <Col xs={24} lg={12}>
                    <Card className="booking-form-card" bordered={false}>
                        <div className="p-6 pb-0">
                            <Title level={4} className="turf-title-main">GR Sports Complex</Title>
                            <Text type="secondary" className="turf-subtitle">{service ? service.name : "Sports Arena"}</Text>
                        </div>

                        <div className="karma-banner mt-4">
                            Earn 3 karma points on every booking!
                        </div>

                        <div className="form-grid">
                            <div className="form-item">
                                <label>Sports</label>
                                <Select
                                    value={sport}
                                    onChange={setSport}
                                    size="large"
                                    className="w-full"
                                    disabled={!!service} // If came from specific service, lock it? Or allow change? User said "for all cards... implement one". 
                                // Usually if I click "Swimming", I expect Swimming.
                                >
                                    {service ? (
                                        <Option value={service.name}>{service.name}</Option>
                                    ) : (
                                        <>
                                            <Option value="Football">⚽ Football</Option>
                                            <Option value="Cricket">🏏 Cricket</Option>
                                        </>
                                    )}
                                </Select>
                            </div>

                            <div className="form-item">
                                <label>Date</label>
                                <DatePicker
                                    className="w-full"
                                    size="large"
                                    format="YYYY-MM-DD"
                                    value={date}
                                    onChange={setDate}
                                    allowClear={false}
                                />
                            </div>

                            <div className="form-item">
                                <label>Start Time</label>
                                <TimePicker
                                    className="w-full"
                                    size="large"
                                    use12Hours
                                    format="h:mm A"
                                    value={startTime}
                                    onChange={setStartTime}
                                    allowClear={false}
                                />
                            </div>

                            <div className="form-item">
                                <label>Duration</label>
                                <div className="duration-control">
                                    <Button
                                        shape="circle"
                                        icon={<MinusOutlined />}
                                        onClick={() => setDuration(prev => Math.max(1, prev - 1))}
                                        className="duration-btn bg-gray-100 border-none"
                                    />
                                    <span className="duration-text flex-1 text-center font-medium">{duration} Hr</span>
                                    <Button
                                        shape="circle"
                                        icon={<PlusOutlined className="text-white" />}
                                        type="primary"
                                        onClick={() => setDuration(prev => prev + 1)}
                                        className="duration-btn bg-green-500 border-none hover:bg-green-600"
                                    />
                                </div>
                            </div>

                            <div className="form-item">
                                <label>Court</label>
                                <Select
                                    placeholder="--Select Court--"
                                    size="large"
                                    className="w-full"
                                    value={court}
                                    onChange={setCourt}
                                >
                                    <Option value="Court 1">Court 1</Option>
                                    <Option value="Court 2">Court 2</Option>
                                    <Option value="Court 3">Court 3</Option>
                                </Select>
                            </div>

                            <Button
                                type="primary"
                                block
                                size="large"
                                className={`add-cart-btn h-12 mt-4 border-none font-medium ${cartItems.length > 0 ? 'bg-green-500 hover:bg-green-600 text-white' : 'bg-gray-100 text-gray-400 hover:bg-gray-200'}`}
                                onClick={handleAddToCart}
                            >
                                {cartItems.length > 0 ? "Add Another Slot" : "Add To Cart"}
                            </Button>
                        </div>
                    </Card>
                </Col>

                {/* Right Column - Cart */}
                <Col xs={24} lg={12}>
                    <Card className={`cart-card h-full ${cartItems.length === 0 ? 'flex items-center justify-center min-h-[400px]' : ''}`} bordered={false}>
                        {cartItems.length === 0 ? (
                            <div className="text-center">
                                <ShoppingCartOutlined className="text-6xl text-gray-300 mb-4" />
                                <Title level={4} className="text-gray-500 font-normal">Cart Is Empty</Title>
                            </div>
                        ) : (
                            <div className="flex flex-col h-full">
                                <div className="flex items-center gap-2 mb-6 border-b pb-4">
                                    <ShoppingCartOutlined className="text-2xl text-brand-blue" />
                                    <Title level={4} className="m-0">Your Cart ({cartItems.length})</Title>
                                </div>

                                <div className="cart-items flex-1 overflow-y-auto pr-2 custom-scrollbar">
                                    {cartItems.map((item) => (
                                        <div key={item.id} className="relative mb-6 pb-6 border-b border-gray-100 last:border-0">
                                            <Button
                                                type="text"
                                                icon={<DeleteOutlined />}
                                                className="absolute top-0 right-0 text-gray-400 hover:text-red-500 p-0 h-auto"
                                                onClick={() => removeItem(item.id)}
                                            />

                                            <div className="pr-8">
                                                <div className="font-medium text-gray-900 text-lg mb-1">{item.sport}</div>

                                                <div className="text-gray-500 text-base mb-2">
                                                    {dayjs(item.date).format('YYYY-MM-DD')} | {item.startTime}
                                                </div>

                                                <div className="flex items-center gap-2 text-sm text-gray-400 mb-2">
                                                    <span>Duration: {item.duration} Hr</span>
                                                    <span>•</span>
                                                    <span>{item.court}</span>
                                                </div>

                                                <div className="text-xl font-bold text-brand-blue">
                                                    ₹{item.price}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className="mt-auto pt-4 border-t">
                                    <div className="flex justify-between items-center mb-6">
                                        <span className="text-gray-500 text-lg font-medium">Total Amount</span>
                                        <span className="text-2xl font-bold text-gray-900">₹{totalAmount}</span>
                                    </div>

                                    <Button
                                        type="primary"
                                        block
                                        size="large"
                                        className="bg-brand-blue h-14 rounded-xl text-xl font-bold shadow-lg hover:shadow-xl hover:scale-[1.01] transition-all"
                                        onClick={handlePayNow}
                                    >
                                        Pay Now
                                    </Button>
                                    <div className="text-center mt-3 text-xs text-green-600 font-medium bg-green-50 py-1 rounded">
                                        You will earn {cartItems.length * 3} Karma Points!
                                    </div>
                                </div>
                            </div>
                        )}
                    </Card>
                </Col>
            </Row>
        </div>
    );
};

export default TurfBooking;
