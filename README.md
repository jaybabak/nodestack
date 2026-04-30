# Nodestack

**Design your backend as a graph. Compile it to real code.**

Nodestack is an **open-source, node-based backend framework compiler**.  
It lets developers visually design backend architecture — data models, APIs, permissions, and integrations — as a graph of nodes, then **compile that graph into real, owned backend code**. No hosted runtime or lock-in. 

---

## Why Nodestack?

Backend frameworks force you to choose between:

- ✋ **Boilerplate hell** (hand-rolled NestJS/Express)
- 🔒 **Platform lock-in** (BaaS / runtime engines)
- 🧩 **Disconnected tools** (ORM, auth, API, infra don’t talk)

Nodestack takes a different approach:

> **Backend architecture itself should be a first-class, inspectable graph.**

If you can *see* your backend, you can reason about it, extend it, and trust it.

---

## Core Ideas

### Everything is a Node

In Nodestack, backend concepts are modeled as nodes:

- Infrastructure & integrations (Supabase, S3, OpenAI > agent, WebRTC)
- Data models (tables)
- Relationships (foreign keys)
- API endpoints
- Permissions & roles
- Filters & parameters

Nodes connect to each other to form a **backend graph**.

That graph is the **source of truth**.

### Compile-Time, Not Runtime

Nodestack does **not** run your backend.

It **compiles** your backend.

From a single graph, Nodestack generates:

- Prisma/DB schemas & migrations
- NestJS modules & services/Express server
- GraphQL APIs
- Auth guards & permission logic

You own the output. Run it anywhere.

### Visual by Design, Code by Nature

Nodestack provides a visual UI for designing the graph — but the result is always **real code**, committed to your repo.

This is a tool **for developers**, not a no-code platform.

---

## Example: Posts with Public & Private APIs

You can:

1. Define a `Post` data node
2. Link it to a `User` node via a relationship
3. Create two endpoint nodes:
   - Authenticated endpoint → all posts
   - Public endpoint → published posts only
4. Attach:
   - Permission nodes
   - Filter nodes
   - Parameter nodes

No hidden logic. Everything is visible in the graph.

---

## Plugin & Node Ecosystem

Nodestack is designed to be **extensible from day one**.

Plugins can introduce:

- New node types
- New infrastructure integrations (S3, Supabase, etc.)
- New auth providers
- New behavior or policy nodes

Plugins **generate code**, just like core nodes.

There is no runtime plugin execution.

---

## What Nodestack Is (and Is Not)

### It IS:

- A backend architecture compiler
- A node-based design system
- Local-first & open source
- Developer-focused

### It is NOT:

- A hosted backend platform
- A BaaS
- A no-code tool
- A CMS

---

## Getting Started

### Prerequisites

- Docker + Docker Compose
- Node.js 20+
- npm 10+

### 1) Install dependencies

From project root:

```bash
npm install
```

### 2) Start the full local stack (Traefik + API + UI)

```bash
npm run compose:up
```

### 3) Open the apps

- UI: http://nodestack.localhost
- API GraphQL: http://api.nodestack.localhost/graphql
- Traefik dashboard: http://localhost:8080/dashboard/

You can also access GraphQL at http://localhost/graphql.

### 4) Stop the stack

```bash
npm run compose:down
```

### 5) Run UI without Docker (optional)

```bash
npm run dev --workspace ui
```

### Notes

- Browsers force HTTPS on `.dev` domains (HSTS). Use `.localhost` domains for local HTTP development.
- Opening `/graphql` directly in a browser may return `400 Bad Request` due to Apollo CSRF protection. Use GraphQL Playground or send a POST request with `Content-Type: application/json`.

---

## Project Status

⚠️ **Early & Experimental**

Nodestack is in **active early development**.  
APIs will change.  
Things will break.  
That’s okay — this is the phase where community input matters most.

---

## Roadmap (High Level)

- [ ] Core graph model
- [ ] JSON / AST format
- [ ] Prisma generator
- [ ] NestJS + GraphQL compiler
- [ ] Basic auth integration
- [ ] Plugin API (public)
- [ ] Node-based UI (early)

---

## Contributing

We are **actively looking for contributors**.

Ways to help:

- Core architecture & compiler design
- Plugin system design
- UI / graph editor work
- Writing docs & examples
- Stress-testing the mental model

You don’t need permission — open an issue, start a discussion, or submit a PR.

This project values:

- Thoughtful design
- Clear abstractions
- Long-term maintainability

---

## Philosophy

- Open source first
- Code ownership matters
- Explicit over magic
- Composition over configuration
- Visual clarity over hidden behavior

---

## License

MIT © Nodestack Contributors

---

## Final Note

If you’ve ever thought:

> “Why is backend architecture still invisible?”

Then Nodestack is for you.
