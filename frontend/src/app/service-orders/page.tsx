'use client';

import { useState, useEffect } from 'react';
import {
  Table,
  Button,
  Space,
  Modal,
  Form,
  Input,
  Select,
  DatePicker,
  InputNumber,
  message,
  Popconfirm,
  Typography,
  Card,
  Tag,
} from 'antd';
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  SearchOutlined,
  EyeOutlined,
} from '@ant-design/icons';
import { DashboardLayout } from '@/components';
import { serviceOrdersService, clientsService, usersService } from '@/services';
import { ServiceOrder, Client, User } from '@/types';
import dayjs from 'dayjs';
import { useAuth } from '@/hooks';

const { Title, Text } = Typography;
const { TextArea } = Input;

const statusColors: Record<string, string> = {
  PENDING: 'orange',
  IN_PROGRESS: 'blue',
  FINISHED: 'green',
  INVOICED: 'purple',
  CANCELLED: 'red',
};

const statusLabels: Record<string, string> = {
  PENDING: 'Pendiente',
  IN_PROGRESS: 'En Proceso',
  FINISHED: 'Finalizado',
  INVOICED: 'Facturado',
  CANCELLED: 'Cancelado',
};

const serviceTypes = [
  'Electricidad',
  'Plomería',
  'Aire Acondicionado',
  'Redes',
  'Mantenimiento General',
  'Reparación',
  'Instalación',
  'Otro',
];

export default function ServiceOrdersPage() {
  const { user } = useAuth();
  const [orders, setOrders] = useState<ServiceOrder[]>([]);
  const [clients, setClients] = useState<Client[]>([]);
  const [technicians, setTechnicians] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalVisible, setModalVisible] = useState(false);
  const [viewModalVisible, setViewModalVisible] = useState(false);
  const [editingOrder, setEditingOrder] = useState<ServiceOrder | null>(null);
  const [viewingOrder, setViewingOrder] = useState<ServiceOrder | null>(null);
  const [searchText, setSearchText] = useState('');
  const [statusFilter, setStatusFilter] = useState<string | null>(null);
  const [form] = Form.useForm();

  const isAdmin = user?.role === 'ADMIN';

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [ordersData, clientsData, usersData] = await Promise.all([
        serviceOrdersService.getAll(),
        clientsService.getAll(),
        usersService.getAll(),
      ]);
      setOrders(ordersData);
      setClients(clientsData);
      setTechnicians(usersData.filter(u => u.role === 'TECHNICIAN'));
    } catch (error) {
      message.error('Error al cargar los datos');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = () => {
    setEditingOrder(null);
    form.resetFields();
    form.setFieldsValue({ status: 'PENDING' });
    setModalVisible(true);
  };

  const handleEdit = (order: ServiceOrder) => {
    setEditingOrder(order);
    form.setFieldsValue({
      ...order,
      scheduled_date: dayjs(order.scheduled_date),
    });
    setModalVisible(true);
  };

  const handleView = (order: ServiceOrder) => {
    setViewingOrder(order);
    setViewModalVisible(true);
  };

  const handleDelete = async (id: number) => {
    try {
      await serviceOrdersService.delete(id);
      message.success('Orden eliminada correctamente');
      loadData();
    } catch (error) {
      message.error('Error al eliminar la orden');
      console.error(error);
    }
  };

  const handleStatusChange = async (id: number, status: string) => {
    try {
      await serviceOrdersService.patch(id, { status });
      message.success('Estado actualizado');
      loadData();
    } catch (error) {
      message.error('Error al actualizar el estado');
      console.error(error);
    }
  };

  const handleSubmit = async (values: Record<string, unknown>) => {
    try {
      const data = {
        ...values,
        scheduled_date: (values.scheduled_date as dayjs.Dayjs).toISOString(),
      };

      if (editingOrder) {
        await serviceOrdersService.update(editingOrder.id, data);
        message.success('Orden actualizada correctamente');
      } else {
        await serviceOrdersService.create(data);
        message.success('Orden creada correctamente');
      }
      setModalVisible(false);
      loadData();
    } catch (error) {
      message.error('Error al guardar la orden');
      console.error(error);
    }
  };

  const filteredOrders = orders.filter(order => {
    const matchesSearch =
      order.service_type.toLowerCase().includes(searchText.toLowerCase()) ||
      order.description.toLowerCase().includes(searchText.toLowerCase()) ||
      order.client_detail?.name.toLowerCase().includes(searchText.toLowerCase());
    const matchesStatus = !statusFilter || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const columns = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      width: 70,
      render: (id: number) => `#${id}`,
    },
    {
      title: 'Cliente',
      dataIndex: 'client_detail',
      key: 'client',
      render: (client: Client | undefined) => client?.name || 'N/A',
    },
    {
      title: 'Tipo',
      dataIndex: 'service_type',
      key: 'service_type',
    },
    {
      title: 'Técnico',
      dataIndex: 'technician_detail',
      key: 'technician',
      render: (tech: User | undefined) =>
        tech ? `${tech.first_name} ${tech.last_name}` : 'Sin asignar',
    },
    {
      title: 'Estado',
      dataIndex: 'status',
      key: 'status',
      render: (status: string, record: ServiceOrder) =>
        isAdmin ? (
          <Select
            value={status}
            onChange={(value) => handleStatusChange(record.id, value)}
            style={{ width: 130 }}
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
        ) : (
          <Tag color={statusColors[status]}>{statusLabels[status]}</Tag>
        ),
    },
    {
      title: 'Fecha Prog.',
      dataIndex: 'scheduled_date',
      key: 'scheduled_date',
      render: (date: string) => dayjs(date).format('DD/MM/YYYY'),
      sorter: (a: ServiceOrder, b: ServiceOrder) =>
        new Date(a.scheduled_date).getTime() - new Date(b.scheduled_date).getTime(),
    },
    {
      title: 'Costo Est.',
      dataIndex: 'estimated_cost',
      key: 'estimated_cost',
      render: (cost: string) => `$${parseFloat(cost).toLocaleString()}`,
    },
    {
      title: 'Acciones',
      key: 'actions',
      width: 140,
      render: (_: unknown, record: ServiceOrder) => (
        <Space>
          <Button
            type="text"
            icon={<EyeOutlined />}
            onClick={() => handleView(record)}
          />
          {isAdmin && (
            <>
              <Button
                type="text"
                icon={<EditOutlined />}
                onClick={() => handleEdit(record)}
              />
              <Popconfirm
                title="¿Está seguro de eliminar esta orden?"
                onConfirm={() => handleDelete(record.id)}
                okText="Sí"
                cancelText="No"
              >
                <Button type="text" danger icon={<DeleteOutlined />} />
              </Popconfirm>
            </>
          )}
        </Space>
      ),
    },
  ];

  return (
    <DashboardLayout>
      <div style={{ marginBottom: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
        <Title level={3} style={{ margin: 0 }}>Órdenes de Servicio</Title>
        <Space wrap>
          <Input
            placeholder="Buscar..."
            prefix={<SearchOutlined />}
            value={searchText}
            onChange={e => setSearchText(e.target.value)}
            style={{ width: 200 }}
            allowClear
          />
          <Select
            placeholder="Filtrar por estado"
            value={statusFilter}
            onChange={setStatusFilter}
            style={{ width: 150 }}
            allowClear
          >
            {Object.entries(statusLabels).map(([value, label]) => (
              <Select.Option key={value} value={value}>{label}</Select.Option>
            ))}
          </Select>
          {isAdmin && (
            <Button type="primary" icon={<PlusOutlined />} onClick={handleCreate}>
              Nueva Orden
            </Button>
          )}
        </Space>
      </div>

      <Card>
        <Table
          dataSource={filteredOrders}
          columns={columns}
          rowKey="id"
          loading={loading}
          pagination={{
            pageSize: 10,
            showSizeChanger: true,
            showTotal: (total) => `Total: ${total} órdenes`,
          }}
        />
      </Card>

      {/* Modal de creación/edición */}
      <Modal
        title={editingOrder ? 'Editar Orden' : 'Nueva Orden de Servicio'}
        open={modalVisible}
        onCancel={() => setModalVisible(false)}
        footer={null}
        width={700}
      >
        <Form form={form} layout="vertical" onFinish={handleSubmit}>
          <Form.Item
            name="client"
            label="Cliente"
            rules={[{ required: true, message: 'Seleccione un cliente' }]}
          >
            <Select placeholder="Seleccione un cliente" showSearch optionFilterProp="children">
              {clients.map(client => (
                <Select.Option key={client.id} value={client.id}>{client.name}</Select.Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item
            name="technician"
            label="Técnico Asignado"
          >
            <Select placeholder="Seleccione un técnico" allowClear showSearch optionFilterProp="children">
              {technicians.map(tech => (
                <Select.Option key={tech.id} value={tech.id}>
                  {tech.first_name} {tech.last_name}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item
            name="service_type"
            label="Tipo de Servicio"
            rules={[{ required: true, message: 'Seleccione el tipo de servicio' }]}
          >
            <Select placeholder="Seleccione el tipo">
              {serviceTypes.map(type => (
                <Select.Option key={type} value={type}>{type}</Select.Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item
            name="description"
            label="Descripción"
            rules={[{ required: true, message: 'Ingrese una descripción' }]}
          >
            <TextArea rows={3} placeholder="Descripción del servicio..." />
          </Form.Item>

          <Form.Item
            name="scheduled_date"
            label="Fecha Programada"
            rules={[{ required: true, message: 'Seleccione la fecha' }]}
          >
            <DatePicker style={{ width: '100%' }} format="DD/MM/YYYY" />
          </Form.Item>

          <Space style={{ width: '100%' }} size="large">
            <Form.Item
              name="estimated_cost"
              label="Costo Estimado"
              style={{ flex: 1 }}
            >
              <InputNumber
                style={{ width: '100%' }}
                prefix="$"
                min={0}
                precision={2}
              />
            </Form.Item>

            <Form.Item
              name="final_cost"
              label="Costo Final"
              style={{ flex: 1 }}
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
              style={{ flex: 1 }}
            >
              <Select>
                {Object.entries(statusLabels).map(([value, label]) => (
                  <Select.Option key={value} value={value}>{label}</Select.Option>
                ))}
              </Select>
            </Form.Item>
          </Space>

          <Form.Item name="notes" label="Notas">
            <TextArea rows={2} placeholder="Notas adicionales..." />
          </Form.Item>

          <Form.Item style={{ marginBottom: 0, textAlign: 'right' }}>
            <Space>
              <Button onClick={() => setModalVisible(false)}>Cancelar</Button>
              <Button type="primary" htmlType="submit">
                {editingOrder ? 'Actualizar' : 'Crear'}
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>

      {/* Modal de visualización */}
      <Modal
        title={`Orden #${viewingOrder?.id}`}
        open={viewModalVisible}
        onCancel={() => setViewModalVisible(false)}
        footer={<Button onClick={() => setViewModalVisible(false)}>Cerrar</Button>}
        width={600}
      >
        {viewingOrder && (
          <div>
            <p><Text strong>Cliente:</Text> {viewingOrder.client_detail?.name}</p>
            <p><Text strong>Técnico:</Text> {viewingOrder.technician_detail ? `${viewingOrder.technician_detail.first_name} ${viewingOrder.technician_detail.last_name}` : 'Sin asignar'}</p>
            <p><Text strong>Tipo:</Text> {viewingOrder.service_type}</p>
            <p><Text strong>Estado:</Text> <Tag color={statusColors[viewingOrder.status]}>{statusLabels[viewingOrder.status]}</Tag></p>
            <p><Text strong>Fecha Programada:</Text> {dayjs(viewingOrder.scheduled_date).format('DD/MM/YYYY HH:mm')}</p>
            <p><Text strong>Costo Estimado:</Text> ${parseFloat(viewingOrder.estimated_cost).toLocaleString()}</p>
            <p><Text strong>Costo Final:</Text> ${parseFloat(viewingOrder.final_cost).toLocaleString()}</p>
            <p><Text strong>Descripción:</Text></p>
            <p style={{ background: '#f5f5f5', padding: 12, borderRadius: 4 }}>{viewingOrder.description}</p>
            {viewingOrder.notes && (
              <>
                <p><Text strong>Notas:</Text></p>
                <p style={{ background: '#f5f5f5', padding: 12, borderRadius: 4 }}>{viewingOrder.notes}</p>
              </>
            )}
          </div>
        )}
      </Modal>
    </DashboardLayout>
  );
}
