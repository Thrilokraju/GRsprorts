import React, { useState } from 'react';
import { Select, Row, Col, message, Button, DatePicker, Tag } from 'antd';
import { generateSlots } from '../../data/mockData';
import type { Slot } from '../../types';
import { LeftOutlined, RightOutlined, SettingOutlined, CalendarOutlined, FilterOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import './AdminPages.css';

const { Option } = Select;

const SlotsManager: React.FC = () => {
    const [selectedService, setSelectedService] = useState('box-cricket');
    const [selectedDate, setSelectedDate] = useState(dayjs());
    const [slots, setSlots] = useState<Slot[]>(generateSlots(500));

    const handleStatusChange = (id: string, newStatus: Slot['status']) => {
        setSlots(slots.map(s => s.id === id ? { ...s, status: newStatus } : s));
        message.success('Status updated');
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'available': return 'success';
            case 'booked': return 'error';
            case 'peak': return 'warning';
            case 'maintenance': return 'default';
            default: return 'default';
        }
    };

    return (
        <div>
            {/* Page Header */}
            <div className="admin-page-header">
                <div>
                    <h2 className="admin-page-title">Slot Management</h2>
                    <p className="admin-page-subtitle">Manage daily schedules and pricing</p>
                </div>
                <div className="action-btns-row">
                    <Button icon={<SettingOutlined />} className="hidden sm:inline-flex">Settings</Button>
                    <Button type="primary" icon={<CalendarOutlined />}>Bulk Update</Button>
                </div>
            </div>

            {/* Filter Bar */}
            <div className="admin-filter-bar">
                <div className="filter-group">
                    <div className="flex items-center gap-2">
                        <FilterOutlined className="text-gray-400" />
                        <span className="font-medium text-gray-600 hidden sm:inline">Service:</span>
                        <Select
                            value={selectedService}
                            style={{ width: 180 }}
                            onChange={setSelectedService}
                        >
                            <Option value="box-cricket">Box Cricket</Option>
                            <Option value="badminton">Badminton</Option>
                            <Option value="swimming">Swimming Pool</Option>
                            <Option value="snooker">Snooker</Option>
                        </Select>
                    </div>
                </div>

                <div className="filter-group">
                    <Button icon={<LeftOutlined />} onClick={() => setSelectedDate(selectedDate.subtract(1, 'day'))} />
                    <DatePicker
                        value={selectedDate}
                        onChange={(date) => date && setSelectedDate(date)}
                        allowClear={false}
                        style={{ width: 140 }}
                        format="ddd, D MMM"
                    />
                    <Button icon={<RightOutlined />} onClick={() => setSelectedDate(selectedDate.add(1, 'day'))} />
                    <Button className="hidden sm:inline-block">Today</Button>
                </div>
            </div>

            {/* Legend - Compact Tag Row */}
            <div className="flex flex-wrap gap-2 mb-6 px-1">
                <Tag color="success">AVAILABLE</Tag>
                <Tag color="error">BOOKED</Tag>
                <Tag color="warning">PEAK</Tag>
                <Tag color="default">MAINTENANCE</Tag>
            </div>

            {/* Slots Grid */}
            <Row gutter={[16, 16]}>
                {slots.map(slot => (
                    <Col xs={24} sm={12} md={8} lg={6} xl={6} key={slot.id}>
                        <div className="admin-stat-card p-0 overflow-hidden relative group hover:border-blue-300 transition-colors">
                            {/* Card Header: Tag */}
                            <div className="p-4 pb-2 flex justify-between items-start">
                                <Tag color={getStatusColor(slot.status)} className="m-0 font-bold border-0">
                                    {slot.status.toUpperCase()}
                                </Tag>
                            </div>

                            {/* Card Body: Time & Price */}
                            <div className="px-4 pb-4">
                                <h3 className="text-xl font-bold text-gray-800 m-0 mb-1">{slot.time}</h3>
                                <div className="text-gray-500 font-medium text-sm">
                                    Price: <span className="text-gray-900 font-bold">₹{slot.price}</span>
                                </div>
                            </div>

                            {/* Card Footer: Action */}
                            <div className="mt-auto bg-gray-50 p-3 border-t border-gray-100">
                                <Select
                                    value={slot.status}
                                    onChange={(val) => handleStatusChange(slot.id, val)}
                                    className="w-full bg-white"
                                    size="middle"
                                    variant="outlined"
                                    popupMatchSelectWidth={false}
                                >
                                    <Option value="available">Set Available</Option>
                                    <Option value="booked">Set Booked</Option>
                                    <Option value="peak">Set Peak</Option>
                                    <Option value="maintenance">Set Maintenance</Option>
                                </Select>
                            </div>
                        </div>
                    </Col>
                ))}
            </Row>
        </div>
    );
};

export default SlotsManager;
