import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-market under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objShiireIchiran = defineObject({
  apiName: "ShiireIchiran",
  displayName: "Listing Record",
  pluralDisplayName: "Listing Records",
  description: "A posted listing on the Etzhayyim market representing an asset or service offering with pricing and availability metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    listingId: str(),
    title: str(),
    postedAt: ts(),
    isActive: bool(),
    supplyVolume: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKakakuSokutei = defineObject({
  apiName: "KakakuSokutei",
  displayName: "Price Estimate",
  pluralDisplayName: "Price Estimates",
  description: "A price estimate record for a given listing, including current market price and historical valuation data.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    estimateId: str(),
    currentPrice: dbl(),
    marketCap: dbl(),
    volume24h: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJuyouKansatsu = defineObject({
  apiName: "JuyouKansatsu",
  displayName: "Demand Observation",
  pluralDisplayName: "Demand Observations",
  description: "An observed demand signal captured from market participants, used to inform pricing and supply decisions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    observationId: str(),
    demandLevel: int(),
    observedAt: ts(),
    isAnomalous: bool(),
    sourceChannel: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSeisanKessai = defineObject({
  apiName: "SeisanKessai",
  displayName: "Settlement Record",
  pluralDisplayName: "Settlement Records",
  description: "A settlement record documenting the clearing and settlement of a capital-flow transaction on the market.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    settlementId: str(),
    settledAmount: dbl(),
    settledAt: ts(),
    isReconciled: bool(),
    clearingHouseRef: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHaikyuKiroku = defineObject({
  apiName: "HaikyuKiroku",
  displayName: "Distribution Log",
  pluralDisplayName: "Distribution Logs",
  description: "A log entry tracking the distribution and delivery of market data artifacts through the appview surface.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    distributionId: str(),
    targetSurface: str(),
    distributedAt: ts(),
    isGuestAccessible: bool(),
    bundleSizeBytes: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkListingHasPriceEstimate = defineLink({
  apiName: "listingHasPriceEstimate",
  one: {
    object: objShiireIchiran,
    metadata: {
      apiName: "priceEstimates",
      displayName: "priceEstimates",
      pluralDisplayName: "priceEstimates",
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

export const linkListingHasDemandObservation = defineLink({
  apiName: "listingHasDemandObservation",
  one: {
    object: objShiireIchiran,
    metadata: {
      apiName: "demandObservations",
      displayName: "demandObservations",
      pluralDisplayName: "demandObservations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJuyouKansatsu,
    metadata: {
      apiName: "listing",
      displayName: "listing",
      pluralDisplayName: "listing",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSettlementReferencesListing = defineLink({
  apiName: "settlementReferencesListing",
  one: {
    object: objSeisanKessai,
    metadata: {
      apiName: "settlements",
      displayName: "settlements",
      pluralDisplayName: "settlements",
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

export const linkDistributionCoversListing = defineLink({
  apiName: "distributionCoversListing",
  one: {
    object: objHaikyuKiroku,
    metadata: {
      apiName: "distributions",
      displayName: "distributions",
      pluralDisplayName: "distributions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShiireIchiran,
    metadata: {
      apiName: "listingRef4",
      displayName: "listingRef4",
      pluralDisplayName: "listingRef4",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDemandObservationInformsEstimate = defineLink({
  apiName: "demandObservationInformsEstimate",
  one: {
    object: objJuyouKansatsu,
    metadata: {
      apiName: "informedEstimates",
      displayName: "informedEstimates",
      pluralDisplayName: "informedEstimates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKakakuSokutei,
    metadata: {
      apiName: "demandObservation",
      displayName: "demandObservation",
      pluralDisplayName: "demandObservation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionPostNewListing = defineCreateObjectAction({
  objectType: objShiireIchiran,
  apiName: "post-new-listing",
  displayName: "Post New Listing",
  description: "Creates a new listing record on the Etzhayyim market with initial pricing and supply metadata.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    listingId: reqStr(),
    title: reqStr(),
    postedAt: reqTs(),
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
  description: "Refreshes the current price, market cap, and volume metrics for a given price estimate record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    estimateId: reqStr(),
    currentPrice: reqDbl(),
    marketCap: reqDbl(),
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
  description: "Logs a new demand observation from market participants into the observation ledger.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    observationId: reqStr(),
    demandLevel: reqInt(),
    observedAt: reqTs(),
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
  description: "Initiates and records a capital-flow settlement transaction against a listing.",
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

export const actionDeployDistributionBundle = defineCreateObjectAction({
  objectType: objHaikyuKiroku,
  apiName: "deploy-distribution-bundle",
  displayName: "Deploy Distribution Bundle",
  description: "Triggers the distribution of a market data artifact bundle to the target appview surface.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    distributionId: reqStr(),
    targetSurface: reqStr(),
    distributedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
