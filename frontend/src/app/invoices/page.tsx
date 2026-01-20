'use client';

import { useState, useEffect } from 'react';
import {
  Table,
  Button,
  Space,
  Modal,
  Form,
  Select,
  InputNumber,
  message,
  Popconfirm,
  Typography,
  Card,
  Tag,
} from 'antd';
import {
  PlusOutlined,
  DeleteOutlined,
  FilePdfOutlined,
} from '@ant-design/icons';
import { DashboardLayout } from '@/components';
import { invoicesService, serviceOrdersService } from '@/services';
import { Invoice, ServiceOrder } from '@/types';
import dayjs from 'dayjs';

const { Title } = Typography;

const statusLabels: Record<string, string> = {
  PENDING: 'Pendiente',
  PAID: 'Pagado',
  CANCELLED: 'Cancelado',
};

const statusColors: Record<string, string> = {
  PENDING: 'orange',
  PAID: 'green',
  CANCELLED: 'red',
};

export default function InvoicesPage() {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [orders, setOrders] = useState<ServiceOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalVisible, setModalVisible] = useState(false);
  const [form] = Form.useForm();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [invoicesData, ordersData] = await Promise.all([
        invoicesService.getAll(),
        serviceOrdersService.getAll(),
      ]);
      setInvoices(invoicesData);
      setOrders(ordersData.filter(o => o.status === 'FINISHED'));
    } catch (error) {
      message.error('Error al cargar los datos');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = () => {
    form.resetFields();
    setModalVisible(true);
  };

  const handleDelete = async (id: number) => {
    try {
      await invoicesService.delete(id);
      message.success('Factura eliminada correctamente');
      loadData();
    } catch (error) {
      message.error('Error al eliminar la factura');
      console.error(error);
    }
  };

  const handleStatusChange = async (id: number, status: string) => {
    try {
      await invoicesService.update(id, { status });
      message.success('Estado actualizado');
      loadData();
    } catch (error) {
      message.error('Error al actualizar el estado');
      console.error(error);
    }
  };

  const handleSubmit = async (values: Record<string, unknown>) => {
    try {
      await invoicesService.create(values);
      message.success('Factura creada correctamente');
      setModalVisible(false);
      loadData();
    } catch (error) {
      message.error('Error al crear la factura');
      console.error(error);
    }
  };

  const totalPending = invoices
    .filter(i => i.status === 'PENDING')
    .reduce((sum, i) => sum + parseFloat(i.total || '0'), 0);

  const totalPaid = invoices
    .filter(i => i.status === 'PAID')
    .reduce((sum, i) => sum + parseFloat(i.total || '0'), 0);

  const columns = [
    {
      title: 'Factura',
      dataIndex: 'id',
      key: 'id',
      render: (id: number) => `#${id.toString().padStart(4, '0')}`,
    },
    {
      title: 'Orden',
      dataIndex: 'service_order',
      key: 'service_order',
      render: (orderId: number) => `OS #${orderId}`,
    },
    {
      title: 'Fecha',
      dataIndex: 'issue_date',
      key: 'issue_date',
      render: (date: string) => dayjs(date).format('DD/MM/YYYY'),
    },
    {
      title: 'Total',
      dataIndex: 'total',
      key: 'total',
      render: (total: string) => `$${parseFloat(total).toLocaleString()}`,
    },
    {
      title: 'Estado',
      dataIndex: 'status',
      key: 'status',
      render: (status: string, record: Invoice) => (
        <Select
          value={status}
          onChange={(value) => handleStatusChange(record.id, value)}
          style={{ width: 120 }}
          size="small"
        >
          {Object.entries(statusLabels).map(([value, label]) => (
            <Select.Option key={value} value={value}>
              <Tag color={statusColors[value]} style={{ margin: 0 }}>
                {label}
              </Tag>
            </Select.Option>
          ))}
        </Select>
      ),
    },
    {
      title: 'Acciones',
      key: 'actions',
      width: 100,
      render: (_: unknown, record: Invoice) => (
        <Space>
          <Button
            type="text"
            icon={<FilePdfOutlined />}
            onClick={() => message.info('Función de exportar PDF próximamente')}
          />
          <Popconfirm
            title="¿Está seguro de eliminar esta factura?"
            onConfirm={() => handleDelete(record.id)}
            okText="Sí"
            cancelText="No"
          >
            <Button type="text" danger icon={<DeleteOutlined />} />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <DashboardLayout>
      <div style={{ marginBottom: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
        <div>
          <Title level={3} style={{ margin: 0 }}>Facturas</Title>
          <Space>
            <Typography.Text type="secondary">
              Pendiente: <Tag color="orange">${totalPending.toLocaleString()}</Tag>
            </Typography.Text>
            <Typography.Text type="secondary">
              Pagado: <Tag color="green">${totalPaid.toLocaleString()}</Tag>
            </Typography.Text>
          </Space>
        </div>
        <Button type="primary" icon={<PlusOutlined />} onClick={handleCreate}>
          Nueva Factura
        </Button>
      </div>

      <Card>
        <Table
          dataSource={invoices}
          columns={columns}
          rowKey="id"
          loading={loading}
          pagination={{
            pageSize: 10,
            showSizeChanger: true,
            showTotal: (total) => `Total: ${total} facturas`,
          }}
        />
      </Card>

      <Modal
        title="Nueva Factura"
        open={modalVisible}
        onCancel={() => setModalVisible(false)}
        footer={null}
        width={500}
      >
        <Form form={form} layout="vertical" onFinish={handleSubmit}>
          <Form.Item
            name="service_order"
            label="Orden de Servicio"
            rules={[{ required: true, message: 'Seleccione una orden' }]}
          >
            <Select placeholder="Seleccione una orden finalizada">
              {orders.map(order => (
                <Select.Option key={order.id} value={order.id}>
                  #{order.id} - {order.client_detail?.name || 'Cliente'} - ${parseFloat(order.final_cost || order.estimated_cost).toLocaleString()}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item
            name="total"
            label="Total"
            rules={[{ required: true, message: 'Ingrese el total' }]}
          >
            <InputNumber
              style={{ width: '100%' }}
              prefix="$"
              min={0}
              precision={2}
            />
          </Form.Item>

          <Form.Item
            name="status"
            label="Estado"
            initialValue="PENDING"
          >
            <Select>
              {Object.entries(statusLabels).map(([value, label]) => (
                <Select.Option key={value} value={value}>{label}</Select.Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item style={{ marginBottom: 0, textAlign: 'right' }}>
            <Space>
              <Button onClick={() => setModalVisible(false)}>Cancelar</Button>
              <Button type="primary" htmlType="submit">
                Crear Factura
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>
    </DashboardLayout>
  );
}
