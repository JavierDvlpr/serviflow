# 🛠️ ServiFlow

**Mini ERP para Empresas de Servicios Técnicos y Mantenimiento**

Un sistema completo de gestión empresarial diseñado para empresas que ofrecen servicios técnicos, mantenimiento y reparaciones. Permite administrar clientes, órdenes de servicio, técnicos, gastos y facturación.

![Django](https://img.shields.io/badge/Django-6.0-092E20?style=for-the-badge&logo=django&logoColor=white)
![Next.js](https://img.shields.io/badge/Next.js-15-000000?style=for-the-badge&logo=next.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Ant Design](https://img.shields.io/badge/Ant%20Design-5.0-0170FE?style=for-the-badge&logo=ant-design&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)

---

## 📸 Screenshots

| Dashboard | Órdenes de Servicio |
|-----------|---------------------|
| ![Dashboard](https://via.placeholder.com/400x250?text=Dashboard) | ![Orders](https://via.placeholder.com/400x250?text=Orders) |

| Clientes | Facturación |
|----------|-------------|
| ![Clients](https://via.placeholder.com/400x250?text=Clients) | ![Invoices](https://via.placeholder.com/400x250?text=Invoices) |

---

## ✨ Características

### 📊 Dashboard
- Métricas en tiempo real (órdenes activas, ingresos, gastos)
- Gráficos de rendimiento
- Resumen de actividad reciente

### 👥 Gestión de Clientes
- CRUD completo de clientes
- Historial de servicios por cliente
- Búsqueda y filtrado avanzado

### 📋 Órdenes de Servicio
- Creación y seguimiento de órdenes
- Asignación de técnicos
- Estados: Pendiente → En Progreso → Completada → Cancelada
- Prioridades: Baja, Media, Alta, Urgente

### 👷 Gestión de Técnicos
- Lista de técnicos disponibles
- Asignación de órdenes
- Control de roles (Admin/Técnico)

### 💰 Gastos
- Registro de gastos por orden de servicio
- Categorización de gastos
- Reportes de gastos

### 🧾 Facturación
- Generación de facturas
- Estados de pago
- Historial de facturación

### 🔐 Autenticación
- Login con JWT
- Roles de usuario (Admin, Técnico)
- Rutas protegidas

---

## 🛠️ Stack Tecnológico

### Backend
- **Django 6.0** - Framework web Python
- **Django REST Framework** - API REST
- **Simple JWT** - Autenticación JWT
- **PostgreSQL** - Base de datos (producción)
- **SQLite** - Base de datos (desarrollo)

### Frontend
- **Next.js 15** - Framework React con App Router
- **TypeScript** - Tipado estático
- **Ant Design 5** - Componentes UI
- **Axios** - Cliente HTTP
- **Day.js** - Manejo de fechas

---

## 🚀 Instalación

### Prerrequisitos
- Python 3.11+
- Node.js 18+
- Git

### 1. Clonar el repositorio
```bash
git clone https://github.com/JavierDvlpr/serviflow.git
cd serviflow
```

### 2. Backend (Django)
```bash
# Crear entorno virtual
python -m venv .venv

# Activar entorno virtual
# Windows:
.venv\Scripts\activate
# Linux/Mac:
source .venv/bin/activate

# Instalar dependencias
cd backend
pip install -r requirements.txt

# Configurar variables de entorno
cp .env.example .env

# Ejecutar migraciones
python manage.py migrate

# Cargar datos de prueba
python manage.py seed

# Iniciar servidor
python manage.py runserver
```

### 3. Frontend (Next.js)
```bash
cd frontend

# Instalar dependencias
npm install

# Configurar variables de entorno
cp .env.example .env.local

# Iniciar servidor de desarrollo
npm run dev
```

### 4. Acceder a la aplicación
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000/api/v1/
- **Admin Django**: http://localhost:8000/admin/

---

## 🔑 Credenciales de Prueba

| Rol | Usuario | Contraseña |
|-----|---------|------------|
| Administrador | `admin` | `admin123` |
| Técnico | `tecnico1` | `tech123` |

---

## 📁 Estructura del Proyecto

```
serviflow/
├── backend/                 # Django API
│   ├── core/               # Configuración Django
│   ├── users/              # App de usuarios
│   ├── companies/          # App de empresas
│   ├── clients/            # App de clientes
│   ├── service_orders/     # App de órdenes
│   ├── expenses/           # App de gastos
│   └── invoices/           # App de facturas
│
├── frontend/               # Next.js App
│   ├── src/
│   │   ├── app/           # Páginas (App Router)
│   │   ├── components/    # Componentes React
│   │   ├── services/      # Servicios API
│   │   ├── hooks/         # Custom hooks
│   │   └── types/         # TypeScript types
│   └── public/            # Archivos estáticos
│
└── README.md
```

---

## 🔌 API Endpoints

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| POST | `/api/v1/auth/login/` | Login (obtener tokens) |
| POST | `/api/v1/auth/refresh/` | Refrescar token |
| GET/POST | `/api/v1/clients/` | Listar/Crear clientes |
| GET/PUT/DELETE | `/api/v1/clients/{id}/` | Detalle cliente |
| GET/POST | `/api/v1/service-orders/` | Listar/Crear órdenes |
| GET/PUT/DELETE | `/api/v1/service-orders/{id}/` | Detalle orden |
| GET/POST | `/api/v1/expenses/` | Listar/Crear gastos |
| GET/POST | `/api/v1/invoices/` | Listar/Crear facturas |
| GET | `/api/v1/users/` | Listar usuarios |
| GET | `/api/v1/users/me/` | Usuario actual |
| GET | `/api/v1/users/technicians/` | Listar técnicos |

---

## 🎯 Roadmap

- [x] CRUD de clientes
- [x] CRUD de órdenes de servicio
- [x] CRUD de gastos
- [x] CRUD de facturas
- [x] Dashboard con métricas
- [x] Autenticación JWT
- [x] Roles de usuario
- [ ] Exportar reportes a PDF
- [ ] Notificaciones en tiempo real
- [ ] App móvil (React Native)
- [ ] Integración con pasarelas de pago

---

## 👨‍💻 Autor

**Javier Developer**

- GitHub: [@JavierDvlpr](https://github.com/JavierDvlpr)

---

## 📄 Licencia

Este proyecto es de uso libre

---

⭐ Si te gustó este proyecto, ¡dale una estrella!
