# ServiFlow - Frontend

Mini ERP para Empresas de Servicios Técnicos y Mantenimiento.

## 🛠️ Stack Tecnológico

- Next.js 15 (App Router)
- TypeScript
- Ant Design 5
- Axios
- Day.js

## 🚀 Instalación

### 1. Clonar el repositorio
```bash
git clone https://github.com/tu-usuario/serviflow.git
cd serviflow/frontend
```

### 2. Instalar dependencias
```bash
npm install
```

### 3. Configurar variables de entorno
```bash
cp .env.example .env.local
```

### 4. Iniciar servidor de desarrollo
```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:3000`

## 📌 Requisitos

- Node.js 18+
- Backend de ServiFlow ejecutándose en `http://localhost:8000`

## 🔐 Credenciales de Prueba

| Usuario   | Contraseña | Rol      |
|-----------|------------|----------|
| admin     | admin123   | Admin    |
| tecnico1  | tech123    | Técnico  |

## 📁 Estructura del Proyecto

```
frontend/
├── src/
│   ├── app/                 # Páginas (App Router)
│   │   ├── login/          # Página de login
│   │   ├── dashboard/      # Dashboard principal
│   │   ├── clients/        # Gestión de clientes
│   │   ├── service-orders/ # Órdenes de servicio
│   │   ├── technicians/    # Listado de técnicos
│   │   ├── expenses/       # Gastos operativos
│   │   └── invoices/       # Facturación
│   ├── components/         # Componentes reutilizables
│   ├── services/           # Servicios API
│   ├── hooks/              # Custom hooks
│   └── types/              # Definiciones TypeScript
├── public/                 # Archivos estáticos
└── package.json
```

## 🎨 Características

### Para Administradores
- ✅ Dashboard con métricas del negocio
- ✅ Gestión completa de clientes (CRUD)
- ✅ Gestión de órdenes de servicio
- ✅ Asignación de técnicos
- ✅ Registro de gastos operativos
- ✅ Facturación básica

### Para Técnicos
- ✅ Ver órdenes asignadas
- ✅ Actualizar estado de órdenes
- ✅ Agregar notas a los servicios

## 🔗 Integración con Backend

El frontend se conecta al backend Django REST API:

- Autenticación JWT
- Refresh token automático
- Protección de rutas
- Filtrado por rol de usuario

## 📝 Scripts Disponibles

```bash
npm run dev      # Desarrollo
npm run build    # Build de producción
npm run start    # Iniciar producción
npm run lint     # Linter
```

## 📄 Licencia

Proyecto de portafolio - Puedes usarlo como base para lo que necesites.
