# Database Schema

## Overview

La base de datos utiliza Supabase PostgreSQL con Row Level Security (RLS) para manejar la autorización.

## Tablas Principales

### users (gestionada por Supabase Auth)

```sql
id: UUID PRIMARY KEY
email: TEXT UNIQUE
created_at: TIMESTAMP
updated_at: TIMESTAMP
```

### user_roles

```sql
id: UUID PRIMARY KEY
user_id: UUID REFERENCES users(id)
role: ENUM ('admin', 'surveyor', 'analyst')
created_at: TIMESTAMP
```

Roles:
- **admin**: Acceso completo
- **surveyor**: Encuestadores
- **analyst**: Solo lectura

### territories

```sql
id: UUID PRIMARY KEY
name: TEXT NOT NULL
department: TEXT NOT NULL
municipality: TEXT NOT NULL
commune: TEXT
neighborhood: TEXT
description: TEXT
created_by: UUID REFERENCES users(id)
created_at: TIMESTAMP
updated_at: TIMESTAMP
```

### surveys

```sql
id: UUID PRIMARY KEY
territory_id: UUID REFERENCES territories(id)
surveyor_id: UUID REFERENCES users(id)
household_head_name: TEXT
household_address: TEXT
household_phone: TEXT
household_size: INTEGER

-- Step 2: Household Info
-- Step 3: Population characteristics
-- Step 4: Socioeconomic conditions
-- Step 5: Service access
-- Step 6: Health
-- Step 7: Education
-- Step 8: Housing
-- Step 9: Identified needs
-- Step 10: Potentialities
-- Step 11: Public service status
-- Step 12: Territorial diagnosis
-- Step 13: Infrastructure
-- Step 14: Family proposals
-- Step 15: Prioritization
-- Step 16: Observations

status: ENUM ('draft', 'completed', 'reviewed', 'cancelled')
created_at: TIMESTAMP
updated_at: TIMESTAMP
completed_at: TIMESTAMP
reviewed_at: TIMESTAMP
reviewed_by: UUID REFERENCES users(id)
cancelled_at: TIMESTAMP
cancelled_reason: TEXT
```

### survey_audit_log

```sql
id: UUID PRIMARY KEY
survey_id: UUID REFERENCES surveys(id)
action: ENUM ('created', 'edited', 'completed', 'reviewed', 'cancelled')
user_id: UUID REFERENCES users(id)
previous_data: JSONB
new_data: JSONB
created_at: TIMESTAMP
```

### survey_population

```sql
id: UUID PRIMARY KEY
survey_id: UUID REFERENCES surveys(id)
category: TEXT NOT NULL
present: BOOLEAN NOT NULL
count: INTEGER
```

Categories:
- early_childhood (0-5)
- childhood (6-11)
- adolescence (12-17)
- youth (18-28)
- adults (29-59)
- elderly (60+)
- female_head_of_household
- persons_with_disability
- armed_conflict_victims
- afro_descendants
- indigenous
- rom_community
- rural_population
- lgbtiq_population
- migrants
- caregivers

### survey_infrastructure

```sql
id: UUID PRIMARY KEY
survey_id: UUID REFERENCES surveys(id)
element: TEXT NOT NULL
exists: BOOLEAN
status: ENUM ('good', 'regular', 'bad', 'not_exists')
```

### survey_needs

```sql
id: UUID PRIMARY KEY
survey_id: UUID REFERENCES surveys(id)
need: TEXT NOT NULL
priority: ENUM ('high', 'medium', 'low')
```

### survey_potentialities

```sql
id: UUID PRIMARY KEY
survey_id: UUID REFERENCES surveys(id)
potentiality: TEXT NOT NULL
```

## Row Level Security (RLS)

### Tabla surveys

```sql
-- Surveyors pueden ver solo sus propias encuestas
CREATE POLICY "surveyor_select_own"
  ON surveys FOR SELECT
  USING (
    (SELECT role FROM user_roles WHERE user_id = auth.uid()) = 'surveyor'
    AND surveyor_id = auth.uid()
  );

-- Admins pueden ver todas
CREATE POLICY "admin_all"
  ON surveys FOR ALL
  USING (
    (SELECT role FROM user_roles WHERE user_id = auth.uid()) = 'admin'
  );

-- Analysts solo lectura
CREATE POLICY "analyst_select"
  ON surveys FOR SELECT
  USING (
    (SELECT role FROM user_roles WHERE user_id = auth.uid()) = 'analyst'
  );
```

## Migraciones

Las migraciones SQL se encuentran en `supabase/migrations/` con nomenclatura temporal:

```
supabase/migrations/
├── 20260806_create_user_roles.sql
├── 20260806_create_territories.sql
├── 20260806_create_surveys.sql
├── 20260806_create_survey_audit_log.sql
└── ...
```

## Seed Data

Datos iniciales en `supabase/seed/seed.sql`
