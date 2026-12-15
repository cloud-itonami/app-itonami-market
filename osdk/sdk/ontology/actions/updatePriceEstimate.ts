import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updatePriceEstimate {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currentPrice: {
      displayName: 'CurrentPrice';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    estimateId: {
      displayName: 'EstimateId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    marketCap: {
      displayName: 'MarketCap';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    volume24h: {
      displayName: 'Volume24h';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
  };

  /**
   * Refreshes the current price, market cap, and volume metrics for a given price estimate record.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentPrice: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly estimateId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly marketCap: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly volume24h?: ActionParam.PrimitiveType<'integer'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Refreshes the current price, market cap, and volume metrics for a given price estimate record.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updatePriceEstimate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updatePriceEstimate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Refreshes the current price, market cap, and volume metrics for a given price estimate record.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} currentPrice
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} estimateId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} marketCap
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} [volume24h]
 */
export interface updatePriceEstimate extends ActionDefinition<updatePriceEstimate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updatePriceEstimate';
    description: 'Refreshes the current price, market cap, and volume metrics for a given price estimate record.';
    displayName: 'Update Price Estimate';
    modifiedEntities: {
      KakakuSokutei: {
        created: true;
        modified: false;
      };
    };
    parameters: updatePriceEstimate.ParamsDefinition;
    rid: 'ri.action.update-price-estimate';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-price-estimate';

    signatures: updatePriceEstimate.Signatures;
  };
  apiName: 'updatePriceEstimate';
  type: 'action';
  unsanitizedApiName: 'update-price-estimate';
  osdkMetadata: typeof $osdkMetadata;
}

export const updatePriceEstimate: updatePriceEstimate = {
  apiName: 'updatePriceEstimate',
  type: 'action',
  unsanitizedApiName: 'update-price-estimate',
  osdkMetadata: $osdkMetadata,
};
