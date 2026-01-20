'use client';

import { useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { Layout, Menu, Button, theme, Avatar, Dropdown, Typography } from 'antd';
import {
  DashboardOutlined,
  TeamOutlined,
  FileTextOutlined,
  DollarOutlined,
  UserOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  LogoutOutlined,
  ToolOutlined,
} from '@ant-design/icons';
import { useAuth } from '@/hooks';
import ProtectedRoute from './ProtectedRoute';

const { Header, Sider, Content } = Layout;
const { Text } = Typography;

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const [collapsed, setCollapsed] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  const allMenuItems = [
    { key: '/dashboard', icon: <DashboardOutlined />, label: 'Dashboard', visible: true },
    { key: '/clients', icon: <TeamOutlined />, label: 'Clientes', visible: user?.role === 'ADMIN' },
    { key: '/service-orders', icon: <FileTextOutlined />, label: 'Órdenes de Servicio', visible: true },
    { key: '/technicians', icon: <ToolOutlined />, label: 'Técnicos', visible: user?.role === 'ADMIN' },
    { key: '/expenses', icon: <DollarOutlined />, label: 'Gastos', visible: user?.role === 'ADMIN' },
    { key: '/invoices', icon: <FileTextOutlined />, label: 'Facturas', visible: user?.role === 'ADMIN' },
  ];

  const menuItems = allMenuItems
    .filter(item => item.visible)
    .map(({ visible, ...item }) => item);

  const userMenuItems = [
    { key: 'profile', icon: <UserOutlined />, label: 'Mi Perfil' },
    { key: 'logout', icon: <LogoutOutlined />, label: 'Cerrar Sesión', danger: true },
  ];

  const handleUserMenuClick = ({ key }: { key: string }) => {
    if (key === 'logout') handleLogout();
  };

  return (
    <ProtectedRoute>
      <Layout style={{ minHeight: '100vh' }}>
        <Sider trigger={null} collapsible collapsed={collapsed} theme="dark">
          {/* LOGO */}
          <div
            style={{
              height: 64,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              borderBottom: '1px solid rgba(255,255,255,0.1)',
            }}
          >
            <Text strong style={{ color: 'white', fontSize: collapsed ? 14 : 20 }}>
              {collapsed ? 'SF' : 'SERVIFLOW'}
            </Text>
          </div>

          <Menu
            theme="dark"
            mode="inline"
            selectedKeys={[pathname]}
            items={menuItems}
            onClick={({ key }) => router.push(key)}
          />
        </Sider>

        <Layout>
          <Header
            style={{
              padding: '0 24px',
              background: colorBgContainer,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              boxShadow: '0 1px 4px rgba(0,0,0,0.1)',
            }}
          >
            <Button
              type="text"
              icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
              onClick={() => setCollapsed(!collapsed)}
              style={{ fontSize: 16, width: 64, height: 64 }}
            />

            <Dropdown menu={{ items: userMenuItems, onClick: handleUserMenuClick }} placement="bottomRight">
              <div style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8 }}>
                <Avatar icon={<UserOutlined />} />
                <div style={{ lineHeight: 1.2 }}>
                  <Text strong>
                    {user?.first_name} {user?.last_name}
                  </Text>
                  <br />
                  <Text type="secondary" style={{ fontSize: 12 }}>
                    {user?.role === 'ADMIN' ? 'Administrador' : 'Técnico'}
                  </Text>
                </div>
              </div>
            </Dropdown>
          </Header>

          <Content
            style={{
              margin: '24px 16px',
              padding: 24,
              background: colorBgContainer,
              borderRadius: borderRadiusLG,
              minHeight: 280,
            }}
          >
            {children}
          </Content>
        </Layout>
      </Layout>
    </ProtectedRoute>
  );
}
