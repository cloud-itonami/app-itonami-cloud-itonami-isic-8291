import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assembleDossier {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    confidenceScore: {
      displayName: 'ConfidenceScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    correctionRequestId: {
      displayName: 'CorrectionRequestId';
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
    dossierId: {
      displayName: 'DossierId';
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
    entityName: {
      displayName: 'EntityName';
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
    isLocked: {
      displayName: 'IsLocked';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    jurisdictionCode: {
      displayName: 'JurisdictionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastAssembledAt: {
      displayName: 'LastAssembledAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ledgerEntryId: {
      displayName: 'LedgerEntryId';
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
   * Trigger a dossier assembly run that aggregates data from all linked source provenance records, computes the confidence score, and locks the dossier upon completion.
   */
  export interface Params {
    readonly confidenceScore: ActionParam.PrimitiveType<'double'>;

    readonly correctionRequestId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dossierId: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityName: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isLocked?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly jurisdictionCode: ActionParam.PrimitiveType<'string'>;

    readonly lastAssembledAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ledgerEntryId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Trigger a dossier assembly run that aggregates data from all linked source provenance records, computes the confidence score, and locks the dossier upon completion.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assembleDossier.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assembleDossier.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Trigger a dossier assembly run that aggregates data from all linked source provenance records, computes the confidence score, and locks the dossier upon completion.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} confidenceScore
 * @param {ActionParam.PrimitiveType<"string">} [correctionRequestId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} dossierId
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityName
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isLocked]
 * @param {ActionParam.PrimitiveType<"string">} jurisdictionCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastAssembledAt]
 * @param {ActionParam.PrimitiveType<"string">} [ledgerEntryId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assembleDossier extends ActionDefinition<assembleDossier.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assembleDossier';
    description: 'Trigger a dossier assembly run that aggregates data from all linked source provenance records, computes the confidence score, and locks the dossier upon completion.';
    displayName: 'Assemble Dossier';
    modifiedEntities: {
      DossierRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: assembleDossier.ParamsDefinition;
    rid: 'ri.action.assemble-dossier';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assemble-dossier';

    signatures: assembleDossier.Signatures;
  };
  apiName: 'assembleDossier';
  type: 'action';
  unsanitizedApiName: 'assemble-dossier';
  osdkMetadata: typeof $osdkMetadata;
}

export const assembleDossier: assembleDossier = {
  apiName: 'assembleDossier',
  type: 'action',
  unsanitizedApiName: 'assemble-dossier',
  osdkMetadata: $osdkMetadata,
};
