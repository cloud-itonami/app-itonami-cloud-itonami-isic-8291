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

export namespace CorrectionRequest {
  export type PropertyKeys =
    | 'correctionRequestId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'requestedChange'
    | 'requesterIdentityHash'
    | 'status'
    | 'submittedAt'
    | 'targetDossierId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly correctionRequests: DossierRecord.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CorrectionRequestId'
     */
    readonly correctionRequestId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'RequestedChange'
     */
    readonly requestedChange: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequesterIdentityHash'
     */
    readonly requesterIdentityHash: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SubmittedAt'
     */
    readonly submittedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TargetDossierId'
     */
    readonly targetDossierId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<CorrectionRequest, CorrectionRequest.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CorrectionRequest.Props = keyof CorrectionRequest.Props,
  > = $Osdk.Instance<CorrectionRequest, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CorrectionRequest.Props = keyof CorrectionRequest.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CorrectionRequest extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CorrectionRequest';
  primaryKeyApiName: 'correctionRequestId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CorrectionRequest.ObjectSet;
    props: CorrectionRequest.Props;
    linksType: CorrectionRequest.Links;
    strictProps: CorrectionRequest.StrictProps;
    requiredProps: 'correctionRequestId';
    apiName: 'CorrectionRequest';
    description: 'A data-subject-initiated request to review, correct, or dispute a record held in a dossier, always escalated through the disclosure governor.';
    displayName: 'Correction Request';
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
      correctionRequests: $ObjectMetadata.Link<DossierRecord, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'correctionRequestId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CorrectionRequestId'
       */
      correctionRequestId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'RequestedChange'
       */
      requestedChange: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequesterIdentityHash'
       */
      requesterIdentityHash: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SubmittedAt'
       */
      submittedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetDossierId'
       */
      targetDossierId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.CorrectionRequest';
    status: 'ACTIVE';
    titleProperty: 'correctionRequestId';
    type: 'object';
    visibility: undefined;
  };
}

export const CorrectionRequest = {
  type: 'object',
  apiName: 'CorrectionRequest',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'correctionRequestId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CorrectionRequest',
  },
} satisfies CorrectionRequest & { internalDoNotUseMetadata: { rid: string } } as CorrectionRequest;
