import React, { useState } from 'react';
import { Button, Drawer, Form, Input, InputNumber, Select, Space, message, Popconfirm, Row, Col } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, SearchOutlined } from '@ant-design/icons';
import { sportsItems as initialItems } from '../../data/mockData';
import type { SportsItem } from '../../types';
import './AdminPages.css';

const { Option } = Select;

const InventoryManager: React.FC = () => {
    const [items, setItems] = useState<SportsItem[]>(initialItems);
    const [drawerOpen, setDrawerOpen] = useState(false);
    const [editingItem, setEditingItem] = useState<SportsItem | null>(null);
    const [form] = Form.useForm();

    const handleEdit = (record: SportsItem) => {
        setEditingItem(record);
        form.setFieldsValue(record);
        setDrawerOpen(true);
    };

    const handleDelete = (id: string) => {
        setItems(items.filter(item => item.id !== id));
        message.success('Item deleted successfully');
    };

    const handleSave = (values: any) => {
        if (editingItem) {
            setItems(items.map(item => item.id === editingItem.id ? { ...item, ...values } : item));
            message.success('Item updated successfully');
        } else {
            const newItem = {
                id: `I00${items.length + 1}`,
                ...values,
                status: values.stock > 0 ? (values.stock < 10 ? 'Low Stock' : 'In Stock') : 'Out of Stock'
            };
            setItems([...items, newItem]);
            message.success('Item added successfully');
        }
        setDrawerOpen(false);
        form.resetFields();
        setEditingItem(null);
    };



    return (
        <div>
            {/* Header */}
            <div className="admin-page-header">
                <div>
                    <h2 className="admin-page-title">Inventory</h2>
                    <p className="admin-page-subtitle">Track sports equipment and stock levels</p>
                </div>
                <div className="flex gap-2">
                    <Button type="primary" icon={<PlusOutlined />} onClick={() => { setEditingItem(null); form.resetFields(); setDrawerOpen(true); }}>
                        Add Item
                    </Button>
                </div>
            </div>

            {/* Filter Bar */}
            <div className="admin-filter-bar">
                <div className="filter-group flex-1">
                    <Input
                        prefix={<SearchOutlined className="text-gray-400" />}
                        placeholder="Search items..."
                        size="middle"
                        style={{ maxWidth: 320 }}
                    />
                </div>
                <div className="filter-group">
                    <Select defaultValue="all" style={{ width: 140 }}>
                        <Option value="all">All Category</Option>
                        <Option value="cricket">Cricket</Option>
                        <Option value="tennis">Tennis</Option>
                    </Select>
                    <Select defaultValue="all" style={{ width: 140 }}>
                        <Option value="all">All Status</Option>
                        <Option value="instock">In Stock</Option>
                        <Option value="lowstock">Low Stock</Option>
                    </Select>
                </div>
            </div>

            {/* Swiggy Style Grid */}
            <div className="inventory-grid">
                {items.map(item => (
                    <div className="swiggy-card" key={item.id}>
                        <div className="swiggy-card-img-box">
                            {item.imageUrl ?
                                <img src={item.imageUrl} alt={item.name} /> :
                                <div className="w-full h-full bg-gray-200 flex items-center justify-center text-gray-400 font-bold">NO IMAGE</div>
                            }
                            <div className="swiggy-card-overlay"></div>
                            <h3 className="swiggy-card-title">{item.name}</h3>
                            <div className={`swiggy-rating-pill ${item.stock < 10 ? 'low-stock' : ''}`}>
                                ★ 4.8
                            </div>
                        </div>

                        <div className="swiggy-card-content">
                            <div className="swiggy-detail-row">
                                <span className="swiggy-category">{item.category} • {item.id}</span>
                                <span className="swiggy-price">₹{item.price}</span>
                            </div>
                            <div className="swiggy-detail-row">
                                <span className="text-gray-500 text-xs">Based on {item.stock} reviews</span>
                                <span className="text-gray-500 text-xs">{item.stock} in stock</span>
                            </div>

                            <div className="swiggy-separator-line"></div>

                            <div className="swiggy-detail-row">
                                <span className="booking-pill">EQUIPMENT</span>
                                <div className="action-btns-row">
                                    <Button type="text" shape="circle" icon={<EditOutlined style={{ color: '#3B82F6' }} />} onClick={(e) => { e.stopPropagation(); handleEdit(item); }} />
                                    <Popconfirm title="Delete item?" onConfirm={() => handleDelete(item.id)}>
                                        <Button type="text" shape="circle" danger icon={<DeleteOutlined />} onClick={(e) => e.stopPropagation()} />
                                    </Popconfirm>
                                </div>
                            </div>
                        </div>

                        {/* Offers Section */}
                        <div className="swiggy-offer-bar">
                            <span className="offer-icon">%</span>
                            <span className="swiggy-offer-text">Flat 10% off on walk-in</span>
                        </div>
                        <div className="swiggy-offer-bar-light">
                            <span className="offer-icon text-green-600">🏷️</span>
                            <span>Up to 10% off with bank offers</span>
                        </div>
                    </div>
                ))}
            </div>

            {/* Drawer Form */}
            <Drawer
                title={editingItem ? "Edit Item" : "Add New Item"}
                width={720}
                onClose={() => setDrawerOpen(false)}
                open={drawerOpen}
                bodyStyle={{ paddingBottom: 80 }}
            >
                <Form layout="vertical" form={form} onFinish={handleSave}>
                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item name="name" label="Name" rules={[{ required: true }]}>
                                <Input placeholder="Item name" />
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item name="category" label="Category" rules={[{ required: true }]}>
                                <Select placeholder="Select category">
                                    <Option value="Cricket">Cricket</Option>
                                    <Option value="Tennis">Tennis</Option>
                                    <Option value="Football">Football</Option>
                                </Select>
                            </Form.Item>
                        </Col>
                    </Row>
                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item name="price" label="Price" rules={[{ required: true }]}>
                                <InputNumber style={{ width: '100%' }} min={0} prefix="₹" />
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item name="stock" label="Stock" rules={[{ required: true }]}>
                                <InputNumber style={{ width: '100%' }} min={0} />
                            </Form.Item>
                        </Col>
                    </Row>
                    <Row gutter={16}>
                        <Col span={24}>
                            <Form.Item name="imageUrl" label="Image URL">
                                <Input placeholder="https://..." />
                            </Form.Item>
                        </Col>
                    </Row>
                    <Space className="action-btns-row justify-end w-full">
                        <Button onClick={() => setDrawerOpen(false)}>Cancel</Button>
                        <Button type="primary" htmlType="submit">Save</Button>
                    </Space>
                </Form>
            </Drawer>
        </div>
    );
};

export default InventoryManager;
