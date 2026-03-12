import React from 'react';
import { Table, Input, DatePicker, Select, Space, Button, Tooltip, Tag, Avatar } from 'antd';
import { SearchOutlined, EyeOutlined, CheckCircleOutlined, CloseCircleOutlined, ExportOutlined, PlusOutlined } from '@ant-design/icons';
import { getBookings } from '../../utils/storage';
import type { Booking, BookingStatus } from '../../types';
import './AdminPages.css';

const { RangePicker } = DatePicker;
const { Option } = Select;

const BookingsManager: React.FC = () => {
    const [bookings, setBookings] = React.useState<Booking[]>([]);

    React.useEffect(() => {
        setBookings(getBookings());
    }, []);

    const columns = [
        {
            title: 'ID',
            dataIndex: 'id',
            key: 'id',
            render: (text: string) => <span className="font-mono text-xs font-bold text-gray-500 bg-gray-100 px-2 py-1 rounded">{text}</span>
        },
        {
            title: 'User',
            dataIndex: 'userName',
            key: 'userName',
            render: (text: string | undefined, record: Booking) => {
                const displayName = text || record.userId || 'Guest';
                return (
                    <div className="flex items-center gap-3">
                        <Avatar className="bg-blue-100 text-blue-500">{displayName.charAt(0).toUpperCase()}</Avatar>
                        <span className="font-semibold text-gray-700">{displayName}</span>
                    </div>
                );
            }
        },
        {
            title: 'Service',
            dataIndex: 'serviceName',
            key: 'serviceName',
            render: (text: string) => <span className="font-medium text-gray-800">{text}</span>
        },
        {
            title: 'Date & Time',
            key: 'datetime',
            render: (_: any, record: any) => (
                <div className="flex flex-col">
                    <span className="font-semibold text-sm text-gray-700">{record.date}</span>
                    <span className="text-gray-400 text-xs">{record.timeSlot}</span>
                </div>
            )
        },
        {
            title: 'Payment',
            key: 'payment',
            render: (_: any, record: Booking) => (
                <div className="flex flex-col">
                    <div className="flex items-center gap-1">
                        <span className="font-bold text-gray-800">₹{record.amount.toLocaleString()}</span>
                        {record.advancePaid && <Tag color="green" className="text-[10px] m-0 px-1 py-0 leading-tight">ADV PAID</Tag>}
                    </div>
                    <span className="text-red-500 text-xs font-semibold mt-0.5">Balance: ₹{record.balanceDue.toLocaleString()}</span>
                </div>
            )
        },
        {
            title: 'Status',
            key: 'status',
            dataIndex: 'status',
            render: (status: BookingStatus) => {
                let color = 'default';
                if (status === 'Confirmed') color = 'success';
                if (status === 'Pending') color = 'warning';
                if (status === 'Cancelled') color = 'error';
                return (
                    <Tag color={color} className="status-tag">
                        {status.toUpperCase()}
                    </Tag>
                );
            },
        },
        {
            title: 'Actions',
            key: 'action',
            render: (_: any) => (
                <Space size="small">
                    <Tooltip title="View Details">
                        <Button type="text" shape="circle" icon={<EyeOutlined />} className="text-gray-500 hover:text-blue-500 hover:bg-blue-50" />
                    </Tooltip>
                    <Tooltip title="Approve">
                        <Button type="text" shape="circle" icon={<CheckCircleOutlined />} className="text-gray-400 hover:text-green-500 hover:bg-green-50" />
                    </Tooltip>
                    <Tooltip title="Reject">
                        <Button type="text" shape="circle" icon={<CloseCircleOutlined />} className="text-gray-400 hover:text-red-500 hover:bg-red-50" />
                    </Tooltip>
                </Space>
            ),
        },
    ];

    return (
        <div>
            {/* Page Header */}
            <div className="admin-page-header">
                <div>
                    <h2 className="admin-page-title">Bookings</h2>
                    <p className="admin-page-subtitle">Manage customer bookings and reservations</p>
                </div>
                <div className="action-btns-row">
                    <Button icon={<ExportOutlined />}>Export CSV</Button>
                    <Button type="primary" icon={<PlusOutlined />}>Add Booking</Button>
                </div>
            </div>

            {/* Filter Bar */}
            <div className="admin-filter-bar">
                <div className="filter-group flex-1">
                    <Input
                        prefix={<SearchOutlined className="text-gray-400" />}
                        placeholder="Search by ID, User, or Service"
                        size="middle"
                        style={{ maxWidth: 320 }}
                    />
                </div>
                <div className="filter-group">
                    <Select defaultValue="all" style={{ width: 140 }}>
                        <Option value="all">All Status</Option>
                        <Option value="confirmed">Confirmed</Option>
                        <Option value="pending">Pending</Option>
                        <Option value="cancelled">Cancelled</Option>
                    </Select>
                    <RangePicker style={{ width: 240 }} />
                </div>
            </div>

            {/* Table */}
            <div className="admin-table-card">
                <Table
                    columns={columns}
                    dataSource={bookings}
                    pagination={{ pageSize: 10 }}
                    rowKey="id"
                />
            </div>
        </div>
    );
};

export default BookingsManager;
