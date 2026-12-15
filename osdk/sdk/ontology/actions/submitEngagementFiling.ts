import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitEngagementFiling {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    cvrNumber: {
      displayName: 'CvrNumber';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    draftedAt: {
      displayName: 'DraftedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    engagementFee: {
      displayName: 'EngagementFee';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    iso3166Code: {
      displayName: 'Iso3166Code';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requiresEuEstablishment: {
      displayName: 'RequiresEuEstablishment';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    submittedAt: {
      displayName: 'SubmittedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Submit a drafted engagement filing, transitioning it to the submitted phase and triggering governor evaluation.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly cvrNumber?: ActionParam.PrimitiveType<'string'> | null;

    readonly draftedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly engagementFee: ActionParam.PrimitiveType<'double'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly iso3166Code: ActionParam.PrimitiveType<'string'>;

    readonly requiresEuEstablishment: ActionParam.PrimitiveType<'boolean'>;

    readonly submittedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submit a drafted engagement filing, transitioning it to the submitted phase and triggering governor evaluation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitEngagementFiling.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitEngagementFiling.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submit a drafted engagement filing, transitioning it to the submitted phase and triggering governor evaluation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [cvrNumber]
 * @param {ActionParam.PrimitiveType<"timestamp">} [draftedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"double">} engagementFee
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} iso3166Code
 * @param {ActionParam.PrimitiveType<"boolean">} requiresEuEstablishment
 * @param {ActionParam.PrimitiveType<"timestamp">} [submittedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitEngagementFiling extends ActionDefinition<submitEngagementFiling.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitEngagementFiling';
    description: 'Submit a drafted engagement filing, transitioning it to the submitted phase and triggering governor evaluation.';
    displayName: 'Submit Engagement Filing';
    modifiedEntities: {
      EngagementFiling: {
        created: true;
        modified: false;
      };
    };
    parameters: submitEngagementFiling.ParamsDefinition;
    rid: 'ri.action.submit-engagement-filing';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-engagement-filing';

    signatures: submitEngagementFiling.Signatures;
  };
  apiName: 'submitEngagementFiling';
  type: 'action';
  unsanitizedApiName: 'submit-engagement-filing';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitEngagementFiling: submitEngagementFiling = {
  apiName: 'submitEngagementFiling',
  type: 'action',
  unsanitizedApiName: 'submit-engagement-filing',
  osdkMetadata: $osdkMetadata,
};
