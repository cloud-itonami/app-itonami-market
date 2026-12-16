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
    builtAt: {
      displayName: 'BuiltAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    bundleId: {
      displayName: 'BundleId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    bundleVersion: {
      displayName: 'BundleVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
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
    isDeployable: {
      displayName: 'IsDeployable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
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
   * Deploys a distribution bundle after passing deploy-gate checks, marking it as deployable.
   */
  export interface Params {
    readonly builtAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly bundleId: ActionParam.PrimitiveType<'string'>;

    readonly bundleVersion: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDeployable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Deploys a distribution bundle after passing deploy-gate checks, marking it as deployable.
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
 * Deploys a distribution bundle after passing deploy-gate checks, marking it as deployable.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} builtAt
 * @param {ActionParam.PrimitiveType<"string">} bundleId
 * @param {ActionParam.PrimitiveType<"string">} bundleVersion
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDeployable]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface deployDistributionBundle extends ActionDefinition<deployDistributionBundle.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deployDistributionBundle';
    description: 'Deploys a distribution bundle after passing deploy-gate checks, marking it as deployable.';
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
