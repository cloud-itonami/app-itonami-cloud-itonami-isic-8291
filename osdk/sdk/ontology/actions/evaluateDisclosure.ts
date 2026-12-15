import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace evaluateDisclosure {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    confidenceFloor: {
      displayName: 'ConfidenceFloor';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dossierId: {
      displayName: 'DossierId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    highStakesGateEnabled: {
      displayName: 'HighStakesGateEnabled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    policyId: {
      displayName: 'PolicyId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    policyName: {
      displayName: 'PolicyName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    scopeGateEnabled: {
      displayName: 'ScopeGateEnabled';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    sourceBasisRequired: {
      displayName: 'SourceBasisRequired';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
   * Run the six-check disclosure governor pipeline (scope-gate, source-basis, licensed-disclosure, confidence-floor, high-stakes-gate, correction-escalation) against a dossier and emit
   */
  export interface Params {
    readonly confidenceFloor?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dossierId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly highStakesGateEnabled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly policyId: ActionParam.PrimitiveType<'string'>;

    readonly policyName: ActionParam.PrimitiveType<'string'>;

    readonly scopeGateEnabled: ActionParam.PrimitiveType<'boolean'>;

    readonly sourceBasisRequired: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Run the six-check disclosure governor pipeline (scope-gate, source-basis, licensed-disclosure, confidence-floor, high-stakes-gate, correction-escalation) against a dossier and emit
     */
    applyAction<OP extends ApplyActionOptions>(
      args: evaluateDisclosure.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<evaluateDisclosure.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Run the six-check disclosure governor pipeline (scope-gate, source-basis, licensed-disclosure, confidence-floor, high-stakes-gate, correction-escalation) against a dossier and emit
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [confidenceFloor]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [dossierId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [highStakesGateEnabled]
 * @param {ActionParam.PrimitiveType<"string">} policyId
 * @param {ActionParam.PrimitiveType<"string">} policyName
 * @param {ActionParam.PrimitiveType<"boolean">} scopeGateEnabled
 * @param {ActionParam.PrimitiveType<"boolean">} sourceBasisRequired
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface evaluateDisclosure extends ActionDefinition<evaluateDisclosure.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'evaluateDisclosure';
    description: 'Run the six-check disclosure governor pipeline (scope-gate, source-basis, licensed-disclosure, confidence-floor, high-stakes-gate, correction-escalation) against a dossier and emit';
    displayName: 'Evaluate Disclosure';
    modifiedEntities: {
      DisclosurePolicy: {
        created: true;
        modified: false;
      };
    };
    parameters: evaluateDisclosure.ParamsDefinition;
    rid: 'ri.action.evaluate-disclosure';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'evaluate-disclosure';

    signatures: evaluateDisclosure.Signatures;
  };
  apiName: 'evaluateDisclosure';
  type: 'action';
  unsanitizedApiName: 'evaluate-disclosure';
  osdkMetadata: typeof $osdkMetadata;
}

export const evaluateDisclosure: evaluateDisclosure = {
  apiName: 'evaluateDisclosure',
  type: 'action',
  unsanitizedApiName: 'evaluate-disclosure',
  osdkMetadata: $osdkMetadata,
};
