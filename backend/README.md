# ServiFlow - Backend

Mini ERP para Empresas de Servicios Técnicos y Mantenimiento.

## 🛠️ Stack Tecnológico

- Python 3.12+
- Django 6.0
- Django REST Framework
- JWT Authentication (SimpleJWT)
- SQLite

## 🚀 Instalación

### 1. Clonar el repositorio
```bash
git clone https://github.com/tu-usuario/serviflow.git
cd serviflow/backend
```

### 2. Crear entorno virtual
```bash
python -m venv .venv
# Windows
.venv\Scripts\activate
# Linux/Mac
source .venv/bin/activate
```

### 3. Instalar dependencias
```bash
pip install django djangorestframework djangorestframework-simplejwt django-cors-headers python-dotenv
```

### 4. Ejecutar migraciones
```bash
python manage.py migrate
```

### 5. Cargar datos de prueba
```bash
python manage.py seed
```

### 6. Iniciar servidor
```bash
python manage.py runserver
```

El servidor estará disponible en `http://localhost:8000`

## 📌 Credenciales de Prueba

| Usuario   | Contraseña | Rol      |
|-----------|------------|----------|
| admin     | admin123   | Admin    |
| tecnico1  | tech123    | Técnico  |
| tecnico2  | tech123    | Técnico  |
| tecnico3  | tech123    | Técnico  |

## 📚 Endpoints API

Base URL: `http://localhost:8000/api/v1/`

### Autenticación
| Método | Endpoint          | Descripción         |
|--------|-------------------|---------------------|
| POST   | /auth/login/      | Obtener token JWT   |
| POST   | /auth/refresh/    | Refrescar token     |

### Usuarios
| Método | Endpoint      | Descripción              |
|--------|---------------|--------------------------|
| GET    | /users/       | Listar usuarios          |
| GET    | /users/me/    | Usuario actual           |
| POST   | /users/       | Crear usuario            |
| PUT    | /users/{id}/  | Actualizar usuario       |
| DELETE | /users/{id}/  | Eliminar usuario         |

### Clientes
| Método | Endpoint        | Descripción            |
|--------|-----------------|------------------------|
| GET    | /clients/       | Listar clientes        |
| POST   | /clients/       | Crear cliente          |
| PUT    | /clients/{id}/  | Actualizar cliente     |
| DELETE | /clients/{id}/  | Eliminar cliente       |

### Órdenes de Servicio
| Método | Endpoint             | Descripción                |
|--------|----------------------|----------------------------|
| GET    | /service-orders/     | Listar órdenes             |
| POST   | /service-orders/     | Crear orden                |
| PUT    | /service-orders/{id}/| Actualizar orden           |
| DELETE | /service-orders/{id}/| Eliminar orden             |

### Gastos
| Método | Endpoint         | Descripción           |
|--------|------------------|-----------------------|
| GET    | /expenses/       | Listar gastos         |
| POST   | /expenses/       | Crear gasto           |
| PUT    | /expenses/{id}/  | Actualizar gasto      |
| DELETE | /expenses/{id}/  | Eliminar gasto        |

### Facturas
| Método | Endpoint          | Descripción            |
|--------|-------------------|------------------------|
| GET    | /invoices/        | Listar facturas        |
| POST   | /invoices/        | Crear factura          |
| PUT    | /invoices/{id}/   | Actualizar factura     |
| DELETE | /invoices/{id}/   | Eliminar factura       |

## 🔐 Autenticación

La API utiliza JWT (JSON Web Tokens). Para acceder a los endpoints protegidos:

1. Obtener token:
```bash
curl -X POST http://localhost:8000/api/v1/auth/login/ \
  -H "Content-Type: application/json" \
  -d '{"username": "admin", "password": "admin123"}'
```

2. Usar token en requests:
```bash
curl http://localhost:8000/api/v1/clients/ \
  -H "Authorization: Bearer <tu-access-token>"
```

## 📁 Estructura del Proyecto

```
backend/
├── core/               # Configuración principal Django
├── users/              # Gestión de usuarios y autenticación
├── companies/          # Multi-tenant (empresas)
├── clients/            # Gestión de clientes
├── service_orders/     # Órdenes de servicio
├── expenses/           # Gastos operativos
├── invoices/           # Facturación básica
├── db.sqlite3          # Base de datos SQLite
├── manage.py
└── README.md
```

## 👥 Roles

- **ADMIN**: Acceso completo a todos los recursos de su empresa
- **TECHNICIAN**: Solo ve órdenes asignadas a él

## 📝 Licencia

Proyecto de portafolio - Solo para evaluación técnica.
