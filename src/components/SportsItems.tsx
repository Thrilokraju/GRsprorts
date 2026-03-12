import React, { useState } from 'react';
import { Input, Select, Button, Typography, Tag, Modal, Row, Col, Empty } from 'antd';
import { SearchOutlined, LeftOutlined, CloseOutlined, PhoneFilled } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { sportsItems } from '../data/mockData';
import type { SportsItem } from '../types';
import '../styles/SportsItems.css';

const { Title, Text, Paragraph } = Typography;
const { Option } = Select;

const SportsItems: React.FC = () => {
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('All');
    const [sortBy, setSortBy] = useState('relevance');
    const [selectedItem, setSelectedItem] = useState<SportsItem | null>(null);

    const filteredItems = sportsItems.filter(item => {
        const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = categoryFilter === 'All' || item.category === categoryFilter;
        return matchesSearch && matchesCategory;
    }).sort((a, b) => {
        if (sortBy === 'priceLowHigh') return a.price - b.price;
        if (sortBy === 'priceHighLow') return b.price - a.price;
        if (sortBy === 'name') return a.name.localeCompare(b.name);
        return 0; // relevance (default order)
    });

    return (
        <div className="store-container">
            <div className="flex items-center gap-2 mb-6">
                <Button
                    icon={<LeftOutlined />}
                    onClick={() => {
                        const isLoggedIn = localStorage.getItem('isAuthenticated') === 'true';
                        navigate(isLoggedIn ? '/app/dashboard' : '/');
                    }}
                    type="text"
                    className="text-gray-600 font-medium"
                >
                    Back
                </Button>
                <Title level={2} className="store-title !mb-0">Sports Equipment Store</Title>
            </div>

            {/* Filters & Sort */}
            <div className="filters-container">
                <div className="search-wrapper">
                    <Input
                        size="large"
                        placeholder="Search for sports gears..."
                        prefix={<SearchOutlined className="text-gray-400 text-lg mr-2" />}
                        className="modern-search"
                        value={searchTerm}
                        onChange={e => setSearchTerm(e.target.value)}
                        allowClear
                    />
                </div>

                <div className="filter-group">
                    <Select
                        size="large"
                        defaultValue="All"
                        className="modern-select"
                        onChange={setCategoryFilter}
                        suffixIcon={<span className="text-gray-400">▼</span>}
                    >
                        <Option value="All">All Categories</Option>
                        <Option value="Cricket">Cricket</Option>
                        <Option value="Football">Football</Option>
                        <Option value="Badminton">Badminton</Option>
                    </Select>

                    <Select
                        size="large"
                        defaultValue="relevance"
                        className="modern-select"
                        onChange={setSortBy}
                        suffixIcon={<span className="text-gray-400">⇅</span>}
                    >
                        <Option value="relevance">Sort: Relevant</Option>
                        <Option value="priceLowHigh">Price: Low to High</Option>
                        <Option value="priceHighLow">Price: High to Low</Option>
                        <Option value="name">Name (A-Z)</Option>
                    </Select>
                </div>
            </div>

            {/* Grid */}
            {filteredItems.length > 0 ? (
                <div className="items-grid-container">
                    <Row gutter={[{ xs: 16, sm: 20, md: 24, lg: 24 }, { xs: 16, sm: 20, md: 24, lg: 24 }]} className="items-grid">
                        {filteredItems.map((item) => (
                            <Col xs={24} sm={12} md={8} lg={6} xl={6} key={item.id} className="store-card-col">
                                <div
                                    className="h-full cursor-pointer"
                                    onClick={() => setSelectedItem(item)}
                                >
                                    <div className="hero-card h-full">
                                        <div className="hero-image-container">
                                            <img
                                                src={item.imageUrl}
                                                alt={item.name}
                                                className="hero-product-image"
                                                onError={(e) => {
                                                    e.currentTarget.src = 'https://placehold.co/400x300?text=Image+Unavailable';
                                                    e.currentTarget.onerror = null;
                                                }}
                                            />
                                            <div className="hero-overlay">
                                                <div className="hero-header-content">
                                                    <h3 className="hero-title" title={item.name}>{item.name}</h3>
                                                    <div className="hero-rating-badge">
                                                        4.5 <span className="text-[10px] ml-0.5">★</span>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className={`hero-stock-badge ${item.stock > 0 ? 'in-stock' : 'out-of-stock'}`}>
                                                {item.stock > 0 ? 'In Stock' : 'Out of Stock'}
                                            </div>
                                        </div>

                                        <div className="hero-details-section">
                                            <div className="hero-meta-row">
                                                <div className="hero-category">{item.category}</div>
                                                <div className="flex items-center gap-2 mt-1">
                                                    <span className="text-black font-extrabold text-xl">₹{item.price}</span>
                                                </div>
                                            </div>
                                            <div className="hero-location">
                                                <span>📍</span> Vizag Store • 1.2 km
                                            </div>
                                            <div className="hero-footer-row">
                                                <div className="hero-offer-badge">
                                                    <span>🏷️</span> 10% OFF
                                                </div>
                                                <button className="view-details-btn">View Details</button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </Col>
                        ))}
                    </Row>
                </div>
            ) : (
                <Empty description="No items found" />
            )}

            {/* Item Details Modal */}
            <Modal
                open={!!selectedItem}
                onCancel={() => setSelectedItem(null)}
                footer={null}
                width={720}
                centered
                closable={false}
                className="item-details-modal rounded-3xl overflow-hidden p-0"
                bodyStyle={{ padding: 0 }}
            >
                {selectedItem && (
                    <div className="item-modal-content">
                        <button className="modal-close-btn" onClick={() => setSelectedItem(null)}>
                            <CloseOutlined />
                        </button>
                        <div className="modal-image-col">
                            <img src={selectedItem.imageUrl} alt={selectedItem.name} className="modal-image" />
                        </div>
                        <div className="modal-details-col">
                            <div className="product-info-container">
                                <div className="mb-2">
                                    <Tag color="blue" className="uppercase tracking-wider text-xs font-bold border-none bg-blue-50 text-blue-600 px-2 py-1">
                                        {selectedItem.category}
                                    </Tag>
                                </div>
                                <Title level={2} className="product-title !mt-0 !mb-3 text-2xl md:text-3xl" title={selectedItem.name}>
                                    {selectedItem.name}
                                </Title>
                                <div className="modal-meta-group">
                                    <div className="modal-meta-item location">
                                        <span className="icon">📍</span> Vizag Store
                                    </div>
                                    <div className={`modal-meta-item stock ${selectedItem.stock > 0 ? "in-stock" : "out-of-stock"}`}>
                                        <span className={`dot ${selectedItem.stock > 0 ? "bg-green-500" : "bg-red-500"}`}></span>
                                        {selectedItem.stock > 0 ? "In Stock" : "Out of Stock"}
                                    </div>
                                </div>
                                <div className="product-description-container">
                                    <Paragraph className="product-description-text">
                                        Professional grade equipment suitable for all levels. High durability and performance guaranteed.
                                    </Paragraph>
                                    {selectedItem.stock > 0 && (
                                        <div className="modal-stock-count">
                                            ✓ {selectedItem.stock} units available
                                        </div>
                                    )}
                                </div>
                                <div className="modal-price-section">
                                    <Text type="secondary" className="modal-price-label">Total Price</Text>
                                    <Text className="modal-total-price-value">₹{selectedItem.price}</Text>
                                </div>
                            </div>
                            <div className="modal-actions-sticky">
                                <Button
                                    type="primary"
                                    size="large"
                                    className="action-btn-primary flex-1"
                                    onClick={() => {/* Handle visit store action */ }}
                                >
                                    Visit Store
                                </Button>
                                <Button
                                    size="large"
                                    className="action-btn-call flex-1"
                                    icon={<PhoneFilled className="mr-1 text-white text-lg" />}
                                    onClick={() => window.location.href = 'tel:+919876543210'}
                                >
                                    Call Now
                                </Button>
                            </div>
                        </div>
                    </div>
                )}
            </Modal>
        </div >
    );
};

export default SportsItems;
