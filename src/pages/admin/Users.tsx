import React from 'react';
import { Table, Button, Tag, Avatar, Input, Select, Space } from 'antd';
import { UserOutlined, MailOutlined, PhoneOutlined, SafetyCertificateOutlined, ExportOutlined, SearchOutlined, PlusOutlined } from '@ant-design/icons';
import './AdminPages.css';

const { Option } = Select;

const Users: React.FC = () => {
    const columns = [
        {
            title: 'User',
            dataIndex: 'name',
            key: 'name',
            render: (text: string) => (
                <div className="flex items-center gap-3">
                    <Avatar
                        style={{ backgroundColor: '#E0F2FE', color: '#0284C7' }}
                        icon={<UserOutlined />}
                        size="large"
                    />
                    <div>
                        <div className="font-semibold text-gray-800">{text}</div>
                        <div className="text-xs text-gray-500 font-mono">ID: #USR-{Math.floor(Math.random() * 1000)}</div>
                    </div>
                </div>
            )
        },
        {
            title: 'Contact',
            key: 'contact',
            render: (_: any, record: any) => (
                <div className="flex flex-col gap-1 text-sm">
                    <span className="flex items-center gap-2 text-gray-600"><MailOutlined className="text-gray-400" /> {record.email}</span>
                    <span className="flex items-center gap-2 text-gray-600"><PhoneOutlined className="text-gray-400" /> {record.phone}</span>
                </div>
            )
        },
        {
            title: 'Role',
            dataIndex: 'role',
            key: 'role',
            render: (role: string) => (
                <Tag
                    icon={<SafetyCertificateOutlined />}
                    color={role === 'Admin' ? 'geekblue' : 'default'}
                    className="status-tag"
                >
                    {role.toUpperCase()}
                </Tag>
            )
        },
        {
            title: 'Status',
            dataIndex: 'status',
            key: 'status',
            render: (status: string) => (
                <Tag color={status === 'Active' ? 'success' : 'error'} className="status-tag">
                    {status.toUpperCase()}
                </Tag>
            )
        },
        {
            title: 'Actions',
            key: 'actions',
            render: () => (
                <Space>
                    <Button type="link" size="small">View</Button>
                    <Button type="link" size="small" danger>Block</Button>
                </Space>
            ),
        }
    ];

    const data = [
        { key: '1', name: 'Rahul Sharma', email: 'rahul@example.com', phone: '+91 98765 43210', role: 'Customer', status: 'Active' },
        { key: '2', name: 'Priya Singh', email: 'priya@example.com', phone: '+91 98765 43211', role: 'Customer', status: 'Active' },
        { key: '3', name: 'Amit Kumar', email: 'amit@admin.com', phone: '+91 98765 43212', role: 'Admin', status: 'Active' },
        { key: '4', name: 'Sneha Gupta', email: 'sneha@example.com', phone: '+91 98765 43213', role: 'Customer', status: 'Inactive' },
    ];

    return (
        <div>
            {/* Page Header */}
            <div className="admin-page-header">
                <div>
                    <h2 className="admin-page-title">User Management</h2>
                    <p className="admin-page-subtitle">Manage system users, roles, and permissions</p>
                </div>
                <div className="action-btns-row w-full md:w-auto justify-end">
                    <Button className="rounded-full h-10 px-6 font-medium">
                        <ExportOutlined /> Export CSV
                    </Button>
                    <Button type="primary" className="rounded-full h-10 px-6 font-medium bg-blue-500 hover:bg-blue-600 border-none">
                        <PlusOutlined /> Add User
                    </Button>
                </div>
            </div>

            {/* Content Card */}
            <div className="admin-content-card">
                {/* Actions Bar */}
                <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
                    <Input
                        placeholder="Search users by name, email, or phone..."
                        prefix={<SearchOutlined className="text-gray-400" />}
                        className="w-full md:w-80 rounded-full h-10 border-gray-200 bg-gray-50 hover:bg-white focus:bg-white transition-all"
                    />
                </div>

                {/* Filters */}
                <div className="flex gap-4 mb-6">
                    <Select defaultValue="all" className="w-32" bordered={false}>
                        <Option value="all">All Roles</Option>
                        <Option value="admin">Admin</Option>
                        <Option value="user">User</Option>
                    </Select>
                    <Select defaultValue="all" className="w-32" bordered={false}>
                        <Option value="all">All Status</Option>
                        <Option value="active">Active</Option>
                        <Option value="blocked">Blocked</Option>
                    </Select>
                </div>

                {/* Table */}
                <Table
                    columns={columns}
                    dataSource={data}
                    pagination={{ pageSize: 5 }}
                    className="ant-table-sedap"
                />
            </div>
        </div>
    );
};

export default Users;
