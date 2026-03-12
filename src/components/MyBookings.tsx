import React from 'react';
import { Table, Tag, Typography, Button } from 'antd';
import { getBookings } from '../utils/storage';
import type { Booking, BookingStatus } from '../types';
import { DownloadOutlined, LeftOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import InvoiceModal from './InvoiceModal';
import '../styles/MyBookings.css'; // Import custom styles

const { Title, Text } = Typography;

const MyBookings: React.FC = () => {
    const navigate = useNavigate();
    const [bookings, setBookings] = React.useState<Booking[]>([]);
    const [selectedBooking, setSelectedBooking] = React.useState<Booking | null>(null);
    const [isInvoiceOpen, setIsInvoiceOpen] = React.useState(false);



    React.useEffect(() => {
        // 1. Get Logged-in User
        const storedUser = localStorage.getItem('user');
        let userEmail = '';

        if (storedUser) {
            try {
                const parsed = JSON.parse(storedUser);

                userEmail = parsed.email;
            } catch (e) {
                console.error("Error parsing user", e);
            }
        }

        // 2. Fetch & STRICTLY Filter Bookings
        const allBookings = getBookings();

        if (!userEmail) {
            setBookings([]); // No user = No bookings
            return;
        }

        const myBookings = allBookings.filter(b => b.userId === userEmail);

        setBookings(myBookings);
    }, []);

    const handleViewInvoice = (booking: Booking) => {
        setSelectedBooking(booking);
        setIsInvoiceOpen(true);
    };

    const columns = [
        {
            title: 'Booking ID',
            dataIndex: 'id',
            key: 'id',
            render: (text: string) => <Text type="secondary">{text}</Text>,
            onCell: () => ({ 'data-label': 'Booking ID' } as React.HTMLAttributes<HTMLElement>),
        },
        {
            title: 'Service',
            dataIndex: 'serviceName',
            key: 'serviceName',
            render: (text: string) => <Text strong>{text}</Text>,
            onCell: () => ({ 'data-label': 'Service' } as React.HTMLAttributes<HTMLElement>),
        },
        {
            title: 'Date',
            dataIndex: 'date',
            key: 'date',
            onCell: () => ({ 'data-label': 'Date' } as React.HTMLAttributes<HTMLElement>),
        },
        {
            title: 'Time Slot',
            dataIndex: 'timeSlot',
            key: 'timeSlot',
            onCell: () => ({ 'data-label': 'Time Slot' } as React.HTMLAttributes<HTMLElement>),
        },
        {
            title: 'Total',
            dataIndex: 'amount',
            key: 'amount',
            render: (amount: number) => <Text>₹{amount}</Text>,
            onCell: () => ({ 'data-label': 'Total' } as React.HTMLAttributes<HTMLElement>),
        },
        {
            title: 'Paid (Adv)',
            dataIndex: 'advanceAmount',
            key: 'advanceAmount',
            render: (amt: number) => <Text className="text-brand-green font-bold">₹{amt}</Text>,
            onCell: () => ({ 'data-label': 'Paid' } as React.HTMLAttributes<HTMLElement>),
        },
        {
            title: 'Balance',
            dataIndex: 'balanceDue',
            key: 'balanceDue',
            render: (amt: number) => <Text type="danger">₹{amt}</Text>,
            onCell: () => ({ 'data-label': 'Balance' } as React.HTMLAttributes<HTMLElement>),
        },
        {
            title: 'Status',
            dataIndex: 'status',
            key: 'status',
            render: (status: BookingStatus) => {
                let color = 'default';
                if (status === 'Confirmed') color = 'green';
                if (status === 'Pending') color = 'orange';
                if (status === 'Cancelled') color = 'red';
                if (status === 'Completed') color = 'blue';

                return (
                    <Tag color={color} key={status} className="status-tag">
                        {status.toUpperCase()}
                    </Tag>
                );
            },
            onCell: () => ({ 'data-label': 'Status' } as React.HTMLAttributes<HTMLElement>),
        },
        {
            title: 'Action',
            key: 'action',
            render: (_: any, record: Booking) => (
                <Button
                    type="link"
                    icon={<DownloadOutlined />}
                    onClick={() => handleViewInvoice(record)}
                >
                    Invoice
                </Button>
            ),
            onCell: () => ({ 'data-label': 'Action' } as React.HTMLAttributes<HTMLElement>),
        },
    ];

    return (
        <div
            className="my-bookings-container"
        >
            <div className="flex items-center gap-2 mb-6">
                <Button
                    icon={<LeftOutlined />}
                    onClick={() => navigate('/app/dashboard')}
                    type="text"
                    className="text-gray-600 font-medium"
                >
                    Back
                </Button>
                <Title level={2} className="!mb-0">My Bookings</Title>
            </div>

            <div className="bookings-table-wrapper">
                <Table
                    columns={columns}
                    dataSource={bookings}
                    rowKey="id"
                    pagination={{ pageSize: 10 }}
                    className="ant-table-rounded"
                />
            </div>

            <InvoiceModal
                isOpen={isInvoiceOpen}
                onClose={() => setIsInvoiceOpen(false)}
                booking={selectedBooking}
            />
        </div>
    );
};

export default MyBookings;
