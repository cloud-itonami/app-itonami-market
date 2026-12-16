<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-market — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-market-v1`
- **Display Name**: Etzhayyim Capital-Flow Market Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `itonamiMarketToRepositoryAnchor` -> `gov.RepositoryAnchor`, `itonamiMarketToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 4 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ShiireIchiran` (PK: `entityId`) — A posted listing on the market representing a supply-side offering with pricing and availability metadata.
- `KakakuSokutei` (PK: `entityId`) — A computed or submitted price estimate for a given listing or market segment.
- `SeisanKessai` (PK: `entityId`) — A settlement record capturing the execution of a capital-flow transaction between parties.
- `JuyouKansatsu` (PK: `entityId`) — An observed demand signal from the market indicating supply-demand imbalance or purchasing intent.
- `HaikyuKiroku` (PK: `entityId`) — A deployable distribution bundle containing guest/host artifacts for the market appview surface.
- `KotodamaRegistry` (PK: `entityId`) — A registry entry linking a Kotoba S-form artifact to its governed ontology metadata.
