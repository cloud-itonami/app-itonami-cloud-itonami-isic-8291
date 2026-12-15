import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { DossierRecord } from './DossierRecord.js';
import type { LicensedEntitlement } from './LicensedEntitlement.js';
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

export namespace DisclosurePolicy {
  export type PropertyKeys =
    | 'confidenceFloor'
    | 'createdAt'
    | 'dossierId'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'highStakesGateEnabled'
    | 'policyId'
    | 'policyName'
    | 'scopeGateEnabled'
    | 'sourceBasisRequired'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly authorizedEntitlements: LicensedEntitlement.ObjectSet;
    readonly dossierRecords: $SingleLinkAccessor<DossierRecord>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ConfidenceFloor'
     */
    readonly confidenceFloor: $PropType['double'] | undefined;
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
     *   display name: 'HighStakesGateEnabled'
     */
    readonly highStakesGateEnabled: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PolicyId'
     */
    readonly policyId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'PolicyName'
     */
    readonly policyName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScopeGateEnabled'
     */
    readonly scopeGateEnabled: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceBasisRequired'
     */
    readonly sourceBasisRequired: $PropType['boolean'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<DisclosurePolicy, DisclosurePolicy.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DisclosurePolicy.Props = keyof DisclosurePolicy.Props,
  > = $Osdk.Instance<DisclosurePolicy, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DisclosurePolicy.Props = keyof DisclosurePolicy.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DisclosurePolicy extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'DisclosurePolicy';
  primaryKeyApiName: 'policyId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DisclosurePolicy.ObjectSet;
    props: DisclosurePolicy.Props;
    linksType: DisclosurePolicy.Links;
    strictProps: DisclosurePolicy.StrictProps;
    requiredProps: 'policyId';
    apiName: 'DisclosurePolicy';
    description: 'A policy document defining which dossier columns may be disclosed, to whom, under what licensing entitlement, and with what confidence floor.';
    displayName: 'Disclosure Policy';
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
      authorizedEntitlements: $ObjectMetadata.Link<LicensedEntitlement, true>;
      dossierRecords: $ObjectMetadata.Link<DossierRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'policyId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ConfidenceFloor'
       */
      confidenceFloor: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'HighStakesGateEnabled'
       */
      highStakesGateEnabled: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PolicyId'
       */
      policyId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PolicyName'
       */
      policyName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScopeGateEnabled'
       */
      scopeGateEnabled: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceBasisRequired'
       */
      sourceBasisRequired: $PropertyDef<'boolean', 'nullable', 'single'>;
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
    rid: 'ri.DisclosurePolicy';
    status: 'ACTIVE';
    titleProperty: 'policyId';
    type: 'object';
    visibility: undefined;
  };
}

export const DisclosurePolicy = {
  type: 'object',
  apiName: 'DisclosurePolicy',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'policyId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DisclosurePolicy',
  },
} satisfies DisclosurePolicy & { internalDoNotUseMetadata: { rid: string } } as DisclosurePolicy;
