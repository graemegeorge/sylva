# Sylva

**Sylva** is a full-stack showcase application and component system.  
Its purpose is to demonstrate **end-to-end architecture** across styling, frontend, and backend — built with scalability and maintainability in mind.

This repository is intentionally public and open source so employers and peers can review how the system is designed, not just the features.

---

## Why this repo exists

The goals of Sylva are:

- **Architecture first:** demonstrate a clear, modular structure that can evolve as technology changes.
- **Scalability:** prove the ability to swap infrastructure pieces (e.g., Supabase → Neon) without rewriting business logic.
- **Maintainability:** use ports & adapters, consistent migrations, type-safety, and tested contracts across transports.
- **Breadth:** showcase expertise across three pillars:
  - **Styling**: design tokens, CSS variables, Tailwind plugins, CSS Modules.
  - **Frontend**: React/Next.js (web) and React Native/Expo (native).
  - **Backend**: REST (MVP), with tRPC and GraphQL layers added later, all backed by Drizzle ORM and Postgres.

---

## MVP

The initial vertical slice is deliberately minimal:

- A single **Button** component styled via CSS variables and tokens.
- Clicking the Button triggers a REST call through the SDK to the API.
- The API updates a counter in the database (`click_counter` table via Drizzle + Supabase) and returns the new value.
- The client re-renders the updated counter.

This tiny feature touches **every layer of the system**:

- Tokens → Styling → UI → Web app → SDK → REST → API → DataPort → Database.

Once this slice is working, new features can be built quickly on top of the same architecture.

---

## Directory structure

> Note: Packages like `client`, `ui`, and `ports` are split out even though we currently have only one frontend. This ensures clean separation of concerns and allows multiple applications (e.g. Next.js, Expo) to share the same API gateway, UI components, and domain contracts without duplication.

```
sylva/
├── apps/ # Applications (runnable targets)
│ ├── api/ # Shared API service (REST → later tRPC, GraphQL)
│ ├── web/ # Next.js web client
│ └── native/ # Expo (React Native) client
│
├── packages/ # Shared libraries (published as @sylva/\*)
│ ├── ports/ # Port interfaces (AuthPort, DataPort, EventsPort)
│ ├── sdk/ # Typed client for API (REST/tRPC/GraphQL)
│ ├── ui/ # Headless React components (Button, etc.)
│ └── tokens/ # Design tokens (CSS variables, Tailwind preset)
│
├── services/ # Infrastructure adapters (implement Ports)
│ └── data-supabase/ # Supabase + Drizzle implementation of DataPort
│ # (later: data-neon/, auth-supabase/, auth-nextauth/, etc.)
│
├── infra/ # Infrastructure configs & migrations
│ └── migrations/ # SQL migrations (Drizzle-generated, committed)
│
├── turbo.json # Turborepo pipeline
├── tsconfig.base.json # Base TS config
├── .eslintrc.cjs # Root lint rules
├── package.json # npm workspaces + scripts
└── README.md # You are here
```

---

## Roadmap

- [x] Monorepo scaffolding with Turborepo + npm workspaces.
- [x] Drizzle schema + Supabase migrations for `click_counter`.
- [ ] DataPort implementation (`data-supabase`).
- [ ] REST routes in `apps/api`.
- [ ] SDK methods for `counter.get` / `counter.increment`.
- [ ] Web app demo page with Button.
- [ ] Native app consuming the same SDK.
- [ ] Expand transports: add tRPC + GraphQL.
- [ ] Add auth (Supabase → NextAuth).
- [ ] Add Neon adapter + Edge runtime.

---

## Philosophy

Sylva is not about shipping a polished product.  
It’s about **demonstrating engineering judgment**:

- Knowing when to use batteries-included (Supabase) vs primitives (Neon).
- Keeping domain logic behind ports, so transports and infra can change freely.
- Treating styling as a first-class system, not a by-product.
- Writing migrations and tests from day one.
- Documenting decisions for clarity and review.

---

### MVP Data Flow

```text
[Button Component] (styled via @sylva/tokens + @sylva/ui)
          │ onClick
          ▼
      [@sylva/sdk] (REST client)
          │ fetch()
          ▼
      [apps/api] (Next.js REST route)
          │ calls
          ▼
      [DataPort] (interface in @sylva/ports)
          │ implemented by
          ▼
[services/data-supabase] (Drizzle + Supabase client)
          │ SQL
          ▼
     [Postgres DB] (Supabase-hosted)
          │ updated value
          ▼
      response → all the way back to
          ▼
[Button Component re-renders with new count]
```
