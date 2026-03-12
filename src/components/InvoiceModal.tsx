import React from 'react';
import { Modal } from 'antd';
import { PrinterOutlined, CloseOutlined } from '@ant-design/icons';
import type { Booking } from '../types';
import dayjs from 'dayjs';
import '../styles/InvoiceModal.css';

interface InvoiceModalProps {
    isOpen: boolean;
    onClose: () => void;
    booking: Booking | null;
}

const InvoiceModal: React.FC<InvoiceModalProps> = ({ isOpen, onClose, booking }) => {
    if (!booking) return null;

    const handlePrint = () => {
        window.print();
    };

    return (
        <Modal
            open={isOpen}
            onCancel={onClose}
            width={380}
            centered
            className="invoice-modal"
            closeIcon={<CloseOutlined style={{ fontSize: '16px' }} />}
            footer={
                <div className="invoice-footer-actions">
                    <button className="invoice-btn invoice-btn-secondary" onClick={onClose}>
                        Close
                    </button>
                    <button className="invoice-btn invoice-btn-primary" onClick={handlePrint}>
                        <PrinterOutlined /> Print Invoice
                    </button>
                </div>
            }
        >
            <div className="invoice-body">
                <div className="invoice-modal-header">
                    <h2 className="invoice-brand">GR Sports</h2>
                    <span className="invoice-subtitle">Premium Sports Facility</span>
                </div>

                <div className="invoice-row">
                    <span className="invoice-label">Invoice ID</span>
                    <span className="invoice-value">#{booking.id}</span>
                </div>

                <div className="invoice-row">
                    <span className="invoice-label">Date Generated</span>
                    <span className="invoice-value">{dayjs().format('DD MMM YYYY, hh:mm A')}</span>
                </div>

                <div className="invoice-details-box">
                    <div className="invoice-detail-row">
                        <span className="invoice-label">Service</span>
                        <span className="invoice-value">{booking.serviceName}</span>
                    </div>
                    <div className="invoice-detail-row">
                        <span className="invoice-label">Booking Date</span>
                        <span className="invoice-value">{dayjs(booking.date).format('DD MMM YYYY')}</span>
                    </div>
                    <div className="invoice-detail-row">
                        <span className="invoice-label">Time Slot</span>
                        <div className="invoice-value invoice-value-multiline">
                            {booking.timeSlot.split(',').map((slot, index) => (
                                <div key={index} className="invoice-time-slot-line">
                                    {slot.trim()}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="invoice-total-box">
                    <div className="invoice-total-detail-row">
                        <span className="invoice-total-label">Total Amount</span>
                        <span className="invoice-total-amount">₹{booking.amount}</span>
                    </div>
                    <div className="invoice-total-detail-row success">
                        <span className="invoice-total-label">Advance Paid</span>
                        <span className="invoice-total-amount">₹{booking.advanceAmount}</span>
                    </div>
                    <div className="invoice-total-detail-row pending border-t border-dashed mt-2 pt-2">
                        <span className="invoice-total-label">Balance Due</span>
                        <span className="invoice-total-amount">₹{booking.balanceDue}</span>
                    </div>
                </div>

                <div className="invoice-footer-message">
                    Thank you for booking with us!<br />
                    This is a computer generated receipt.
                </div>
            </div>
        </Modal>
    );
};

export default InvoiceModal;
