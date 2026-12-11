# OIW System Architecture

**Status:** Architecture baseline for an early prototype  
**Protocol identifier:** `oiw/0.1`  
**Principle:** Federated infrastructure, not a centralized AI platform.

## 1. System purpose

Open Intelligence Web (OIW) is an open discovery, description, trust and interoperability layer for independently operated intelligence services. It aims to help people and software find services, understand what they claim to do, inspect how they can be accessed, and connect them through documented interfaces.

OIW does not need to host every model, agent, tool, application, identity provider or personal data store. The network should coordinate discovery and shared contracts while allowing participants to operate their own infrastructure.

## 2. Architectural invariants

1. **Federation:** no single registry should be the only possible source of discovery.
2. **Provider independence:** publishers retain control of their services and endpoints.
3. **Protocol reuse:** adopt and test existing standards before proposing new ones.
4. **Machine readability:** service descriptions must be versioned, structured and portable.
5. **Human legibility:** users must be able to understand publisher, purpose, access requirements and trust status.
6. **Least privilege:** discovery does not grant execution or data access.
7. **User control:** identity, consent, personal knowledge and memory must remain under user-directed control.
8. **Evidence:** verification labels must identify what was checked, by whom and when.
9. **Modularity:** registry, identity, trust, data and interoperability components can evolve independently.
10. **No false assurance:** listing is not endorsement, security certification or proof of service quality.

## 3. Logical layers

### Layer A — Discovery

- Registry nodes and directory indexes.
- Search by service type, capability, publisher, protocol and declared constraints.
- Machine discovery through well-known metadata and linked manifests.
- Pagination, freshness metadata, source attribution and de-duplication.
- Federation between registries using documented exchange formats.

### Layer B — Service description and interoperability

- Versioned service manifests.
- JSON Schema validation and OpenAPI descriptions where applicable.
- Protocol adapters for MCP, A2A and other compatible interfaces.
- Capability negotiation and documented error semantics.
- Conformance suites to test whether implementations actually meet declared contracts.

### Layer C — Identity and trust

- Publisher identity and proof of control over a domain or endpoint.
- Optional integration with W3C decentralized identity and verifiable credential ecosystems where useful.
- Signed manifests and signed verification assertions.
- Trust statements with issuer, scope, evidence, timestamp and expiry.
- Revocation and dispute processes.

Trust is multi-dimensional. Domain control, publisher identity, software provenance, security review, service availability and user reputation are separate claims and must not be collapsed into one unexplained score.

### Layer D — Personal data and user control

- User-controlled data spaces and portable personal knowledge.
- Explicit consent grants with purpose, recipient, scope and expiry.
- Revocable access and auditable data-sharing events.
- Interoperability with Solid and other user-controlled data approaches where appropriate.
- Data minimization, export and deletion workflows.

This layer must not assume that OIW owns users' data or can inspect private memories. A discovery record is not permission to access personal information.

### Layer E — Intelligence services

- Independently operated models, agents, tools and applications.
- Declared inputs, outputs, capabilities, limitations and access conditions.
- Optional workflow composition through standard interfaces.
- No universal execution runtime is assumed.

### Layer F — Developer ecosystem

- SDKs, validators, examples, conformance tests and documentation.
- Local development and test registry.
- Open-source reference implementations.
- Clear extension and versioning rules.

### Layer G — Application and governance ecosystem

- Applications that use discovery and interoperability services.
- Registry operators, publishers, developers, users and independent reviewers.
- Transparent moderation, appeals, policy changes and incident reporting.
- Open participation without requiring a single commercial operator.

## 4. Core objects

### Publisher

An organization or individual responsible for publishing one or more services. A publisher record may include a display name, verified domain, public contact channel and identity assertions. Verification is always scoped and time-bound.

### Service

A model, agent, tool or application with a stable OIW identifier, description, publisher, endpoint, capabilities, protocol declarations, access requirements and lifecycle status.

### Manifest

A versioned machine-readable description of a service. The current draft is `protocol/manifest-v0.1.json`. It is a starting schema, not a final standard.

### Capability

A declared function or task a service claims to support. Capability names should be stable, documented and linked to relevant input/output schemas when available.

### Trust assertion

A signed or attributable statement about a specific subject and claim, including issuer, evidence, scope, issue time, expiry and revocation status.

### Consent grant

A user-authorized permission for a named recipient to access a defined resource for a stated purpose and duration. Consent grants belong to the user-controlled data layer, not to public service listings.

## 5. Registry lifecycle

1. **Draft:** publisher prepares a manifest locally and validates it.
2. **Submission:** publisher submits a service description to a registry.
3. **Pending review:** registry stores the submission outside public search results.
4. **Validation:** automated checks validate schema, URLs, required fields and basic abuse controls.
5. **Publisher verification:** registry checks the claimed publisher/domain relationship using an explicit challenge.
6. **Review:** reviewers assess policy compliance and evidence; review scope is recorded.
7. **Publication:** approved records become discoverable with a clear status and timestamp.
8. **Monitoring:** stale, changed, unavailable or disputed records are flagged.
9. **Update or withdrawal:** publishers can update or withdraw records; registries preserve audit history where appropriate.
10. **Appeal:** publishers can challenge a rejection or trust assertion.

A successful schema validation is not a security review. A verified domain is not proof that the service is safe. A published service is not automatically endorsed.

## 6. Registry federation

OIW should support multiple independently operated registries. Each registry should expose:

- A discovery document.
- A versioned API contract.
- Query and pagination semantics.
- Manifest retrieval and content integrity metadata.
- Publisher and trust assertion references.
- Freshness and update timestamps.
- Clear source registry attribution.

Federation should not require all nodes to share one database or trust authority. Consumers can query several registries, compare evidence and apply their own trust policies. Conflict resolution must preserve provenance rather than silently overwriting competing records.

## 7. Interoperability strategy

OIW should map to existing standards instead of cloning their responsibilities:

| Area | Standards and ecosystems to evaluate |
|---|---|
| Agent-to-agent interaction | A2A |
| Tool interfaces | MCP |
| API description | OpenAPI |
| Data contracts | JSON Schema |
| Authentication and authorization | OAuth 2.0 and OpenID Connect |
| Decentralized identity | W3C DID and Verifiable Credentials |
| User-controlled data | Solid and compatible data-space approaches |
| Web discovery | HTTP, DNS and well-known resource conventions |

The standards list is a research and integration agenda, not a claim that these integrations are implemented. Each adapter needs a working prototype and conformance tests.

## 8. Security and privacy model

Threats include fake publishers, domain takeover, manifest tampering, malicious endpoints, spam submissions, credential leakage, misleading capability claims, stale records, compromised registry operators and unauthorized data access.

Baseline controls:

- HTTPS-only service endpoints and strict input validation.
- Domain-control challenges before publisher verification.
- Signed manifests and verifiable update history.
- Rate limits, abuse reporting and human review for publication.
- No secret or credential collection in public manifests.
- Separate discovery from invocation and authorization.
- Explicit consent, scoped access and revocation for personal data.
- Security review and incident-response procedures before high-trust labels.
- No execution of submitted code as part of registry intake.

## 9. Current implementation boundary

Implemented in the current prototype:

- Public landing page and directory.
- Search and type filtering over registry records.
- Initial illustrative reference records.
- Health endpoint and registry GET endpoint.
- Draft manifest schema and well-known discovery metadata.
- Submission form and API handler intended to place submissions in a pending Blob prefix.
- Documentation page.

Not yet demonstrated as complete:

- End-to-end POST submission against production.
- A secure reviewer console and publish/reject workflow.
- Publisher domain verification.
- Signed manifests and trust assertions.
- Federated registry synchronization.
- MCP or A2A conformance-tested integrations.
- User-controlled data-space and consent infrastructure.
- Full security, privacy and abuse testing.

## 10. Phased implementation sequence

### Phase 0 — Reproducible foundation
Source repository, deployable build, API contracts, documentation, tests and environment separation.

### Phase 1 — Reliable discovery
Manifest validation, pagination, capability search, freshness, de-duplication and registry operator metadata.

### Phase 2 — Responsible publishing
Submission queue, reviewer authentication, domain verification, publish/reject/withdraw actions, audit trail and abuse controls.

### Phase 3 — Trust and provenance
Signed manifests, publisher assertions, verification scope, revocation and transparent evidence.

### Phase 4 — Interoperability
MCP and A2A adapters, OpenAPI and JSON Schema tooling, protocol negotiation and conformance suites.

### Phase 5 — Federated network
Independent registry nodes, synchronization, source attribution, conflict handling and decentralized governance.

### Phase 6 — User-controlled data and identity
Consent architecture, portable data spaces, identity integration and privacy-preserving access control.

## 11. Success criteria

OIW should be judged by measurable outcomes:

- An independent publisher can create and validate a manifest without OIW permission.
- A consumer can discover and interpret the service using documented interfaces.
- A publisher can move between registry operators without rewriting the service.
- Trust claims are attributable, scoped, time-bound and independently inspectable.
- Users can authorize and revoke personal-data access without surrendering ownership.
- Independent implementations pass public conformance tests.
- The network remains useful even if one registry operator disappears.

The defining test is not how many services OIW lists. It is whether independent systems can discover, understand, verify and interoperate with one another without surrendering control to a single platform.
