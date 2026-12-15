import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitCorrection {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    correctionRequestId: {
      displayName: 'CorrectionRequestId';
      multiplicity: false;
      nullable: false;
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
    requestedChange: {
      displayName: 'RequestedChange';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requesterIdentityHash: {
      displayName: 'RequesterIdentityHash';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    submittedAt: {
      displayName: 'SubmittedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    targetDossierId: {
      displayName: 'TargetDossierId';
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
   * Create a new correction request on behalf of a data subject, automatically escalating it through the disclosure governor and recording the submission in the audit ledger.
   */
  export interface Params {
    readonly correctionRequestId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly requestedChange: ActionParam.PrimitiveType<'string'>;

    readonly requesterIdentityHash: ActionParam.PrimitiveType<'string'>;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly submittedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly targetDossierId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new correction request on behalf of a data subject, automatically escalating it through the disclosure governor and recording the submission in the audit ledger.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitCorrection.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitCorrection.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new correction request on behalf of a data subject, automatically escalating it through the disclosure governor and recording the submission in the audit ledger.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} correctionRequestId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} requestedChange
 * @param {ActionParam.PrimitiveType<"string">} requesterIdentityHash
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"timestamp">} [submittedAt]
 * @param {ActionParam.PrimitiveType<"string">} targetDossierId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitCorrection extends ActionDefinition<submitCorrection.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitCorrection';
    description: 'Create a new correction request on behalf of a data subject, automatically escalating it through the disclosure governor and recording the submission in the audit ledger.';
    displayName: 'Submit Correction Request';
    modifiedEntities: {
      CorrectionRequest: {
        created: true;
        modified: false;
      };
    };
    parameters: submitCorrection.ParamsDefinition;
    rid: 'ri.action.submit-correction';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-correction';

    signatures: submitCorrection.Signatures;
  };
  apiName: 'submitCorrection';
  type: 'action';
  unsanitizedApiName: 'submit-correction';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitCorrection: submitCorrection = {
  apiName: 'submitCorrection',
  type: 'action',
  unsanitizedApiName: 'submit-correction',
  osdkMetadata: $osdkMetadata,
};
