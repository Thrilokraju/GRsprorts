import React from 'react';
import { Tabs, Form, Input, Button, Switch, Row, Col, Upload, message } from 'antd';
import { UserOutlined, BellOutlined, LockOutlined, UploadOutlined } from '@ant-design/icons';
import './AdminPages.css';

const Settings: React.FC = () => {
    const [form] = Form.useForm();

    const handleSave = (values: any) => {
        console.log("Settings Saved:", values);
        message.success("Settings updated successfully!");
    };

    const items = [
        {
            key: '1',
            label: (
                <span className="flex items-center gap-2">
                    <UserOutlined />
                    General Profile
                </span>
            ),
            children: (
                <div className="admin-stat-card max-w-3xl">
                    <Form form={form} layout="vertical" onFinish={handleSave} initialValues={{ platformName: 'GR Sports', email: 'support@grsports.com' }}>
                        <Row gutter={24}>
                            <Col xs={24} md={12}>
                                <Form.Item label="Platform Name" name="platformName">
                                    <Input size="large" />
                                </Form.Item>
                            </Col>
                            <Col xs={24} md={12}>
                                <Form.Item label="Contact Email" name="email">
                                    <Input size="large" />
                                </Form.Item>
                            </Col>
                            <Col span={24}>
                                <Form.Item label="Platform Logo">
                                    <Upload>
                                        <Button icon={<UploadOutlined />}>Click to Upload</Button>
                                    </Upload>
                                </Form.Item>
                            </Col>
                        </Row>
                        <Button type="primary" htmlType="submit" size="large">
                            Save Changes
                        </Button>
                    </Form>
                </div>
            )
        },
        {
            key: '2',
            label: (
                <span className="flex items-center gap-2">
                    <BellOutlined />
                    Notifications
                </span>
            ),
            children: (
                <div className="admin-stat-card max-w-3xl">
                    <div className="flex flex-col gap-6">
                        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                            <div>
                                <h4 className="font-bold text-gray-800 m-0">Email Notifications</h4>
                                <p className="text-gray-500 text-sm m-0">Receive emails about new bookings</p>
                            </div>
                            <Switch defaultChecked />
                        </div>
                        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                            <div>
                                <h4 className="font-bold text-gray-800 m-0">SMS Alerts</h4>
                                <p className="text-gray-500 text-sm m-0">Receive SMS for critical system alerts</p>
                            </div>
                            <Switch />
                        </div>
                    </div>
                </div>
            )
        },
        {
            key: '3',
            label: (
                <span className="flex items-center gap-2">
                    <LockOutlined />
                    Security
                </span>
            ),
            children: (
                <div className="admin-stat-card max-w-3xl">
                    <Form layout="vertical">
                        <Form.Item label="Current Password">
                            <Input.Password size="large" />
                        </Form.Item>
                        <Form.Item label="New Password">
                            <Input.Password size="large" />
                        </Form.Item>
                        <Button danger size="large">Update Password</Button>
                    </Form>
                </div>
            )
        }
    ];

    return (
        <div>
            {/* Header */}
            <div className="admin-page-header">
                <div>
                    <h2 className="admin-page-title text-2xl">Settings</h2>
                    <p className="admin-page-subtitle">Configure system preferences and security</p>
                </div>
            </div>

            <div className="mt-4">
                <Tabs defaultActiveKey="1" items={items} size="large" />
            </div>
        </div>
    );
};

export default Settings;
