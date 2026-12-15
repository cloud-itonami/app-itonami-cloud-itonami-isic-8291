import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SourceProvenance } from './SourceProvenance.js';
import type { DisclosurePolicy } from './DisclosurePolicy.js';
import type { CorrectionRequest } from './CorrectionRequest.js';
import type { AuditLedgerEntry } from './AuditLedgerEntry.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace DossierRecord {
  export type PropertyKeys =
    | 'confidenceScore'
    | 'correctionRequestId'
    | 'createdAt'
    | 'dossierId'
    | 'egressPermitted'
    | 'entityName'
    | 'executionMode'
    | 'governanceStatus'
    | 'isLocked'
    | 'jurisdictionCode'
    | 'lastAssembledAt'
    | 'ledgerEntryId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly governingPolicies: DisclosurePolicy.ObjectSet;
    readonly provenanceRecords: SourceProvenance.ObjectSet;
    readonly subjectDossier: $SingleLinkAccessor<AuditLedgerEntry>;
    readonly targetDossier: $SingleLinkAccessor<CorrectionRequest>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ConfidenceScore'
     */
    readonly confidenceScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CorrectionRequestId'
     */
    readonly correctionRequestId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DossierId'
     */
    readonly dossierId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityName'
     */
    readonly entityName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsLocked'
     */
    readonly isLocked: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'JurisdictionCode'
     */
    readonly jurisdictionCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastAssembledAt'
     */
    readonly lastAssembledAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LedgerEntryId'
     */
    readonly ledgerEntryId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<DossierRecord, DossierRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DossierRecord.Props = keyof DossierRecord.Props,
  > = $Osdk.Instance<DossierRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DossierRecord.Props = keyof DossierRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DossierRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'DossierRecord';
  primaryKeyApiName: 'dossierId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DossierRecord.ObjectSet;
    props: DossierRecord.Props;
    linksType: DossierRecord.Links;
    strictProps: DossierRecord.StrictProps;
    requiredProps: 'dossierId';
    apiName: 'DossierRecord';
    description: "A curated corporate/compliance dossier assembled from multiple registry and open-source data sources, representing a single entity's compliance profile.";
    displayName: 'Dossier Record';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      governingPolicies: $ObjectMetadata.Link<DisclosurePolicy, true>;
      provenanceRecords: $ObjectMetadata.Link<SourceProvenance, true>;
      subjectDossier: $ObjectMetadata.Link<AuditLedgerEntry, false>;
      targetDossier: $ObjectMetadata.Link<CorrectionRequest, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'dossierId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ConfidenceScore'
       */
      confidenceScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CorrectionRequestId'
       */
      correctionRequestId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DossierId'
       */
      dossierId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityName'
       */
      entityName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsLocked'
       */
      isLocked: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'JurisdictionCode'
       */
      jurisdictionCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastAssembledAt'
       */
      lastAssembledAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LedgerEntryId'
       */
      ledgerEntryId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.DossierRecord';
    status: 'ACTIVE';
    titleProperty: 'dossierId';
    type: 'object';
    visibility: undefined;
  };
}

export const DossierRecord = {
  type: 'object',
  apiName: 'DossierRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'dossierId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DossierRecord',
  },
} satisfies DossierRecord & { internalDoNotUseMetadata: { rid: string } } as DossierRecord;
