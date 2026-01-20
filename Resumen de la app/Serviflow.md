# 🛠️ ServiFlow

**Mini ERP para Empresas de Servicios Técnicos y Mantenimiento**  
_(Portfolio Project)_

---

## 🎯 Propósito del Proyecto

**ServiFlow** es un mini ERP web diseñado como proyecto de portafolio, enfocado en pequeñas empresas de servicios técnicos y mantenimiento (electricistas, plomeros, técnicos AC, redes, etc.).

El objetivo del proyecto es demostrar:

- Arquitectura backend clara  
- Modelado de datos correcto  
- API REST bien estructurada  
- Frontend moderno tipo dashboard  
- Buen criterio técnico (sin sobreingeniería)

> ⚠️ **Este proyecto no está pensado para producción ni venta**, sino para evaluación técnica.

---

## 🧱 Stack Tecnológico

### Backend
- Python 3.12  
- Django  
- Django REST Framework  
- JWT Authentication (SimpleJWT)  
- SQLite (Base de datos local)

### Frontend
- Next.js (App Router)  
- TypeScript  
- Ant Design  
- Axios / Fetch API  
- Day.js  

### Dev & Repo
- Repo público (GitHub)  
- Variables de entorno (`.env.example`)  
- Datos de prueba (seed)  
- README con setup local  

---

## 🧠 Arquitectura General

Next.js (Ant Design)
↓
Django REST API (JWT)
↓
SQLite (DB local)

- El frontend **no accede directamente a la base de datos**
- Django maneja:
  - Seguridad  
  - Autenticación  
  - Reglas de negocio  
- La base de datos es local para facilitar la ejecución del proyecto

---

## 👥 Roles del Sistema

### Admin (Dueño del negocio)
- Gestiona clientes  
- Crea y asigna órdenes de servicio  
- Registra gastos  
- Genera facturación básica  
- Visualiza métricas del negocio  

### Técnico
- Visualiza órdenes asignadas  
- Actualiza estado de órdenes  
- Agrega notas del servicio  

---

## 🧩 Requerimientos Funcionales

### 1️⃣ Autenticación y Autorización

**Descripción**  
Sistema de autenticación basado en JWT para acceso seguro a la aplicación.

**Incluye**
- Login  
- Logout  
- Refresh token  
- Protección de rutas  
- Roles (admin / técnico)

---

### 2️⃣ Multi-Tenant Simulado (Empresas)

**Descripción**  
El sistema soporta múltiples empresas de forma lógica (sin aislamiento físico).

**Incluye**
- Asociación de usuarios a una empresa  
- Filtrado de datos por empresa  
- Campo `company_id` en entidades principales  

💡 Pensado para demostrar criterio SaaS sin complejidad real.

---

### 3️⃣ Gestión de Clientes

**Descripción**  
Registro y administración de clientes del negocio.

**Campos**
- Nombre  
- Teléfono  
- Email  
- Dirección  
- Notas  

**Acciones**
- Crear  
- Editar  
- Eliminar (soft delete)  
- Ver historial de servicios  

---

### 4️⃣ Órdenes de Servicio (Core del Sistema)

**Descripción**  
Gestión completa de trabajos técnicos realizados o programados.

**Campos**
- Cliente  
- Técnico asignado  
- Tipo de servicio  
- Descripción  
- Fecha programada  
- Estado  
- Costo estimado  
- Costo final  

**Estados**
- Pendiente  
- En proceso  
- Finalizado  
- Facturado  
- Cancelado  

---

### 5️⃣ Gestión de Técnicos

**Descripción**  
Administración del personal técnico.

**Campos**
- Nombre  
- Teléfono  
- Rol  
- Estado (activo / inactivo)  

**Acciones**
- Asignar órdenes  
- Ver historial de trabajos  

---

### 6️⃣ Gastos Operativos

**Descripción**  
Registro de gastos relacionados con la operación del negocio.

**Campos**
- Tipo (combustible, repuestos, viáticos)  
- Monto  
- Fecha  
- Orden asociada (opcional)  
- Observaciones  

---

### 7️⃣ Facturación Básica

**Descripción**  
Generación de facturas simples asociadas a órdenes de servicio.

**Incluye**
- Cliente  
- Orden asociada  
- Total  
- Estado (pendiente / pagado)  
- Fecha de emisión  

> ⚠️ No incluye integración fiscal real.

---

### 8️⃣ Dashboard

**Descripción**  
Vista general del estado del negocio.

**Métricas**
- Órdenes del mes  
- Ingresos estimados  
- Gastos registrados  
- Órdenes pendientes  
- Técnicos activos  

---

## 🗂️ Modelo de Datos (Simplificado)

### Entidades Principales
- Company  
- User  
- Technician  
- Client  
- ServiceOrder  
- Expense  
- Invoice  

### Campos Comunes
- id  
- company_id  
- created_at  
- updated_at  
- is_active (soft delete)  

---

## ⚙️ Requerimientos No Funcionales

- API REST versionada (`/api/v1`)  
- Validación de datos  
- Manejo centralizado de errores  
- Código modular  
- Buen naming  
- Documentación clara  
- Fácil ejecución local  

---

## ⏳ Plan de Ejecución (2 Días)

### 📅 Día 1 — Backend
- Crear proyecto Django  
- Modelos y migraciones  
- Auth JWT  
- CRUD principales  
- Endpoints REST  
- Datos seed  

### 📅 Día 2 — Frontend
- Layout Ant Design  
- Login y protección de rutas  
- CRUD clientes y órdenes  
- Dashboard  
- README final  

---

## 📁 Estructura del Proyecto (Ejemplo)

### Backend
serviflow-backend/
├── core/
├── users/
├── companies/
├── clients/
├── service_orders/
├── expenses/
├── invoices/
├── db.sqlite3
├── manage.py
└── README.md

shell
Copiar código

### Frontend
serviflow-frontend/
├── app/
├── components/
├── services/
├── hooks/
├── styles/
└── README.md

yaml
Copiar código

---

## 📄 README (Mensaje Clave)

**ServiFlow** es un mini ERP web desarrollado como proyecto de portafolio.  
Utiliza **Django REST Framework** como backend y **Next.js con Ant Design** como frontend.  
La aplicación usa **SQLite** para facilitar su ejecución local.