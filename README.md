# @n8n-dev/n8n-nodes-cenit

![cenit Banner](banner.svg)

[![npm version](https://img.shields.io/npm/v/@n8n-dev/n8n-nodes-cenit.svg)](https://www.npmjs.com/package/@n8n-dev/n8n-nodes-cenit)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

---

**Stop writing cenit API integrations by hand.**

Every time you connect n8n to cenit, you waste hours mapping endpoints, defining parameters, and debugging schemas. You copy-paste from docs, fix edge cases, and pray nothing breaks.

**What if connecting n8n to cenit took 5 minutes, not half a day?**

This node gives you **12+ resources** out of the box: **Introduction**, **Authentication**, **Connection**, **Connection Role**, **Data Event**, and 7 more: with full CRUD operations, typed parameters, and zero manual configuration.

---

## What You Get

- **Zero boilerplate**: Resources, operations, and fields are pre-configured and ready to use
- **Full CRUD**: Create, read, update, and delete support where the API allows it
- **Typed parameters**: No more guessing field types
- **Built-in auth**: API key authentication, ready to go
- **Declarative**: Native n8n performance, no custom execute() overhead

---

## Install

```bash
npm install @n8n-dev/n8n-nodes-cenit
```

**Or in n8n:**
1. **Settings → Community Nodes → Install**
2. Search: `@n8n-dev/n8n-nodes-cenit`
3. Click **Install**

---

## Quick Start

1. Install the node (above)
2. Add credentials: **cenit API** → paste your API key
3. Drag the **cenit** node into your workflow
4. Pick a resource → pick an operation → done.

That's it. No configuration files. No code. It just works.

---

## Resources

<details>
<summary><b>Connection</b> (2 operations)</summary>

- Get Returns a list of connections
- Post Create or update a connection

</details>

<details>
<summary><b>Connection Role</b> (2 operations)</summary>

- Get Returns a list of connection roles
- Post Create or update a connection role

</details>

<details>
<summary><b>Data Event</b> (2 operations)</summary>

- Get Returns a list of events
- Post Create or update an event

</details>

<details>
<summary><b>Scheduler</b> (2 operations)</summary>

- Get Returns a list of schedulers
- Post Create or update an scheduler

</details>

<details>
<summary><b>Webhook</b> (2 operations)</summary>

- Get Returns a list of webhooks
- Post Create or update a WEBHOOK

</details>

<details>
<summary><b>Translator</b> (2 operations)</summary>

- Get Returns a list of translators
- Post Create or update a translator

</details>

<details>
<summary><b>Flow</b> (2 operations)</summary>

- Get Returns a list of flows
- Post Create or update a flow

</details>

<details>
<summary><b>Data Type</b> (2 operations)</summary>

- Get Returns a list of data types
- Post Create or update a data type

</details>

<details>
<summary><b>Namespace</b> (2 operations)</summary>

- Get Returns a list of namespaces
- Post Create or update a namespace

</details>

<details>
<summary><b>Schema</b> (2 operations)</summary>

- Get Returns a list of schemas
- Post Create or update an schema

</details>

---

## Why This Node?

**Without this node:**
- Hours of manual API integration
- Copy-pasting from cenit docs
- Debugging auth, pagination, error handling
- Maintaining your own client code

**With this node:**
- Install → configure → use. 5 minutes.
- Auto-generated from the official cenit OpenAPI spec
- Always up to date when the API changes
- Native n8n performance

---

## Auto-Generated
This node was auto-generated from the official **cenit** OpenAPI specification using
[@n8n-dev/n8n-openapi-node-ultimate](https://github.com/kelvinzer0/n8n-openapi-node-ultimate),
then validated against the live API so you get accurate types and real parameters, not guesswork.

When the cenit API updates, this node updates too.

---


## License

MIT © [kelvinzer0](https://github.com/n8n-code)
