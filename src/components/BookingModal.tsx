import React, { useState, useEffect } from 'react';
import { Modal, Calendar, message, Row, Col } from 'antd';
import { CloseOutlined, LeftOutlined, RightOutlined, ArrowRightOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import { services, generateSlots } from '../data/mockData';
import type { Slot, Booking } from '../types';
import { saveBooking } from '../utils/storage';
import '../styles/BookingModal.css';

interface BookingModalProps {
    isOpen: boolean;
    onClose: () => void;
    serviceId: string | null;
}

const DATE_NOW = Date.now();

const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose, serviceId }) => {
    const [step, setStep] = useState(1); // 1: Select, 2: Summary, 3: Payment
    const [selectedDate, setSelectedDate] = useState<dayjs.Dayjs>(dayjs());
    const [slots, setSlots] = useState<Slot[]>([]);
    const [selectedSlots, setSelectedSlots] = useState<Slot[]>([]);
    const [paymentMethod, setPaymentMethod] = useState<string>('paypal');

    const service = services.find(s => s.id === serviceId);
    const totalAmount = selectedSlots.reduce((sum, s) => sum + s.price, 0);

    // Reset state when opening
    useEffect(() => {
        if (isOpen && service) {
            setStep(1);
            setSelectedDate(dayjs());
            setSlots(generateSlots(service.basePrice));
            setSelectedSlots([]);
        }
    }, [isOpen, service]);

    // Update slots when date changes
    useEffect(() => {
        if (service) {
            setSlots(generateSlots(service.basePrice));
            setSelectedSlots([]); // Clear selection on new date
        }
    }, [selectedDate, service]);

    const toggleSlot = (slot: Slot) => {
        if (slot.status === 'booked') return;

        const isSelected = selectedSlots.some(s => s.id === slot.id);
        if (isSelected) {
            setSelectedSlots(prev => prev.filter(s => s.id !== slot.id));
        } else {
            setSelectedSlots(prev => [...prev, slot]);
        }
    };

    const handleNext = () => {
        if (step === 1 && selectedSlots.length > 0) {
            setStep(2);
        } else if (step === 2) {
            setStep(3);
        } else if (step === 3) {
            // Processing Payment
            message.loading("Processing payment...", 1.5)
                .then(() => {
                    const storedUser = localStorage.getItem('user');
                    const user = storedUser ? JSON.parse(storedUser) : null;

                    const totalAmount = selectedSlots.reduce((sum, slot) => sum + slot.price, 0);
                    const advanceAmount = Math.ceil(totalAmount * 0.5);

                    const newBooking: Booking = {
                        id: `BK${Math.floor(DATE_NOW + Math.random() * 10000)}`, // Simple random ID
                        serviceId: service?.id || '',
                        serviceName: service?.name || '',
                        userId: user?.email || 'guest',
                        date: selectedDate.format('YYYY-MM-DD'),
                        timeSlot: selectedSlots.map(s => s.time).join(', '),
                        amount: totalAmount,
                        advanceAmount: advanceAmount,
                        advancePaid: true,
                        balanceDue: totalAmount - advanceAmount,
                        status: 'Confirmed',
                        userName: user?.name || user?.email?.split('@')[0] || 'Guest'
                    };
                    saveBooking(newBooking);
                    message.success("Booking Confirmed! Check My Bookings.");
                    onClose();
                });
        }
    };

    const handleBack = () => {
        if (step > 1) setStep(step - 1);
    };

    if (!service) return null;

    return (
        <Modal
            open={isOpen}
            onCancel={onClose}
            footer={null}
            width={500}
            className="booking-modal"
            destroyOnClose
            closeIcon={<CloseOutlined style={{ fontSize: '1.25rem', padding: '8px', background: '#f3f4f6', borderRadius: '50%' }} />}
        >
            {/* Header */}
            <div className="booking-modal-header">
                <h3 className="booking-modal-title">
                    {step === 1 ? `Book ${service.name}` : step === 2 ? 'Review Booking' : 'Payment Details'}
                </h3>
            </div>

            {/* Body */}
            <div className="booking-modal-body">
                {/* STEP 1: DATE & SLOT SELECTION */}
                {step === 1 && (
                    <div className="modal-step-container">
                        {/* Calendar */}
                        <div>
                            <h4 className="form-label mb-2">Select Date</h4>
                            <div className="modal-calendar-wrapper">
                                <Calendar
                                    fullscreen={false}
                                    value={selectedDate}
                                    onSelect={setSelectedDate}
                                    disabledDate={(current) => current && current < dayjs().startOf('day')}
                                    headerRender={({ value, onChange }) => {
                                        const current = value;
                                        return (
                                            <>
                                                <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', width: '100%', padding: '16px 8px', marginBottom: '8px' }}>
                                                    <button
                                                        onClick={() => onChange(current.clone().subtract(1, 'month'))}
                                                        className="w-10 h-10 flex items-center justify-center rounded-2xl bg-white text-gray-400 hover:text-gray-900 shadow-[0_4px_14px_0_rgba(0,0,0,0.08)] hover:shadow-lg transition-all border border-gray-100/50"
                                                    >
                                                        <LeftOutlined style={{ fontSize: '10px' }} />
                                                    </button>
                                                    <div className="text-lg font-bold text-gray-800 tracking-tight">
                                                        {current.format('MMMM YYYY')}
                                                    </div>
                                                    <button
                                                        onClick={() => onChange(current.clone().add(1, 'month'))}
                                                        className="w-10 h-10 flex items-center justify-center rounded-2xl bg-white text-gray-400 hover:text-gray-900 shadow-[0_4px_14px_0_rgba(0,0,0,0.08)] hover:shadow-lg transition-all border border-gray-100/50"
                                                    >
                                                        <RightOutlined style={{ fontSize: '10px' }} />
                                                    </button>
                                                </div>
                                                <div className="w-full h-[1px] bg-gray-100 mb-4 mx-0"></div>
                                            </>
                                        );
                                    }}
                                />
                            </div>
                        </div>

                        {/* Slots */}
                        <div>
                            <h4 className="form-label mb-3 ml-1">Available Slots</h4>
                            <div className="slots-scroll-container">
                                <Row gutter={[12, 12]}>
                                    {slots.map(slot => {
                                        const isSelected = selectedSlots.some(s => s.id === slot.id);
                                        const isBooked = slot.status === 'booked';
                                        return (
                                            <Col span={12} sm={8} key={slot.id}>
                                                <div
                                                    onClick={() => !isBooked && toggleSlot(slot)}
                                                    className={`slot-card-v2 ${isBooked ? 'disabled' : ''} ${isSelected ? 'selected' : ''}`}
                                                >
                                                    <div className="slot-time-text">{slot.time}</div>
                                                    {!isBooked && <div className="slot-price-pill">₹{slot.price}</div>}
                                                    {isBooked && <div className="slot-booked-text">Booked</div>}
                                                </div>
                                            </Col>
                                        );
                                    })}
                                </Row>
                            </div>
                        </div>
                    </div>
                )}

                {/* STEP 2: SUMMARY */}
                {step === 2 && selectedSlots.length > 0 && (
                    <div className="modal-step-container">
                        <div className="modal-summary-card">
                            <div className="modal-summary-row">
                                <span className="modal-summary-label">Service</span>
                                <span className="modal-summary-value">{service.name}</span>
                            </div>
                            <div className="modal-summary-row">
                                <span className="modal-summary-label">Date</span>
                                <span className="modal-summary-value">{selectedDate.format('ddd, D MMMM YYYY')}</span>
                            </div>
                            <div className="modal-summary-row">
                                <span className="modal-summary-label">Time Slots</span>
                                <div className="text-right flex flex-col gap-1">
                                    {selectedSlots.sort((a, b) => parseInt(a.id) - parseInt(b.id)).map(s => (
                                        <div key={s.id} className="modal-summary-value">{s.time}</div>
                                    ))}
                                </div>
                            </div>
                            <div className="modal-summary-row total">
                                <span className="modal-summary-label total">Total To Pay</span>
                                <span className="modal-summary-value total">
                                    ₹{selectedSlots.reduce((sum, slot) => sum + slot.price, 0)}
                                </span>
                            </div>
                            <div className="modal-summary-row advance text-brand-green font-bold text-sm pt-2 border-t border-dashed mt-2 border-gray-200">
                                <span>Advance amount (50%)</span>
                                <span>₹{Math.ceil(selectedSlots.reduce((sum, slot) => sum + slot.price, 0) * 0.5)}</span>
                            </div>
                        </div>
                    </div>
                )}

                {/* STEP 3: PAYMENT */}
                {step === 3 && selectedSlots.length > 0 && (
                    <div className="modal-step-container">
                        <h3 className="text-lg font-bold text-gray-900 mb-1">Select payment method</h3>
                        <p className="text-gray-500 mb-6 text-sm">Preferred method with secure transactions.</p>

                        <div className="payment-options-v3 flex flex-col gap-4 mb-4">
                            {[
                                { id: 'visa', label: 'Pay with Visa', icon: 'https://upload.wikimedia.org/wikipedia/commons/d/d6/Visa_2021.svg' },
                                { id: 'mastercard', label: 'Pay with Mastercard', icon: 'https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg' },
                                { id: 'paypal', label: 'Pay with PayPal', icon: 'https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg' },
                                { id: 'applepay', label: 'Pay with Apple Pay', icon: 'https://upload.wikimedia.org/wikipedia/commons/b/b0/Apple_Pay_logo.svg' },
                                { id: 'stripe', label: 'Pay with Stripe', icon: 'https://upload.wikimedia.org/wikipedia/commons/b/ba/Stripe_Logo%2C_revised_2016.svg' }
                            ].map((option) => (
                                <div
                                    key={option.id}
                                    className={`payment-card-v3 modal-variant ${paymentMethod === option.id ? 'selected' : ''}`}
                                    onClick={() => setPaymentMethod(option.id)}
                                >
                                    <div className="payment-logo-box">
                                        <img src={option.icon} alt={option.id} />
                                    </div>
                                    <span className="payment-text-v3 text-sm">{option.label}</span>
                                    {paymentMethod === option.id && (
                                        <div className="payment-check-v3 sm">
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                                <polyline points="20 6 9 17 4 12"></polyline>
                                            </svg>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>

                        <div className="payment-total flex-col items-center text-center gap-1">
                            <div className="payment-total-label">Total: ₹{totalAmount}</div>
                            <div className="payment-total-amount text-brand-green">Pay Advance: ₹{Math.ceil(totalAmount * 0.5)}</div>
                            <div className="text-[10px] text-gray-400 uppercase tracking-widest mt-1">Balance ₹{totalAmount - Math.ceil(totalAmount * 0.5)} at venue</div>
                        </div>
                    </div>
                )}
            </div>

            {/* Footer */}
            <div className="modal-footer">
                <button
                    className="btn-payment-back modal-footer-btn"
                    onClick={step > 1 ? handleBack : onClose}
                >
                    {step > 1 ? 'Go Back' : 'Close'}
                </button>
                <button
                    className="btn-payment-continue modal-footer-btn"
                    onClick={handleNext}
                    disabled={step === 1 && selectedSlots.length === 0}
                >
                    {step === 3 ? 'Continue' : (
                        <>
                            Proceed <ArrowRightOutlined style={{ fontSize: '14px' }} />
                        </>
                    )}
                </button>
            </div>
        </Modal>
    );
};

export default BookingModal;
