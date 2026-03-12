import React from 'react';
import { Button, Row, Col, Tag } from 'antd';
import { EditOutlined, SettingOutlined, UsergroupAddOutlined, PlusOutlined } from '@ant-design/icons';
import './AdminPages.css';

const servicesData = [
    { id: 1, name: 'Box Cricket', image: 'https://images.unsplash.com/photo-1531415074968-0ff4d2203e85?w=500&q=80', status: 'Active', capacity: '20 Players', price: '₹1200/hr' },
    { id: 2, name: 'Badminton', image: 'https://images.unsplash.com/photo-1626224583764-847890e05851?w=500&q=80', status: 'Active', capacity: '4 Players', price: '₹500/hr' },
    { id: 3, name: 'Swimming Pool', image: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?w=500&q=80', status: 'Maintenance', capacity: '15 Persons', price: '₹300/hr' },
    { id: 4, name: 'Snooker', image: 'https://images.unsplash.com/photo-1543789397-f5844855d045?w=500&q=80', status: 'Active', capacity: '2 Players', price: '₹400/hr' },
];

const Services: React.FC = () => {
    return (
        <div>
            {/* Page Header */}
            <div className="admin-page-header">
                <div>
                    <h2 className="admin-page-title">Services</h2>
                    <p className="admin-page-subtitle">Manage service details, pricing, and rules</p>
                </div>
                <div className="action-btns-row">
                    <Button type="primary" icon={<PlusOutlined />}>Add Service</Button>
                    <Button icon={<SettingOutlined />}>Configure</Button>
                </div>
            </div>

            {/* Services Grid */}
            <Row gutter={[24, 24]}>
                {servicesData.map(service => (
                    <Col xs={24} sm={12} lg={8} xl={6} key={service.id}>
                        <div className="admin-stat-card p-0 overflow-hidden hover:shadow-lg transition-shadow duration-300">
                            {/* Card Image Area */}
                            <div className="h-48 bg-gray-200 bg-cover bg-center relative" style={{ backgroundImage: `url(${service.image})` }}>
                                <div className="absolute top-3 right-3">
                                    <Tag
                                        color={service.status === 'Active' ? 'success' : 'warning'}
                                        className="status-tag shadow-sm border-0"
                                    >
                                        {service.status.toUpperCase()}
                                    </Tag>
                                </div>
                            </div>

                            {/* Card Content */}
                            <div className="p-5">
                                <div className="mb-4">
                                    <h3 className="text-lg font-bold text-gray-800 m-0 leading-tight">{service.name}</h3>
                                </div>

                                <div className="space-y-3 mb-6">
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="text-gray-500 flex items-center gap-1">
                                            <UsergroupAddOutlined /> Capacity
                                        </span>
                                        <span className="font-semibold text-gray-700">{service.capacity}</span>
                                    </div>
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="text-gray-500">Price Rate</span>
                                        <span className="font-bold text-blue-600 text-base">{service.price}</span>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-3 pt-4 border-t border-gray-100">
                                    <Button size="middle" icon={<EditOutlined />}>Edit</Button>
                                    <Button size="middle" icon={<SettingOutlined />}>Rules</Button>
                                </div>
                            </div>
                        </div>
                    </Col>
                ))}
            </Row>
        </div>
    );
};

export default Services;
