# ViajaPlan - Travel Planner

## 1. Descripción del Proyecto
ViajaPlan es una plataforma web que ayuda a los viajeros a descubrir destinos y organizar sus viajes de forma sencilla. Ofrece recomendaciones curadas de destinos, medios de transporte, hospedaje, gastronomía y actividades. Los usuarios pueden registrarse para crear, guardar y gestionar sus propios itinerarios de viaje personalizados.

**Público objetivo:** Viajeros independientes, parejas y familias que buscan inspiración y herramientas para planificar sus viajes.

**Valor principal:** Centralizar toda la planificación de un viaje en un solo lugar, combinando descubrimiento de destinos con herramientas prácticas de organización.

## 2. Estructura de Páginas
- `/` - Landing page (Hero, destinos destacados, cómo funciona, testimonios, CTA)
- `/destinos` - Catálogo de destinos con filtros
- `/destino/:id` - Página detallada de un destino (transporte, hospedaje, comida, actividades)
- `/planificar` - Dashboard de planificación (requiere autenticación)
- `/planificar/:id` - Detalle de un itinerario guardado (requiere autenticación)
- `/login` - Inicio de sesión
- `/registro` - Registro de usuario

## 3. Funcionalidades Principales
- [x] Landing page con diseño atractivo y contenido inspirador
- [x] Catálogo de destinos con búsqueda y filtros
- [x] Páginas detalladas de destino con recomendaciones completas
- [x] Sistema de autenticación (registro, login, recuperación de contraseña)
- [x] Dashboard personal de planificación de viajes
- [x] Creación y edición de itinerarios (destinos, fechas, notas)
- [ ] Guardado de destinos favoritos
- [ ] Formulario de newsletter y contacto

## 4. Modelo de Datos (Supabase)

### Tabla: profiles
| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | uuid | PK, vinculado a auth.users |
| full_name | text | Nombre completo |
| avatar_url | text | URL de avatar |
| created_at | timestamptz | Fecha de registro |

### Tabla: trips
| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | uuid | PK |
| user_id | uuid | FK a profiles |
| title | text | Nombre del viaje |
| destination | text | Destino principal |
| start_date | date | Fecha de inicio |
| end_date | date | Fecha de fin |
| notes | text | Notas generales |
| budget | numeric | Presupuesto estimado |
| status | text | Estado: planning, active, completed |
| created_at | timestamptz | Fecha de creación |

### Tabla: trip_items
| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | uuid | PK |
| trip_id | uuid | FK a trips |
| type | text | Tipo: transport, accommodation, food, activity |
| title | text | Nombre del ítem |
| description | text | Descripción |
| date | date | Fecha programada |
| price | numeric | Costo estimado |
| status | text | Estado: pending, booked, completed |

### Tabla: saved_destinations
| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | uuid | PK |
| user_id | uuid | FK a profiles |
| destination_id | text | ID del destino guardado |
| created_at | timestamptz | Fecha de guardado |

## 5. Plan de Integraciones
- **Supabase:** Necesario para autenticación de usuarios y almacenamiento de viajes e itinerarios
- **Stripe:** No requerido por ahora (no hay pagos)
- **Shopify:** No requerido
- **Formularios:** Usar get_form_url para newsletter y contacto

## 6. Plan de Fases de Desarrollo

### Fase 1: Landing Page
- Objetivo: Crear la página principal con diseño impactante que capture la esencia del producto
- Entregable: Home page completa con hero, destinos destacados, sección de cómo funciona, testimonios, newsletter y footer

### Fase 2: Catálogo de Destinos
- Objetivo: Páginas de exploración de destinos con información detallada
- Entregable: Listado de destinos con filtros + página de detalle de destino individual

### Fase 3: Autenticación de Usuarios
- Objetivo: Implementar registro, login y gestión de sesiones
- Entregable: Flujo completo de autenticación con Supabase

### Fase 4: Dashboard de Planificación
- Objetivo: Herramienta interactiva para crear y gestionar itinerarios
- Entregable: Dashboard personal con CRUD de viajes e ítems del itinerario