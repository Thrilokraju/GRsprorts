import React, { useEffect } from 'react';
import { Row, Col, Button } from 'antd';
import {
    CalendarOutlined,
    ArrowUpOutlined,
    FileTextOutlined,
    ShoppingOutlined
} from '@ant-design/icons';
import {
    LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell, AreaChart, Area, BarChart, Bar,
} from 'recharts';
import { getBookings } from '../../utils/storage';
import './AdminPages.css';


const chartOrderData = [
    { name: 'Sunday', value: 300 },
    { name: 'Monday', value: 456 },
    { name: 'Tuesday', value: 350 },
    { name: 'Wednesday', value: 410 },
    { name: 'Thursday', value: 380 },
    { name: 'Friday', value: 490 },
    { name: 'Saturday', value: 420 },
];

const totalRevenueData = [
    { name: 'Jan', '2020': 15, '2021': 45 },
    { name: 'Feb', '2020': 35, '2021': 50 },
    { name: 'Mar', '2020': 20, '2021': 40 },
    { name: 'Apr', '2020': 25, '2021': 55 },
    { name: 'May', '2020': 30, '2021': 35 },
    { name: 'Jun', '2020': 40, '2021': 50 },
    { name: 'Jul', '2020': 35, '2021': 45 },
    { name: 'Aug', '2020': 45, '2021': 30 },
    { name: 'Sep', '2020': 40, '2021': 20 },
    { name: 'Oct', '2020': 30, '2021': 35 },
    { name: 'Nov', '2020': 35, '2021': 50 },
    { name: 'Des', '2020': 40, '2021': 55 },
];

const customerMapData = [
    { name: 'Sun', value: 60 },
    { name: 'Mon', value: 80 },
    { name: 'Tue', value: 40 },
    { name: 'Wed', value: 70 },
    { name: 'Thu', value: 60 },
    { name: 'Fri', value: 30 },
    { name: 'Sat', value: 60 },
];


const AdminDashboard: React.FC = () => {
    const [stats, setStats] = React.useState({
        totalBookings: 0,
        confirmed: 0,
        cancelled: 0,
        revenue: 0,
        growth: 0
    });

    useEffect(() => {
        const data = getBookings();
        const total = data.length;
        const confirmed = data.filter(b => b.status === 'Confirmed' || b.status === 'Completed').length;
        const cancelled = data.filter(b => b.status === 'Cancelled').length;
        const revenue = data.reduce((sum, b) => b.status !== 'Cancelled' ? sum + b.amount : sum, 0);

        setStats({
            totalBookings: total,
            confirmed,
            cancelled,
            revenue,
            growth: 12 // Keep static for now or calculate if date data exists
        });
    }, []);

    return (
        <div>
            {/* Page Header */}
            <div className="admin-page-header">
                <div>
                    <h2 className="admin-page-title">Dashboard</h2>
                    <p className="admin-page-subtitle">Overview of your business performance</p>
                </div>
                <div className="filter-period-btn">
                    <div className="filter-icon-box">
                        <CalendarOutlined />
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', textAlign: 'left' }}>
                        <div className="filter-text-label">Filter Period</div>
                        <div className="filter-text-value">All Time</div>
                    </div>
                    <ArrowUpOutlined className="rotate-180 text-gray-400 text-xs" />
                </div>
            </div>

            {/* Single Unified Grid */}
            <Row gutter={[24, 24]}>
                {/* Stats Cards */}
                <Col xs={24} sm={12} lg={6}>
                    <div className="admin-stat-card stat-card-sedap">
                        <div className="icon-circle-lg icon-bg-blue">
                            <FileTextOutlined />
                        </div>
                        <div className="stat-content-wrapper">
                            <div className="stat-value-lg">{stats.totalBookings}</div>
                            <div className="stat-label mb-2">Total Bookings</div>
                            <div className="stat-trend-row text-green-500">
                                <span className="trend-bubble trend-green"><ArrowUpOutlined /></span>
                                +{stats.confirmed} Active
                            </div>
                        </div>
                    </div>
                </Col>

                <Col xs={24} sm={12} lg={6}>
                    <div className="admin-stat-card stat-card-sedap">
                        <div className="icon-circle-lg icon-bg-green">
                            <ShoppingOutlined />
                        </div>
                        <div className="stat-content-wrapper">
                            <div className="stat-value-lg">{stats.confirmed}</div>
                            <div className="stat-label mb-2">Confirmed</div>
                            <div className="stat-trend-row text-green-500">
                                <span className="trend-bubble trend-green"><ArrowUpOutlined /></span>
                                High fulfillment
                            </div>
                        </div>
                    </div>
                </Col>

                <Col xs={24} sm={12} lg={6}>
                    <div className="admin-stat-card stat-card-sedap">
                        <div className="icon-circle-lg icon-bg-red">
                            <FileTextOutlined />
                        </div>
                        <div className="stat-content-wrapper">
                            <div className="stat-value-lg">{stats.cancelled}</div>
                            <div className="stat-label mb-2">Cancelled</div>
                            <div className="stat-trend-row text-red-500">
                                <span className="trend-bubble trend-red rotate-180"><ArrowUpOutlined /></span>
                                Needs attention
                            </div>
                        </div>
                    </div>
                </Col>

                <Col xs={24} sm={12} lg={6}>
                    <div className="admin-stat-card stat-card-sedap">
                        <div className="icon-circle-lg icon-bg-orange">
                            <ShoppingOutlined />
                        </div>
                        <div className="stat-content-wrapper">
                            <div className="stat-value-lg">₹{stats.revenue.toLocaleString()}</div>
                            <div className="stat-label mb-2">Total Revenue</div>
                            <div className="stat-trend-row text-green-500">
                                <span className="trend-bubble trend-green"><ArrowUpOutlined /></span>
                                Strong performance
                            </div>
                        </div>
                    </div>
                </Col>

                {/* Charts Row 1 */}
                <Col xs={24} lg={12}>
                    <div className="admin-stat-card admin-chart-card h-full min-h-[300px]">
                        <div className="chart-card-header">
                            <h3 className="chart-title">Pie Chart</h3>
                            <div className="chart-controls">
                                <div className="legend-item">
                                    <div className="legend-dot-box"></div> Chart
                                </div>
                                <div className="legend-item">
                                    <div className="legend-dot-fill-red"></div> Show Value
                                </div>
                                <div className="text-gray-400 rotate-90 ml-1">...</div>
                            </div>
                        </div>
                        <div className="donut-row">
                            <div className="donut-wrapper">
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie data={[{ value: 81 }, { value: 19 }]} innerRadius={25} outerRadius={35} dataKey="value" startAngle={90} endAngle={-270}>
                                            <Cell fill="#FF5B5B" />
                                            <Cell fill="#FFEaea" />
                                        </Pie>
                                    </PieChart>
                                </ResponsiveContainer>
                                <div className="donut-label-value">81%</div>
                                <div className="donut-label-text">Total Order</div>
                            </div>

                            <div className="donut-wrapper">
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie data={[{ value: 22 }, { value: 78 }]} innerRadius={25} outerRadius={35} dataKey="value" startAngle={90} endAngle={-270}>
                                            <Cell fill="#00D084" />
                                            <Cell fill="#E6FFFA" />
                                        </Pie>
                                    </PieChart>
                                </ResponsiveContainer>
                                <div className="donut-label-value">22%</div>
                                <div className="donut-label-text">Customer Growth</div>
                            </div>

                            <div className="donut-wrapper">
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie data={[{ value: 62 }, { value: 38 }]} innerRadius={25} outerRadius={35} dataKey="value" startAngle={90} endAngle={-270}>
                                            <Cell fill="#3B82F6" />
                                            <Cell fill="#EFF6FF" />
                                        </Pie>
                                    </PieChart>
                                </ResponsiveContainer>
                                <div className="donut-label-value">62%</div>
                                <div className="donut-label-text">Total Revenue</div>
                            </div>
                        </div>
                    </div>
                </Col>

                <Col xs={24} lg={12}>
                    <div className="admin-stat-card admin-chart-card h-full min-h-[300px]">
                        <div className="chart-card-header">
                            <div>
                                <h3 className="chart-title">Chart Order</h3>
                                <p className="text-gray-400 text-xs m-0 mt-1">Monthly order trends and volume</p>
                            </div>
                            <Button className="save-report-btn">
                                <ArrowUpOutlined className="rotate-180" /> Save Report
                            </Button>
                        </div>
                        <div style={{ width: '100%', height: 200 }} className="w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={chartOrderData}>
                                    <defs>
                                        <linearGradient id="colorOrder" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 12 }} />
                                    <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                                    <Area type="monotone" dataKey="value" stroke="#3B82F6" strokeWidth={3} fillOpacity={1} fill="url(#colorOrder)" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </Col>

                {/* Charts Row 2 */}
                <Col xs={24} lg={16}>
                    <div className="admin-stat-card admin-chart-card min-h-[340px]">
                        <div className="chart-card-header">
                            <h3 className="chart-title">Total Revenue</h3>
                            <div className="flex gap-4">
                                <div className="flex items-center gap-1 text-xs text-gray-500">
                                    <div className="w-2 h-2 rounded-full bg-blue-500"></div> 2020
                                </div>
                                <div className="flex items-center gap-1 text-xs text-gray-500">
                                    <div className="w-2 h-2 rounded-full bg-red-500"></div> 2021
                                </div>
                            </div>
                        </div>
                        <div style={{ width: '100%', height: 240 }} className="chart-container w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={totalRevenueData}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#6B7280' }} dy={10} />
                                    <YAxis
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fill: '#6B7280' }}
                                        tickFormatter={(value) => `$${value}k`}
                                    />
                                    <Tooltip
                                        contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}
                                    />
                                    <Line type="monotone" dataKey="2020" stroke="#3B82F6" strokeWidth={3} dot={false} activeDot={{ r: 6 }} />
                                    <Line type="monotone" dataKey="2021" stroke="#EF4444" strokeWidth={3} dot={false} activeDot={{ r: 6 }} />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </Col>

                <Col xs={24} lg={8}>
                    <div className="admin-stat-card admin-chart-card min-h-[340px]">
                        <div className="chart-card-header">
                            <h3 className="chart-title">Customer Map</h3>
                            <div className="border border-gray-200 rounded p-1 px-2 text-xs text-gray-500 cursor-pointer flex items-center gap-1">
                                Weekly <ArrowUpOutlined className="rotate-180 text-[10px]" />
                            </div>
                        </div>

                        <div style={{ width: '100%', height: 240 }} className="w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={customerMapData} barSize={10} margin={{ top: 20 }}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} horizontal={true} stroke="#E5E7EB" />
                                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 12 }} dy={5} minTickGap={10} />
                                    <Tooltip cursor={{ fill: 'transparent' }} contentStyle={{ borderRadius: '8px', border: 'none' }} />
                                    <Bar dataKey="value" radius={[5, 5, 0, 0]}>
                                        {customerMapData.map((_, index) => (
                                            <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#FF5B5B' : '#FFD02C'} />
                                        ))}
                                    </Bar>
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </Col>
            </Row>
        </div>
    );
};

export default AdminDashboard;
