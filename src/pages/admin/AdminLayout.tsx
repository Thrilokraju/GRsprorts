import React, { useState, useEffect } from 'react';
import { Layout, Menu, Button, Avatar, Drawer, Grid } from 'antd';
import {
  LineChartOutlined,
  CalendarOutlined,
  ClockCircleOutlined,
  ShoppingOutlined,
  UserOutlined,
  SettingOutlined,
  MenuUnfoldOutlined,
  MenuFoldOutlined,
  BellOutlined,
  FileTextOutlined,
  AppstoreOutlined,
  TrophyFilled,
  SearchOutlined,
  LogoutOutlined,
} from '@ant-design/icons';
import { useLocation, useNavigate } from 'react-router-dom';
import './AdminLayout.css';

const { Header, Sider, Content } = Layout;
const { useBreakpoint } = Grid;

type Props = {
  children: React.ReactNode;
};

const AdminLayout: React.FC<Props> = ({ children }) => {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const screens = useBreakpoint();
  const location = useLocation();
  const useNavigateHook = useNavigate();

  // Close drawer on route change (mobile)
  useEffect(() => {
    setMobileDrawerOpen(false);
  }, [location.pathname]);

  const menuItems = [
    { key: '/admin/dashboard', icon: <LineChartOutlined />, label: 'Dashboard' },
    { key: '/admin/bookings', icon: <CalendarOutlined />, label: 'Bookings' },
    { key: '/admin/slots', icon: <ClockCircleOutlined />, label: 'Slot Management' },
    { key: '/admin/services', icon: <AppstoreOutlined />, label: 'Services' },
    { key: '/admin/inventory', icon: <ShoppingOutlined />, label: 'Sports Inventory' },
    { key: '/admin/users', icon: <UserOutlined />, label: 'Users' },
    { key: '/admin/reports', icon: <FileTextOutlined />, label: 'Reports' },
    { key: '/admin/settings', icon: <SettingOutlined />, label: 'Settings' },
  ];

  const SidebarContent = (
    <div className="flex flex-col h-full bg-white">
      <div className="admin-logo-container flex-shrink-0">
        <div className="admin-logo-icon">
          <TrophyFilled />
        </div>
        {!collapsed && (
          <div>
            <h1 className="admin-logo-text">GR Sports</h1>
            <p className="admin-logo-subtext">Modern Admin</p>
          </div>
        )}
      </div>

      <div className="flex-1 overflow-y-auto">
        <Menu
          mode="inline"
          theme="light"
          selectedKeys={[location.pathname]}
          onClick={({ key }) => {
            if (key === 'logout') {
              localStorage.removeItem('isAuthenticated');
              useNavigateHook('/');
            } else {
              useNavigateHook(key);
            }
          }}
          items={[
            ...menuItems,
            { type: 'divider' },
            {
              key: 'logout',
              icon: <div className="text-red-500"><LogoutOutlined /></div>,
              label: <span className="text-red-500 font-medium">Logout</span>
            }
          ]}
          className="custom-admin-menu border-none"
        />
      </div>
    </div>
  );

  return (
    <Layout className="admin-layout-root">
      {/* DESKTOP SIDER */}
      {!screens.xs && (
        <Sider
          trigger={null}
          collapsible
          collapsed={collapsed}
          width={260}
          className="admin-sider"
          theme="light" // Light theme for Sedap
        >
          {SidebarContent}
        </Sider>
      )}

      {/* MOBILE DRAWER SIDER */}
      <Drawer
        placement="left"
        onClose={() => setMobileDrawerOpen(false)}
        open={mobileDrawerOpen}
        styles={{ body: { padding: 0 } }}
        width={260}
        closable={false}
      >
        <div className="admin-sider" style={{ height: '100%', width: '100%' }}>
          {SidebarContent}
        </div>
      </Drawer>

      <Layout className="site-layout">
        <Header className="admin-header">
          {/* Header Left: Toggle & Search */}
          <div className="header-left">
            <Button
              type="text"
              icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
              onClick={() => screens.xs ? setMobileDrawerOpen(true) : setCollapsed(!collapsed)}
              className="header-toggle-btn"
            />
            {/* Search Bar - Visible on desktop */}
            <div className="sedap-search-wrapper hidden sm:block">
              {/* Just visual input for now */}
              <SearchOutlined className="search-icon-placeholder" />
              <input type="text" placeholder="Search here..." className="sedap-search-input" />
            </div>
          </div>

          {/* Header Right: Actions */}
          <div className="header-right">
            <Button type="text" shape="circle" icon={<BellOutlined />} className="header-icon-btn" />
            <Button type="text" shape="circle" icon={<SettingOutlined />} className="header-icon-btn" />

            <div className="header-user-separator"></div>

            <div className="header-user">
              <div className="header-user-info hidden sm:block">
                <div className="user-name">Samantha</div>
                <div className="user-role">Admin</div>
              </div>
              <Avatar src="https://i.pravatar.cc/150?img=32" icon={<UserOutlined />} size="default" />
            </div>
          </div>
        </Header>

        <Content className="admin-main-container">
          <div className="admin-grid-container">
            {children}
          </div>
        </Content>
      </Layout>
    </Layout>
  );
};

export default AdminLayout;
