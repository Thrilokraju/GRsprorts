import React from 'react';
import { Row, Col, Button, Select, DatePicker } from 'antd';
import { DownloadOutlined, PrinterOutlined } from '@ant-design/icons';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import './AdminPages.css';

const { Option } = Select;
const { RangePicker } = DatePicker;

const data = [
    { name: 'Mon', revenue: 4000, bookings: 24 },
    { name: 'Tue', revenue: 3000, bookings: 18 },
    { name: 'Wed', revenue: 2000, bookings: 12 },
    { name: 'Thu', revenue: 2780, bookings: 19 },
    { name: 'Fri', revenue: 1890, bookings: 14 },
    { name: 'Sat', revenue: 2390, bookings: 21 },
    { name: 'Sun', revenue: 3490, bookings: 28 },
];

const Reports: React.FC = () => {
    return (
        <div>
            {/* Header */}
            <div className="admin-page-header flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="admin-page-title text-2xl">Reports & Analytics</h2>
                    <p className="admin-page-subtitle">Detailed insights into your business performance</p>
                </div>
                <div className="action-btns-row">
                    <Button icon={<PrinterOutlined />}>Print</Button>
                    <Button type="primary" icon={<DownloadOutlined />}>Download PDF</Button>
                </div>
            </div>

            {/* Filter Bar */}
            <div className="admin-filter-bar">
                <div className="flex gap-3 items-center">
                    <span className="text-gray-500 font-medium">Date Range:</span>
                    <RangePicker size="large" />
                </div>
                <div className="flex gap-3 items-center ml-auto">
                    <Select defaultValue="revenue" size="large" className="w-[180px]">
                        <Option value="revenue">Revenue Data</Option>
                        <Option value="bookings">Booking Volume</Option>
                        <Option value="occupancy">Occupancy Rate</Option>
                    </Select>
                </div>
            </div>

            <Row gutter={[24, 24]}>
                <Col xs={24} lg={16}>
                    <div className="admin-stat-card admin-chart-card">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="font-bold text-lg text-gray-800 m-0">Weekly Revenue</h3>
                        </div>
                        <div className="chart-container">
                            <ResponsiveContainer>
                                <BarChart data={data} barSize={40}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#6B7280' }} dy={10} />
                                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6B7280' }} />
                                    <Tooltip
                                        contentStyle={{ borderRadius: 8, border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                                        cursor={{ fill: '#F9FAFB' }}
                                    />
                                    <Legend />
                                    <Bar dataKey="revenue" name="Revenue (₹)" fill="#00A8FF" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </Col>

                <Col xs={24} lg={8}>
                    <div className="flex flex-col gap-6 h-full">
                        <div className="admin-stat-card justify-center">
                            <div className="stat-label">Total Revenue (This Week)</div>
                            <div className="stat-value text-green-600">₹19,550</div>
                            <div className="flex items-center gap-2 mt-2">
                                <span className="bg-green-100 text-green-700 px-2 py-0.5 rounded text-xs font-bold">+12%</span>
                                <span className="text-sm text-gray-400">vs last week</span>
                            </div>
                        </div>
                        <div className="admin-stat-card justify-center">
                            <div className="stat-label">Total Bookings</div>
                            <div className="stat-value text-blue-600">136</div>
                            <div className="text-sm text-gray-500 mt-2">Average 19 per day</div>
                        </div>
                        <div className="admin-stat-card justify-center">
                            <div className="stat-label">Top Service</div>
                            <div className="stat-value text-orange-500">Cricket</div>
                            <div className="text-sm text-gray-500 mt-2">45% of total bookings</div>
                        </div>
                    </div>
                </Col>
            </Row>
        </div>
    );
};

export default Reports;
