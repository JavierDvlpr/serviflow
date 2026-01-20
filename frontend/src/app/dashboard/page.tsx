"use client";

import { useState, useEffect } from "react";
import { Row, Col, Card, Statistic, Table, Tag, Typography, Spin } from "antd";
import {
  FileTextOutlined,
  DollarOutlined,
  ClockCircleOutlined,
  TeamOutlined,
  RiseOutlined,
} from "@ant-design/icons";
import { DashboardLayout } from "@/components";
import {
  serviceOrdersService,
  expensesService,
  usersService,
} from "@/services";
import { ServiceOrder, Expense, User } from "@/types";
import dayjs from "dayjs";

const { Title } = Typography;

const statusColors: Record<string, string> = {
  PENDING: "orange",
  IN_PROGRESS: "blue",
  FINISHED: "green",
  INVOICED: "purple",
  CANCELLED: "red",
};

const statusLabels: Record<string, string> = {
  PENDING: "Pendiente",
  IN_PROGRESS: "En Proceso",
  FINISHED: "Finalizado",
  INVOICED: "Facturado",
  CANCELLED: "Cancelado",
};

export default function DashboardPage() {
  const [loading, setLoading] = useState(true);
  const [orders, setOrders] = useState<ServiceOrder[]>([]);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [technicians, setTechnicians] = useState<User[]>([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [ordersData, expensesData, usersData] = await Promise.all([
        serviceOrdersService.getAll(),
        expensesService.getAll(),
        usersService.getAll(),
      ]);
      setOrders(ordersData);
      setExpenses(expensesData);
      setTechnicians(usersData.filter((u) => u.role === "TECHNICIAN"));
    } catch (error) {
      console.error("Error loading dashboard data:", error);
    } finally {
      setLoading(false);
    }
  };

  // Calcular métricas
  const currentMonth = dayjs().month();
  const currentYear = dayjs().year();

  const ordersThisMonth = orders.filter((o) => {
    const orderDate = dayjs(o.created_at);
    return (
      orderDate.month() === currentMonth && orderDate.year() === currentYear
    );
  }).length;

  const estimatedIncome = orders
    .filter((o) => ["FINISHED", "INVOICED"].includes(o.status))
    .reduce(
      (sum, o) => sum + parseFloat(o.final_cost || o.estimated_cost || "0"),
      0,
    );

  const totalExpenses = expenses.reduce(
    (sum, e) => sum + parseFloat(e.amount || "0"),
    0,
  );

  const pendingOrders = orders.filter((o) => o.status === "PENDING").length;

  const activeTechnicians = technicians.filter(
    (t) => t.is_active !== false,
  ).length;

  const recentOrders = orders
    .sort(
      (a, b) =>
        new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
    )
    .slice(0, 5);

  const columns = [
    {
      title: "ID",
      dataIndex: "id",
      key: "id",
      width: 60,
      render: (id: number) => `#${id}`,
    },
    {
      title: "Cliente",
      dataIndex: "client_detail",
      key: "client",
      render: (client: { name: string } | undefined) => client?.name || "N/A",
    },
    {
      title: "Tipo de Servicio",
      dataIndex: "service_type",
      key: "service_type",
    },
    {
      title: "Estado",
      dataIndex: "status",
      key: "status",
      render: (status: string) => (
        <Tag color={statusColors[status]}>{statusLabels[status]}</Tag>
      ),
    },
    {
      title: "Fecha",
      dataIndex: "scheduled_date",
      key: "scheduled_date",
      render: (date: string) => dayjs(date).format("DD/MM/YYYY"),
    },
  ];

  if (loading) {
    return (
      <DashboardLayout>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: 400,
          }}
        >
          <Spin size="large" />
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <Title level={3} style={{ marginBottom: 24 }}>
        Dashboard
      </Title>

      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Órdenes del Mes"
              value={ordersThisMonth}
              prefix={<FileTextOutlined />}
              styles={{ content: { color: "#1890ff" } }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Ingresos Estimados"
              value={estimatedIncome}
              prefix={<RiseOutlined />}
              suffix="$"
              precision={2}
              styles={{ content: { color: "#52c41a" } }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Gastos Registrados"
              value={totalExpenses}
              prefix={<DollarOutlined />}
              suffix="$"
              precision={2}
              styles={{ content: { color: "#faad14" } }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="Órdenes Pendientes"
              value={pendingOrders}
              prefix={<ClockCircleOutlined />}
              styles={{ content: { color: "#ff4d4f" } }}
            />
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]} style={{ marginTop: 24 }}>
        <Col xs={24} lg={16}>
          <Card title="Órdenes Recientes">
            <Table
              dataSource={recentOrders}
              columns={columns}
              rowKey="id"
              pagination={false}
              size="small"
            />
          </Card>
        </Col>
        <Col xs={24} lg={8}>
          <Card title="Técnicos Activos">
            <Statistic
              value={activeTechnicians}
              prefix={<TeamOutlined />}
              suffix={`/ ${technicians.length} total`}
              styles={{ content: { color: "#1890ff" } }}
            />
            <div style={{ marginTop: 16 }}>
              {technicians.slice(0, 5).map((tech) => (
                <div
                  key={tech.id}
                  style={{
                    padding: "8px 0",
                    borderBottom: "1px solid #f0f0f0",
                  }}
                >
                  <TeamOutlined style={{ marginRight: 8 }} />
                  {tech.first_name} {tech.last_name}
                </div>
              ))}
            </div>
          </Card>
        </Col>
      </Row>
    </DashboardLayout>
  );
}
