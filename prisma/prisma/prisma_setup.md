# Prisma Setup

## 1. Install dependencies

```bash
npm install
```

## 2. Generate Prisma Client

Generates the Prisma Client based on your `schema.prisma`.

```bash
npx prisma generate
```

## 3. Create & Apply Migrations

Creates a new migration, applies it to the database, and regenerates the Prisma Client.

```bash
npx prisma migrate dev --name init
```

> Replace `init` with a descriptive migration name when making future schema changes, for example:
>
> ```bash
> npx prisma migrate dev --name add-user-table
> ```

## 4. Push Schema (Without Migrations)

Synchronizes the database schema with `schema.prisma` without creating migration files.

```bash
npx prisma db push
```

## 5. Open Prisma Studio

Launches a browser-based interface to view and edit your database.

```bash
npx prisma studio
```

## 6. Validate Schema

Checks if your Prisma schema is valid.

```bash
npx prisma validate
```

## 7. Format Schema

Formats your `schema.prisma` file.

```bash
npx prisma format
```

## 8. Reset Database (Development Only)

Deletes all data, reapplies migrations, and regenerates the Prisma Client.

```bash
npx prisma migrate reset
```

## 9. Deploy Migrations (Production)

Applies existing migrations in a production environment.

```bash
npx prisma migrate deploy
```

---

## Typical Development Workflow

### First Time Setup

```bash
npm install
npx prisma migrate dev --name init
npm run dev
```

### After Modifying `schema.prisma`

```bash
npx prisma migrate dev --name add-new-model
```

### If Only Regenerating Prisma Client

```bash
npx prisma generate
```

### Quick Prototyping (No Migrations)

```bash
npx prisma db push
```