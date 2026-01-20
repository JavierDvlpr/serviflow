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
} from '@ant-design/icons';
import { DashboardLayout } from '@/components';
import { expensesService, serviceOrdersService } from '@/services';
import { Expense, ServiceOrder } from '@/types';
import dayjs from 'dayjs';

const { Title } = Typography;
const { TextArea } = Input;

const expenseTypeLabels: Record<string, string> = {
  FUEL: 'Combustible',
  SPARE_PARTS: 'Repuestos',
  TRAVEL: 'Viáticos',
  OTHER: 'Otros',
};

const expenseTypeColors: Record<string, string> = {
  FUEL: 'blue',
  SPARE_PARTS: 'orange',
  TRAVEL: 'green',
  OTHER: 'gray',
};

export default function ExpensesPage() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [orders, setOrders] = useState<ServiceOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);
  const [form] = Form.useForm();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [expensesData, ordersData] = await Promise.all([
        expensesService.getAll(),
        serviceOrdersService.getAll(),
      ]);
      setExpenses(expensesData);
      setOrders(ordersData);
    } catch (error) {
      message.error('Error al cargar los datos');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = () => {
    setEditingExpense(null);
    form.resetFields();
    form.setFieldsValue({ date: dayjs() });
    setModalVisible(true);
  };

  const handleEdit = (expense: Expense) => {
    setEditingExpense(expense);
    form.setFieldsValue({
      ...expense,
      date: dayjs(expense.date),
    });
    setModalVisible(true);
  };

  const handleDelete = async (id: number) => {
    try {
      await expensesService.delete(id);
      message.success('Gasto eliminado correctamente');
      loadData();
    } catch (error) {
      message.error('Error al eliminar el gasto');
      console.error(error);
    }
  };

  const handleSubmit = async (values: Record<string, unknown>) => {
    try {
      const data = {
        ...values,
        date: (values.date as dayjs.Dayjs).format('YYYY-MM-DD'),
      };

      if (editingExpense) {
        await expensesService.update(editingExpense.id, data);
        message.success('Gasto actualizado correctamente');
      } else {
        await expensesService.create(data);
        message.success('Gasto creado correctamente');
      }
      setModalVisible(false);
      loadData();
    } catch (error) {
      message.error('Error al guardar el gasto');
      console.error(error);
    }
  };

  const totalExpenses = expenses.reduce((sum, e) => sum + parseFloat(e.amount || '0'), 0);

  const columns = [
    {
      title: 'Fecha',
      dataIndex: 'date',
      key: 'date',
      render: (date: string) => dayjs(date).format('DD/MM/YYYY'),
      sorter: (a: Expense, b: Expense) =>
        new Date(a.date).getTime() - new Date(b.date).getTime(),
    },
    {
      title: 'Tipo',
      dataIndex: 'expense_type',
      key: 'expense_type',
      render: (type: string) => (
        <Tag color={expenseTypeColors[type]}>{expenseTypeLabels[type]}</Tag>
      ),
    },
    {
      title: 'Monto',
      dataIndex: 'amount',
      key: 'amount',
      render: (amount: string) => `$${parseFloat(amount).toLocaleString()}`,
      sorter: (a: Expense, b: Expense) => parseFloat(a.amount) - parseFloat(b.amount),
    },
    {
      title: 'Orden Asociada',
      dataIndex: 'service_order',
      key: 'service_order',
      render: (orderId: number | null) =>
        orderId ? `#${orderId}` : <Tag>Sin orden</Tag>,
    },
    {
      title: 'Observaciones',
      dataIndex: 'observations',
      key: 'observations',
      ellipsis: true,
    },
    {
      title: 'Acciones',
      key: 'actions',
      width: 100,
      render: (_: unknown, record: Expense) => (
        <Space>
          <Button
            type="text"
            icon={<EditOutlined />}
            onClick={() => handleEdit(record)}
          />
          <Popconfirm
            title="¿Está seguro de eliminar este gasto?"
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
          <Title level={3} style={{ margin: 0 }}>Gastos Operativos</Title>
          <Typography.Text type="secondary">
            Total: ${totalExpenses.toLocaleString()}
          </Typography.Text>
        </div>
        <Button type="primary" icon={<PlusOutlined />} onClick={handleCreate}>
          Nuevo Gasto
        </Button>
      </div>

      <Card>
        <Table
          dataSource={expenses}
          columns={columns}
          rowKey="id"
          loading={loading}
          pagination={{
            pageSize: 10,
            showSizeChanger: true,
            showTotal: (total) => `Total: ${total} gastos`,
          }}
        />
      </Card>

      <Modal
        title={editingExpense ? 'Editar Gasto' : 'Nuevo Gasto'}
        open={modalVisible}
        onCancel={() => setModalVisible(false)}
        footer={null}
        width={500}
      >
        <Form form={form} layout="vertical" onFinish={handleSubmit}>
          <Form.Item
            name="expense_type"
            label="Tipo de Gasto"
            rules={[{ required: true, message: 'Seleccione el tipo' }]}
          >
            <Select placeholder="Seleccione el tipo">
              {Object.entries(expenseTypeLabels).map(([value, label]) => (
                <Select.Option key={value} value={value}>{label}</Select.Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item
            name="amount"
            label="Monto"
            rules={[{ required: true, message: 'Ingrese el monto' }]}
          >
            <InputNumber
              style={{ width: '100%' }}
              prefix="$"
              min={0}
              precision={2}
            />
          </Form.Item>

          <Form.Item
            name="date"
            label="Fecha"
            rules={[{ required: true, message: 'Seleccione la fecha' }]}
          >
            <DatePicker style={{ width: '100%' }} format="DD/MM/YYYY" />
          </Form.Item>

          <Form.Item name="service_order" label="Orden Asociada (opcional)">
            <Select placeholder="Seleccione una orden" allowClear>
              {orders.map(order => (
                <Select.Option key={order.id} value={order.id}>
                  #{order.id} - {order.client_detail?.name || 'Cliente'}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item name="observations" label="Observaciones">
            <TextArea rows={3} placeholder="Observaciones..." />
          </Form.Item>

          <Form.Item style={{ marginBottom: 0, textAlign: 'right' }}>
            <Space>
              <Button onClick={() => setModalVisible(false)}>Cancelar</Button>
              <Button type="primary" htmlType="submit">
                {editingExpense ? 'Actualizar' : 'Crear'}
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>
    </DashboardLayout>
  );
}
