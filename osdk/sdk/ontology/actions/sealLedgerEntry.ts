import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace sealLedgerEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actorIdentityHash: {
      displayName: 'ActorIdentityHash';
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
    eventType: {
      displayName: 'EventType';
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
    isImmutable: {
      displayName: 'IsImmutable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ledgerEntryId: {
      displayName: 'LedgerEntryId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    occurredAt: {
      displayName: 'OccurredAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    payloadDigest: {
      displayName: 'PayloadDigest';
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
   * Mark an audit ledger entry as immutable by computing its final payload digest and setting the isImmutable flag, preventing any subsequent modification.
   */
  export interface Params {
    readonly actorIdentityHash: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly eventType: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isImmutable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ledgerEntryId: ActionParam.PrimitiveType<'string'>;

    readonly occurredAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly payloadDigest?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark an audit ledger entry as immutable by computing its final payload digest and setting the isImmutable flag, preventing any subsequent modification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: sealLedgerEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<sealLedgerEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark an audit ledger entry as immutable by computing its final payload digest and setting the isImmutable flag, preventing any subsequent modification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} actorIdentityHash
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} eventType
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isImmutable]
 * @param {ActionParam.PrimitiveType<"string">} ledgerEntryId
 * @param {ActionParam.PrimitiveType<"timestamp">} occurredAt
 * @param {ActionParam.PrimitiveType<"string">} [payloadDigest]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface sealLedgerEntry extends ActionDefinition<sealLedgerEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'sealLedgerEntry';
    description: 'Mark an audit ledger entry as immutable by computing its final payload digest and setting the isImmutable flag, preventing any subsequent modification.';
    displayName: 'Seal Ledger Entry';
    modifiedEntities: {
      AuditLedgerEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: sealLedgerEntry.ParamsDefinition;
    rid: 'ri.action.seal-ledger-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'seal-ledger-entry';

    signatures: sealLedgerEntry.Signatures;
  };
  apiName: 'sealLedgerEntry';
  type: 'action';
  unsanitizedApiName: 'seal-ledger-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const sealLedgerEntry: sealLedgerEntry = {
  apiName: 'sealLedgerEntry',
  type: 'action',
  unsanitizedApiName: 'seal-ledger-entry',
  osdkMetadata: $osdkMetadata,
};
