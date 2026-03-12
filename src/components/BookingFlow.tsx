import React, { useState, useEffect } from 'react';
import { Button, message } from 'antd';
import {
    LeftOutlined,
    ClockCircleOutlined,
    CalendarOutlined,
    SafetyCertificateOutlined
} from '@ant-design/icons';
import { useParams, useNavigate } from 'react-router-dom';
import { services, generateSlots } from '../data/mockData';
import type { Slot, Booking } from '../types';
import '../styles/BookingFlow.css';
import { saveBooking } from '../utils/storage';

const BookingFlow: React.FC = () => {
    const { serviceId } = useParams();
    const navigate = useNavigate();
    const [currentStep, setCurrentStep] = useState(1);
    const [selectedSlots, setSelectedSlots] = useState<Slot[]>([]);
    const [paymentMethod, setPaymentMethod] = useState<string>('paypal');
    const [slots, setSlots] = useState<Slot[]>([]);

    const service = services.find(s => s.id === serviceId);

    useEffect(() => {
        if (!service) {
            navigate('/app/dashboard');
            return;
        }
        setSlots(generateSlots(service.basePrice));
    }, [service, navigate]);

    const handleSlotClick = (slot: Slot) => {
        if (slot.status === 'booked') return;
        const isSelected = selectedSlots.find(s => s.id === slot.id);
        if (isSelected) {
            setSelectedSlots(prev => prev.filter(s => s.id !== slot.id));
        } else {
            setSelectedSlots(prev => [...prev, slot]);
        }
    };

    const handleNext = () => {
        if (currentStep < 3) setCurrentStep(currentStep + 1);
        else handlePayment();
    };

    const handleBack = () => {
        if (currentStep > 1) setCurrentStep(currentStep - 1);
        else navigate('/app/dashboard');
    };

    const handlePayment = () => {
        message.loading("Processing payment...", 1.5).then(() => {
            const storedUser = localStorage.getItem('user');
            const user = storedUser ? JSON.parse(storedUser) : null;

            const totalAmount = selectedSlots.reduce((sum, s) => sum + s.price, 0);
            const advanceAmount = Math.ceil(totalAmount * 0.5); // 50% advance

            const newBooking: Booking = {
                id: `BK${Math.floor(Date.now() + Math.random() * 10000)}`,
                serviceId: service?.id || '',
                serviceName: service?.name || '',
                userId: user?.email || 'guest',
                date: new Date().toISOString().split('T')[0],
                timeSlot: selectedSlots.map(s => s.time).join(', '),
                amount: totalAmount,
                advanceAmount: advanceAmount,
                advancePaid: true,
                balanceDue: totalAmount - advanceAmount,
                status: 'Confirmed',
                userName: user?.name || user?.email?.split('@')[0] || 'Guest'
            };

            saveBooking(newBooking);
            message.success("Booking confirmed successfully!");
            navigate('/app/my-bookings');
        });
    };

    if (!service) return null;

    const totalAmount = selectedSlots.reduce((sum, s) => sum + s.price, 0);

    return (
        <div className="booking-flow-container flex flex-col h-screen bg-white">
            {/* Minimal Header */}
            <header className="px-4 py-3 border-b flex items-center justify-between bg-white sticky top-0 z-50">
                <Button icon={<LeftOutlined />} type="text" onClick={handleBack} className="text-gray-600" />
                <div className="flex flex-col items-center">
                    <span className="text-[10px] uppercase tracking-widest text-gray-400 font-bold mb-0.5">Booking Step {currentStep}/3</span>
                    <span className="text-sm font-bold text-gray-900">{service.name}</span>
                </div>
                <div className="w-8"></div> {/* Spacer */}
            </header>

            {/* Progress Bar */}
            <div className="h-1 w-full bg-gray-100">
                <div
                    className="h-full bg-brand-green transition-all duration-500 ease-out"
                    style={{ width: `${(currentStep / 3) * 100}%` }}
                ></div>
            </div>

            {/* Body Content */}
            <main className="flex-1 overflow-hidden relative bg-gray-50">
                {/* STEP 1: DATE & SLOT SELECTION */}
                {currentStep === 1 && (
                    <div className="booking-content h-full p-4 md:p-8 overflow-y-auto">
                        <div className="step-content-wrapper">
                            <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8">
                                {/* Left: Selection */}
                                <div className="lg:col-span-8">
                                    <div className="selection-card border-none">
                                        <div className="flex items-center justify-between mb-6">
                                            <h2 className="section-title-v2 m-0">Select Time</h2>
                                            <div className="date-display">
                                                <CalendarOutlined className="mr-2" /> Today
                                            </div>
                                        </div>

                                        <div className="slots-section">
                                            <div className="slots-legend mb-4">
                                                <div className="flex items-center gap-2">
                                                    <div className="w-3 h-3 rounded-full bg-blue-100 border border-blue-200"></div>
                                                    <span className="text-xs text-gray-500">Available</span>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                                                    <span className="text-xs text-gray-500 font-bold">Selected</span>
                                                </div>
                                                <div className="flex items-center gap-2 opacity-50">
                                                    <div className="w-3 h-3 rounded-full bg-gray-200"></div>
                                                    <span className="text-xs text-gray-500">Booked</span>
                                                </div>
                                            </div>

                                            <div className="slots-grid">
                                                {slots.map(slot => {
                                                    const isBooked = slot.status === 'booked';
                                                    const isSelected = selectedSlots.find(s => s.id === slot.id);
                                                    return (
                                                        <div
                                                            key={slot.id}
                                                            onClick={() => handleSlotClick(slot)}
                                                            className={`slot-card ${isBooked ? 'booked' : isSelected ? 'selected-slot' : 'available'}`}
                                                        >
                                                            <div className="slot-info">
                                                                <div className="slot-time">
                                                                    <ClockCircleOutlined className="mr-2 opacity-40" />
                                                                    {slot.time}
                                                                </div>
                                                            </div>
                                                            <div className="slot-price">₹{slot.price}</div>
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Right: Sidebar */}
                                <div className="lg:col-span-4">
                                    <div className="checkout-sidebar">
                                        <div className="price-summary-card">
                                            <h3 className="card-title-v2">Summary</h3>
                                            <div className="summary-list">
                                                {selectedSlots.length === 0 ? (
                                                    <div className="empty-summary text-center py-6">
                                                        <ClockCircleOutlined className="text-3xl text-gray-200 mb-2" />
                                                        <p className="text-gray-400 text-sm m-0">No slots selected</p>
                                                    </div>
                                                ) : (
                                                    selectedSlots.map(s => (
                                                        <div key={s.id} className="summary-item">
                                                            <span>{s.time}</span>
                                                            <span className="font-bold">₹{s.price}</span>
                                                        </div>
                                                    ))
                                                )}
                                            </div>
                                            <div className="divider"></div>
                                            <div className="total-row flex justify-between items-center py-2">
                                                <span className="total-label">Total Amount</span>
                                                <h3 className="total-value m-0">₹{totalAmount}</h3>
                                            </div>
                                            <Button
                                                type="primary"
                                                block
                                                size="large"
                                                onClick={handleNext}
                                                disabled={selectedSlots.length === 0}
                                                className="btn-pill btn-pill-primary h-12 mt-4"
                                            >
                                                {selectedSlots.length === 0 ? 'Select a Slot' : 'Proceed to Pay'}
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* STEP 2: SUMMARY & PAYMENT */}
                {currentStep === 2 && (
                    <div className="booking-content h-full p-4 md:p-8 overflow-y-auto">
                        <div className="max-w-2xl mx-auto">
                            <h1 className="text-2xl font-bold text-gray-900 mb-1">Select payment method</h1>
                            <p className="text-gray-500 mb-8 font-medium">Preferred method with secure transactions.</p>

                            <div className="payment-options-v3 flex flex-col gap-4 mb-8">
                                {[
                                    { id: 'visa', label: 'Pay with Visa', icon: 'https://upload.wikimedia.org/wikipedia/commons/d/d6/Visa_2021.svg' },
                                    { id: 'mastercard', label: 'Pay with Mastercard', icon: 'https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg' },
                                    { id: 'paypal', label: 'Pay with PayPal', icon: 'https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg' },
                                    { id: 'applepay', label: 'Pay with Apple Pay', icon: 'https://upload.wikimedia.org/wikipedia/commons/b/b0/Apple_Pay_logo.svg' },
                                    { id: 'stripe', label: 'Pay with Stripe', icon: 'https://upload.wikimedia.org/wikipedia/commons/b/ba/Stripe_Logo%2C_revised_2016.svg' }
                                ].map((option) => (
                                    <div
                                        key={option.id}
                                        className={`payment-card-v3 ${paymentMethod === option.id ? 'selected' : ''}`}
                                        onClick={() => setPaymentMethod(option.id)}
                                    >
                                        <div className="payment-logo-box">
                                            <img src={option.icon} alt={option.id} />
                                        </div>
                                        <span className="payment-text-v3">{option.label}</span>
                                        {paymentMethod === option.id && (
                                            <div className="payment-check-v3">
                                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                                    <polyline points="20 6 9 17 4 12"></polyline>
                                                </svg>
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>

                            <div className="payment-summary text-center my-6 bg-white p-6 rounded-2xl border border-dashed">
                                <div className="text-gray-500 text-sm mb-1">Total Amount: ₹{totalAmount}</div>
                                <div className="text-2xl font-bold text-gray-900">Advance to Pay: <span className="text-brand-green">₹{Math.ceil(totalAmount * 0.5)}</span></div>
                                <div className="text-[10px] text-gray-400 mt-2 uppercase tracking-wider">Remaining balance will be collected at the venue</div>
                            </div>

                            <div className="security-note">
                                <SafetyCertificateOutlined className="text-brand-green mr-2" />
                                Your payment is secured with 256-bit encryption
                            </div>

                            <div className="mt-8 flex flex-col gap-3">
                                <Button type="primary" size="large" onClick={handleNext} className="btn-payment-continue">Continue</Button>
                                <Button size="large" onClick={handleBack} className="btn-payment-back">Go Back</Button>
                            </div>
                        </div>
                    </div>
                )}

                {/* STEP 3: FINAL CONFIRMATION (Handled by handlePayment) */}
            </main>
        </div>
    );
};

export default BookingFlow;
