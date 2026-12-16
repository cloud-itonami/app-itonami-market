import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objShiireIchiran = defineObject({
  apiName: "ShiireIchiran",
  displayName: "Procurement Listing",
  pluralDisplayName: "Procurement Listings",
  description: "A posted listing on the market representing a supply-side offering with pricing and availability metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    listingId: str(),
    title: str(),
    unitPrice: dbl(),
    availableQuantity: int(),
    postedAt: ts(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKakakuSokutei = defineObject({
  apiName: "KakakuSokutei",
  displayName: "Price Estimate",
  pluralDisplayName: "Price Estimates",
  description: "A computed or submitted price estimate for a given listing or market segment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    estimateId: str(),
    estimatedPrice: dbl(),
    confidenceScore: dbl(),
    computedAt: ts(),
    sourceMethod: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSeisanKessai = defineObject({
  apiName: "SeisanKessai",
  displayName: "Settlement Record",
  pluralDisplayName: "Settlement Records",
  description: "A settlement record capturing the execution of a capital-flow transaction between parties.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    settlementId: str(),
    settledAmount: dbl(),
    settledAt: ts(),
    status: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJuyouKansatsu = defineObject({
  apiName: "JuyouKansatsu",
  displayName: "Demand Signal",
  pluralDisplayName: "Demand Signals",
  description: "An observed demand signal from the market indicating supply-demand imbalance or purchasing intent.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    signalId: str(),
    signalStrength: dbl(),
    observedAt: ts(),
    volume24h: int(),
    marketCap: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHaikyuKiroku = defineObject({
  apiName: "HaikyuKiroku",
  displayName: "Distribution Bundle",
  pluralDisplayName: "Distribution Bundles",
  description: "A deployable distribution bundle containing guest/host artifacts for the market appview surface.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    bundleId: str(),
    bundleVersion: str(),
    builtAt: ts(),
    isDeployable: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotodamaRegistry = defineObject({
  apiName: "KotodamaRegistry",
  displayName: "Kotodama Registry Entry",
  pluralDisplayName: "Kotodama Registry Entrys",
  description: "A registry entry linking a Kotoba S-form artifact to its governed ontology metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    registryId: str(),
    uiType: str(),
    performerType: str(),
    registeredAt: ts(),
    sourceRevision: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkListingHasEstimate = defineLink({
  apiName: "listingHasEstimate",
  one: {
    object: objShiireIchiran,
    metadata: {
      apiName: "estimates",
      displayName: "estimates",
      pluralDisplayName: "estimates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKakakuSokutei,
    metadata: {
      apiName: "listing",
      displayName: "listing",
      pluralDisplayName: "listing",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkListingSettledBy = defineLink({
  apiName: "listingSettledBy",
  one: {
    object: objShiireIchiran,
    metadata: {
      apiName: "settlements",
      displayName: "settlements",
      pluralDisplayName: "settlements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSeisanKessai,
    metadata: {
      apiName: "listing",
      displayName: "listing",
      pluralDisplayName: "listing",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDemandSignalForListing = defineLink({
  apiName: "demandSignalForListing",
  one: {
    object: objJuyouKansatsu,
    metadata: {
      apiName: "signals",
      displayName: "signals",
      pluralDisplayName: "signals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShiireIchiran,
    metadata: {
      apiName: "listing",
      displayName: "listing",
      pluralDisplayName: "listing",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBundleContainsListing = defineLink({
  apiName: "bundleContainsListing",
  one: {
    object: objHaikyuKiroku,
    metadata: {
      apiName: "listings",
      displayName: "listings",
      pluralDisplayName: "listings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShiireIchiran,
    metadata: {
      apiName: "bundle",
      displayName: "bundle",
      pluralDisplayName: "bundle",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegistryGovernsBundle = defineLink({
  apiName: "registryGovernsBundle",
  one: {
    object: objKotodamaRegistry,
    metadata: {
      apiName: "governedBundles",
      displayName: "governedBundles",
      pluralDisplayName: "governedBundles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHaikyuKiroku,
    metadata: {
      apiName: "registryEntry",
      displayName: "registryEntry",
      pluralDisplayName: "registryEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "itonamiMarketToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "itonamiMarketGovernedRecords",
      displayName: "itonamiMarketGovernedRecords",
      pluralDisplayName: "itonamiMarketGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShiireIchiran,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "itonamiMarketToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "itonamiMarketDomainItems",
      displayName: "itonamiMarketDomainItems",
      pluralDisplayName: "itonamiMarketDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShiireIchiran,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionPostNewListing = defineCreateObjectAction({
  objectType: objShiireIchiran,
  apiName: "post-new-listing",
  displayName: "Post New Listing",
  description: "Creates a new procurement listing on the market with pricing and availability metadata.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    listingId: reqStr(),
    title: reqStr(),
    unitPrice: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdatePriceEstimate = defineCreateObjectAction({
  objectType: objKakakuSokutei,
  apiName: "update-price-estimate",
  displayName: "Update Price Estimate",
  description: "Updates or creates a price estimate for a given listing with confidence scoring.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    estimateId: reqStr(),
    estimatedPrice: reqDbl(),
    confidenceScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteSettlement = defineCreateObjectAction({
  objectType: objSeisanKessai,
  apiName: "execute-settlement",
  displayName: "Execute Settlement",
  description: "Executes a capital-flow settlement between parties, transitioning status to EXECUTED.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    settlementId: reqStr(),
    settledAmount: reqDbl(),
    settledAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordDemandSignal = defineCreateObjectAction({
  objectType: objJuyouKansatsu,
  apiName: "record-demand-signal",
  displayName: "Record Demand Signal",
  description: "Records an observed demand signal including volume, market cap, and signal strength.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    signalId: reqStr(),
    signalStrength: reqDbl(),
    observedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeployDistributionBundle = defineCreateObjectAction({
  objectType: objHaikyuKiroku,
  apiName: "deploy-distribution-bundle",
  displayName: "Deploy Distribution Bundle",
  description: "Deploys a distribution bundle after passing deploy-gate checks, marking it as deployable.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    bundleId: reqStr(),
    bundleVersion: reqStr(),
    builtAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterKotodamaEntry = defineCreateObjectAction({
  objectType: objKotodamaRegistry,
  apiName: "register-kotodama-entry",
  displayName: "Register Kotodama Entry",
  description: "Registers a Kotoba S-form artifact in the Kotodama registry with UI and performer type metadata.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    registryId: reqStr(),
    uiType: reqStr(),
    performerType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
