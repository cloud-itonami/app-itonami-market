import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deployDistributionBundle {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bundleSizeBytes: {
      displayName: 'BundleSizeBytes';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    distributedAt: {
      displayName: 'DistributedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    distributionId: {
      displayName: 'DistributionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isGuestAccessible: {
      displayName: 'IsGuestAccessible';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    targetSurface: {
      displayName: 'TargetSurface';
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
   * Triggers the distribution of a market data artifact bundle to the target appview surface.
   */
  export interface Params {
    readonly bundleSizeBytes?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly distributedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly distributionId: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isGuestAccessible?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly targetSurface: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers the distribution of a market data artifact bundle to the target appview surface.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deployDistributionBundle.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deployDistributionBundle.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers the distribution of a market data artifact bundle to the target appview surface.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [bundleSizeBytes]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} distributedAt
 * @param {ActionParam.PrimitiveType<"string">} distributionId
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isGuestAccessible]
 * @param {ActionParam.PrimitiveType<"string">} targetSurface
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface deployDistributionBundle extends ActionDefinition<deployDistributionBundle.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deployDistributionBundle';
    description: 'Triggers the distribution of a market data artifact bundle to the target appview surface.';
    displayName: 'Deploy Distribution Bundle';
    modifiedEntities: {
      HaikyuKiroku: {
        created: true;
        modified: false;
      };
    };
    parameters: deployDistributionBundle.ParamsDefinition;
    rid: 'ri.action.deploy-distribution-bundle';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deploy-distribution-bundle';

    signatures: deployDistributionBundle.Signatures;
  };
  apiName: 'deployDistributionBundle';
  type: 'action';
  unsanitizedApiName: 'deploy-distribution-bundle';
  osdkMetadata: typeof $osdkMetadata;
}

export const deployDistributionBundle: deployDistributionBundle = {
  apiName: 'deployDistributionBundle',
  type: 'action',
  unsanitizedApiName: 'deploy-distribution-bundle',
  osdkMetadata: $osdkMetadata,
};
