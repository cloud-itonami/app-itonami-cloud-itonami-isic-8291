import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { DossierRecord } from './DossierRecord.js';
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

export namespace SourceProvenance {
  export type PropertyKeys =
    | 'createdAt'
    | 'dossierId'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'lastRetrievedAt'
    | 'licenseType'
    | 'provenanceId'
    | 'reliabilityRating'
    | 'retrievalMethod'
    | 'sourceName'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly dossierRecord: $SingleLinkAccessor<DossierRecord>;
  }

  export interface Props {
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
    readonly dossierId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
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
     *   display name: 'LastRetrievedAt'
     */
    readonly lastRetrievedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LicenseType'
     */
    readonly licenseType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProvenanceId'
     */
    readonly provenanceId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ReliabilityRating'
     */
    readonly reliabilityRating: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RetrievalMethod'
     */
    readonly retrievalMethod: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceName'
     */
    readonly sourceName: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<SourceProvenance, SourceProvenance.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SourceProvenance.Props = keyof SourceProvenance.Props,
  > = $Osdk.Instance<SourceProvenance, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SourceProvenance.Props = keyof SourceProvenance.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SourceProvenance extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SourceProvenance';
  primaryKeyApiName: 'provenanceId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SourceProvenance.ObjectSet;
    props: SourceProvenance.Props;
    linksType: SourceProvenance.Links;
    strictProps: SourceProvenance.StrictProps;
    requiredProps: 'provenanceId';
    apiName: 'SourceProvenance';
    description: 'Metadata about a data source contributing to a dossier, including licensing terms, retrieval method, and reliability rating.';
    displayName: 'Source Provenance';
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
      dossierRecord: $ObjectMetadata.Link<DossierRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'provenanceId';
    primaryKeyType: 'string';
    properties: {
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
      dossierId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'LastRetrievedAt'
       */
      lastRetrievedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LicenseType'
       */
      licenseType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProvenanceId'
       */
      provenanceId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReliabilityRating'
       */
      reliabilityRating: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RetrievalMethod'
       */
      retrievalMethod: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceName'
       */
      sourceName: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.SourceProvenance';
    status: 'ACTIVE';
    titleProperty: 'provenanceId';
    type: 'object';
    visibility: undefined;
  };
}

export const SourceProvenance = {
  type: 'object',
  apiName: 'SourceProvenance',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'provenanceId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SourceProvenance',
  },
} satisfies SourceProvenance & { internalDoNotUseMetadata: { rid: string } } as SourceProvenance;
