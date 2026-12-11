# Open Intelligence Web (OIW)

Open discovery and interoperability infrastructure for the AI ecosystem.

**Live prototype:** https://open-intelligence-web.vercel.app  
**Documentation:** https://open-intelligence-web.vercel.app/docs.html  
**Source repository:** https://github.com/David68812/open-intelligence-web  
**Protocol identifier:** `oiw/0.1`

## Mission

Build an open network through which independently operated AI models, agents, tools and applications can be discovered and described using portable, machine-readable interfaces. The long-term direction includes interoperable identity and trust, user-controlled personal data, and an open developer and application ecosystem.

OIW is infrastructure research and an early prototype. It is not a model provider, chatbot, or claim that all AI systems are already interoperable.

## Current prototype

- Public landing page and searchable service directory.
- Registry API: [GET /api/registry](https://open-intelligence-web.vercel.app/api/registry).
- Health endpoint: [GET /api/health](https://open-intelligence-web.vercel.app/api/health).
- Draft service-manifest schema: [manifest-v0.1.json](protocol/manifest-v0.1.json).
- Machine discovery document: [.well-known/open-intelligence.json](.well-known/open-intelligence.json).
- Project documentation: [docs.html](https://open-intelligence-web.vercel.app/docs.html).
- Community registration flow designed to hold submissions for review before publication.

## Important status distinctions

The four initial directory records are illustrative reference patterns, not verified live integrations. A registry entry is not proof that a publisher, endpoint, capability, or security claim has been independently verified. Publisher verification, review governance and signed manifests remain development requirements.

No general agent execution environment, universal identity system, personal-data vault, or cross-platform authentication system is claimed as implemented.

## Repository layout

- `index.html` — prototype website.
- `docs.html` — project documentation page.
- `api/health.js` — health endpoint.
- `api/registry.js` — registry endpoint and pending submission handler.
- `registry.json` — initial illustrative registry data.
- `protocol/manifest-v0.1.json` — draft service-manifest JSON Schema.
- `.well-known/open-intelligence.json` — machine-readable discovery metadata.

## Architecture

See [ARCHITECTURE.md](ARCHITECTURE.md) for the layered system model, core objects, registry lifecycle, federation, trust, security, interoperability strategy and phased implementation plan.

## Development direction

1. Preserve a stable, versioned manifest and discovery contract.
2. Test registration, validation, persistence, review and publication end to end.
3. Add publisher verification, signed manifests, abuse controls and auditability.
4. Improve discovery with search, pagination and capability queries.
5. Explore interoperability with existing open standards and protocols, including MCP, A2A, OpenAPI, JSON Schema, OAuth 2.0/OIDC and W3C decentralized identity work.
6. Treat privacy, security, user control and vendor neutrality as foundational requirements.

Standards are inputs to evaluate and test, not assumptions that automatically solve interoperability.

## Development principles

Open foundations; modular architecture; interoperability over lock-in; evidence before claims; privacy and security by design; global accessibility; and a free or low-cost path for foundational developer learning and experimentation.

## Status

The repository now contains the homepage, documentation, registry API, health endpoint, discovery document, manifest schema and initial registry data. The live production deployment must be updated from this source and its POST/pending-review lifecycle must be tested before that workflow is described as verified.
