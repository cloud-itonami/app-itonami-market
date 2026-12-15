export const REPO_FULL_NAME = "cloud-itonami/app-itonami-market" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-market-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamimarket" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiMarket" as const;
export const ONTOLOGY_DISPLAY_NAME = "Etzhayyim Capital-Flow Market Ontology" as const;
export const ONTOLOGY_SUMMARY = "Domain ontology for the Etzhayyim capital-flow clearinghouse market surface, covering listing, pricing, supply, demand, and settlement artifacts managed through the appview and dispatcher pipeline." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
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
  "JuyouKansatsu": "entityId",
  "SeisanKessai": "entityId",
  "HaikyuKiroku": "entityId"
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
  "record-demand-signal": {
    "objectType": "JuyouKansatsu",
    "primaryKey": "entityId"
  },
  "execute-settlement": {
    "objectType": "SeisanKessai",
    "primaryKey": "entityId"
  },
  "deploy-distribution-bundle": {
    "objectType": "HaikyuKiroku",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
