'use client';

import { useState, useEffect } from 'react';
import { Table, Card, Typography, Tag, Space, Avatar, Spin } from 'antd';
import { UserOutlined } from '@ant-design/icons';
import { DashboardLayout } from '@/components';
import { usersService } from '@/services';
import { User } from '@/types';

const { Title } = Typography;

export default function TechniciansPage() {
  const [technicians, setTechnicians] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTechnicians();
  }, []);

  const loadTechnicians = async () => {
    try {
      const data = await usersService.getTechnicians();
      setTechnicians(data);
    } catch (error) {
      console.error('Error loading technicians:', error);
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    {
      title: 'Técnico',
      key: 'name',
      render: (_: unknown, record: User) => (
        <Space>
          <Avatar icon={<UserOutlined />} />
          <span>{record.first_name} {record.last_name}</span>
        </Space>
      ),
    },
    {
      title: 'Usuario',
      dataIndex: 'username',
      key: 'username',
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
    },
    {
      title: 'Teléfono',
      dataIndex: 'phone',
      key: 'phone',
    },
    {
      title: 'Estado',
      dataIndex: 'is_active',
      key: 'is_active',
      render: (active: boolean) => (
        <Tag color={active !== false ? 'green' : 'red'}>
          {active !== false ? 'Activo' : 'Inactivo'}
        </Tag>
      ),
    },
  ];

  if (loading) {
    return (
      <DashboardLayout>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: 400 }}>
          <Spin size="large" />
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <Title level={3} style={{ marginBottom: 24 }}>Técnicos</Title>
      <Card>
        <Table
          dataSource={technicians}
          columns={columns}
          rowKey="id"
          pagination={{
            pageSize: 10,
            showTotal: (total) => `Total: ${total} técnicos`,
          }}
        />
      </Card>
    </DashboardLayout>
  );
}
