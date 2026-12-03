# Panel de administración de NEXORA MEDIA — Arquitectura propuesta

> **Estado:** documentado, **no implementado**. La web pública es 100 % estática (GitHub Pages) y **no incluye ningún panel ni acceso privado**, a propósito: un "panel" hecho solo con JavaScript en el navegador (contraseña en el código, datos en `localStorage`, etc.) sería inseguro y expondría datos de clientes. Este documento describe cómo añadirlo correctamente cuando haga falta.

## 1. Qué debe gestionar

| Módulo | Contenido |
|---|---|
| Solicitudes | Leads recibidos desde el formulario de contacto |
| Clientes | Datos de clientes que han contratado |
| Proyectos | Proyectos y su estado (propuesta, en curso, revisión, publicado, mantenimiento…) |
| Presupuestos | Presupuestos con líneas, importes y estado (borrador, enviado, aceptado, rechazado) |
| Servicios | Los 10 servicios (hoy en `src/data/services.js`) |
| Precios | Paquetes orientativos (hoy en `src/data/pricing.js`) |
| Portfolio | Demostraciones y trabajos reales (hoy en `src/data/portfolio.js`) |
| Contenido | Textos editables de la web (FAQ, hero, etc.) |

## 2. Arquitectura recomendada (coste inicial 0 €)

```
┌────────────────────────────┐        ┌──────────────────────────────────────┐
│ Web pública (GitHub Pages) │──POST──▶│ Supabase (plan gratuito)             │
│ React + Vite, estática     │  anon   │  • Postgres + Row Level Security     │
│ Lee servicios/precios/     │◀─GET────│  • Auth (email + contraseña / magic  │
│ portfolio publicados       │ (solo   │    link) con 2FA recomendado         │
└────────────────────────────┘ públicos)│  • Edge Function opcional: aviso por │
                                        │    correo de nueva solicitud         │
┌────────────────────────────┐        │                                      │
│ Panel privado /admin       │──JWT───▶│  Solo usuarios con rol 'admin'       │
│ (app React separada, p.ej. │         │  pueden leer leads/clientes/...      │
│ en Cloudflare Pages/Vercel │         └──────────────────────────────────────┘
│ gratis, o ruta /admin)     │
└────────────────────────────┘
```

**Por qué Supabase:** plan gratuito, Postgres estándar (sin dependencia fuerte: se puede migrar), autenticación incluida y **Row Level Security (RLS)**, que hace que la seguridad la aplique la base de datos y no el navegador. La clave `anon` puede ir en el frontend porque, con RLS bien configurado, solo permite lo que las políticas autorizan.

**Alternativas equivalentes:** Firebase (Firestore + reglas de seguridad), Pocketbase autoalojado, o un backend propio (Node/Express + Postgres) en un servicio con plan gratuito.

### Reglas de seguridad imprescindibles
1. **Nunca** poner la clave `service_role` en el frontend ni en el repositorio.
2. RLS activado en **todas** las tablas.
3. El público solo puede **insertar** solicitudes (no leerlas) y **leer** servicios/precios/portfolio **publicados**.
4. Solo usuarios en la tabla `admins` pueden leer o modificar datos privados.
5. Registro público de usuarios **desactivado** en Supabase Auth (solo invitación).
6. 2FA activado para las cuentas administradoras.
7. Copias de seguridad y política de conservación de datos acorde a la política de privacidad (p. ej. borrar leads no convertidos tras 12 meses).
8. Antispam en el formulario: honeypot + tiempo mínimo (ya implementados) y, si hace falta, Cloudflare Turnstile (gratis) validado en una Edge Function.

## 3. Esquema SQL (Supabase / Postgres)

```sql
-- Extensiones
create extension if not exists "pgcrypto";

-- Administradores (vinculados a auth.users)
create table public.admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;

-- Tipos
create type lead_status as enum ('nuevo','contactado','presupuesto_enviado','ganado','perdido','descartado');
create type project_status as enum ('propuesta','en_curso','revision','publicado','mantenimiento','cerrado');
create type quote_status as enum ('borrador','enviado','aceptado','rechazado','caducado');

-- Solicitudes (formulario web)
create table public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) between 2 and 80),
  business text not null check (char_length(business) <= 100),
  email text not null check (char_length(email) <= 120),
  phone text check (char_length(phone) <= 20),
  project_type text not null,
  budget text not null,
  message text not null check (char_length(message) between 20 and 2000),
  consent boolean not null check (consent = true),
  consent_at timestamptz not null default now(),
  source_url text,
  status lead_status not null default 'nuevo',
  notes text
);

-- Clientes
create table public.clients (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  lead_id uuid references public.leads(id) on delete set null,
  name text not null,
  business text,
  email text,
  phone text,
  tax_id text,          -- NIF/CIF del cliente (solo si se factura)
  billing_address text,
  notes text
);

-- Proyectos
create table public.projects (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  client_id uuid not null references public.clients(id) on delete restrict,
  title text not null,
  service_slugs text[] not null default '{}',
  status project_status not null default 'propuesta',
  start_date date,
  due_date date,
  live_url text,
  notes text
);

-- Presupuestos
create table public.quotes (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  client_id uuid references public.clients(id) on delete set null,
  lead_id uuid references public.leads(id) on delete set null,
  project_id uuid references public.projects(id) on delete set null,
  number text unique,
  status quote_status not null default 'borrador',
  valid_until date,
  tax_rate numeric(5,2),   -- según situación fiscal del titular
  notes text
);

create table public.quote_items (
  id uuid primary key default gen_random_uuid(),
  quote_id uuid not null references public.quotes(id) on delete cascade,
  description text not null,
  quantity numeric(10,2) not null default 1,
  unit_price numeric(10,2) not null,
  position int not null default 0
);

-- Contenido público editable
create table public.services (
  slug text primary key,
  title text not null,
  short_title text not null,
  icon text not null default 'sparkle',
  tag text,
  summary text not null,
  intro text,
  includes text[] not null default '{}',
  ideal_for text[] not null default '{}',
  pricing text not null check (pricing in ('pack','quote')),
  note text,
  position int not null default 0,
  published boolean not null default false
);

create table public.price_plans (
  id text primary key,
  name text not null,
  price numeric(10,2),          -- null = presupuesto personalizado
  highlight boolean not null default false,
  badge text,
  description text,
  features text[] not null default '{}',
  scope text,
  position int not null default 0,
  published boolean not null default false
);

create table public.portfolio_items (
  slug text primary key,
  type text not null check (type in ('concept','client')),
  title text not null,
  sector text,
  year int,
  summary text,
  url text,
  image_path text,             -- Supabase Storage (bucket público "portfolio")
  service_slugs text[] not null default '{}',
  theme jsonb,
  mock jsonb,
  client_permission boolean not null default false,  -- obligatorio para type='client'
  position int not null default 0,
  published boolean not null default false,
  check (type = 'concept' or client_permission = true)
);

create table public.site_content (
  key text primary key,        -- p. ej. 'home.hero.title', 'faq'
  value jsonb not null,
  updated_at timestamptz not null default now()
);

-- RLS
alter table public.admins enable row level security;
alter table public.leads enable row level security;
alter table public.clients enable row level security;
alter table public.projects enable row level security;
alter table public.quotes enable row level security;
alter table public.quote_items enable row level security;
alter table public.services enable row level security;
alter table public.price_plans enable row level security;
alter table public.portfolio_items enable row level security;
alter table public.site_content enable row level security;

-- Público: solo puede INSERTAR solicitudes (nunca leerlas)
create policy "public insert leads" on public.leads
  for insert to anon with check (consent = true and status = 'nuevo' and notes is null);

-- Público: lectura de contenido publicado
create policy "public read services" on public.services for select to anon, authenticated using (published);
create policy "public read prices" on public.price_plans for select to anon, authenticated using (published);
create policy "public read portfolio" on public.portfolio_items for select to anon, authenticated using (published);
create policy "public read content" on public.site_content for select to anon, authenticated using (true);

-- Administradores: acceso total
create policy "admin all leads" on public.leads for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin all clients" on public.clients for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin all projects" on public.projects for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin all quotes" on public.quotes for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin all quote_items" on public.quote_items for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin all services" on public.services for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin all prices" on public.price_plans for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin all portfolio" on public.portfolio_items for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin all content" on public.site_content for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin read admins" on public.admins for select to authenticated using (public.is_admin());
-- (Altas en `admins` solo desde el panel SQL de Supabase, nunca desde el cliente.)
```

## 4. Pasos para activarlo (cuando se necesite)

1. Crear proyecto gratuito en Supabase (región UE, p. ej. Frankfurt) y ejecutar el SQL anterior.
2. En *Authentication*: desactivar registros públicos, crear el usuario administrador por invitación y añadir su `user_id` a `admins`.
3. Cargar los datos actuales de `src/data/*.js` en `services`, `price_plans` y `portfolio_items` (script de migración o importación CSV).
4. **Formulario:** cambiar `FORM.provider` a `'generic'` y apuntar `FORM.endpoint` a `https://<proyecto>.supabase.co/rest/v1/leads` añadiendo las cabeceras `apikey`/`Authorization` con la clave `anon` (requiere un pequeño ajuste en `src/lib/submitLead.js`), o mejor a una Edge Function que valide, aplique antispam (Turnstile) y envíe un correo de aviso.
5. **Contenido dinámico:** sustituir las importaciones de `src/data/*.js` por una lectura a Supabase con fallback a los datos locales (la web debe seguir funcionando aunque la API falle). Los scripts de compilación pueden seguir generando sitemap y metadatos desde los datos locales o descargándolos en el build.
6. **Panel:** app React separada (`admin/`), con login de Supabase Auth, desplegada en un hosting gratuito con cabeceras de seguridad, `noindex` y sin enlaces desde la web pública.
7. Actualizar la política de privacidad: Supabase como encargado del tratamiento, ubicación de los datos y plazos de conservación.

## 5. Qué falta hoy (infraestructura)

- [ ] Cuenta de Supabase (o alternativa) — **no creada**.
- [ ] Usuario administrador y 2FA.
- [ ] Ajuste de `submitLead.js` para Supabase/Edge Function.
- [ ] App del panel (`admin/`).
- [ ] Revisión legal del tratamiento (encargado del tratamiento, conservación).
