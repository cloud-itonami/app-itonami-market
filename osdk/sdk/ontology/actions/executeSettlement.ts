import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace executeSettlement {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    clearingHouseRef: {
      displayName: 'ClearingHouseRef';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    isReconciled: {
      displayName: 'IsReconciled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    settledAmount: {
      displayName: 'SettledAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    settledAt: {
      displayName: 'SettledAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    settlementId: {
      displayName: 'SettlementId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
  };

  /**
   * Initiates and records a capital-flow settlement transaction against a listing.
   */
  export interface Params {
    readonly clearingHouseRef?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isReconciled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly settledAmount: ActionParam.PrimitiveType<'double'>;

    readonly settledAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly settlementId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates and records a capital-flow settlement transaction against a listing.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: executeSettlement.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<executeSettlement.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates and records a capital-flow settlement transaction against a listing.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [clearingHouseRef]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isReconciled]
 * @param {ActionParam.PrimitiveType<"double">} settledAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} settledAt
 * @param {ActionParam.PrimitiveType<"string">} settlementId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface executeSettlement extends ActionDefinition<executeSettlement.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'executeSettlement';
    description: 'Initiates and records a capital-flow settlement transaction against a listing.';
    displayName: 'Execute Settlement';
    modifiedEntities: {
      SeisanKessai: {
        created: true;
        modified: false;
      };
    };
    parameters: executeSettlement.ParamsDefinition;
    rid: 'ri.action.execute-settlement';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'execute-settlement';

    signatures: executeSettlement.Signatures;
  };
  apiName: 'executeSettlement';
  type: 'action';
  unsanitizedApiName: 'execute-settlement';
  osdkMetadata: typeof $osdkMetadata;
}

export const executeSettlement: executeSettlement = {
  apiName: 'executeSettlement',
  type: 'action',
  unsanitizedApiName: 'execute-settlement',
  osdkMetadata: $osdkMetadata,
};
