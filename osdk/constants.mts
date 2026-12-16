export const REPO_FULL_NAME = "cloud-itonami/app-itonami-market" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-market-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamimarket" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiMarket" as const;
export const ONTOLOGY_DISPLAY_NAME = "Etzhayyim Capital-Flow Market Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the Etzhayyim capital-flow clearinghouse covering listings, demand signals, price estimates, settlements, and distribution bundles." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "itonamiMarketToRepositoryAnchor",
    "fromObject": "ShiireIchiran",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "itonamiMarketToCanonicalParent",
    "fromObject": "ShiireIchiran",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 4 as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-market-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ShiireIchiran": "entityId",
  "KakakuSokutei": "entityId",
  "SeisanKessai": "entityId",
  "JuyouKansatsu": "entityId",
  "HaikyuKiroku": "entityId",
  "KotodamaRegistry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "post-new-listing": {
    "objectType": "ShiireIchiran",
    "primaryKey": "entityId"
  },
  "update-price-estimate": {
    "objectType": "KakakuSokutei",
    "primaryKey": "entityId"
  },
  "execute-settlement": {
    "objectType": "SeisanKessai",
    "primaryKey": "entityId"
  },
  "record-demand-signal": {
    "objectType": "JuyouKansatsu",
    "primaryKey": "entityId"
  },
  "deploy-distribution-bundle": {
    "objectType": "HaikyuKiroku",
    "primaryKey": "entityId"
  },
  "register-kotodama-entry": {
    "objectType": "KotodamaRegistry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
