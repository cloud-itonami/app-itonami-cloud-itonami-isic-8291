import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { DisclosurePolicy } from './DisclosurePolicy.js';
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

export namespace LicensedEntitlement {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entitlementId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isActive'
    | 'operatorIdentityHash'
    | 'policyId'
    | 'scopeBoundaries'
    | 'updatedAt'
    | 'validationDigest'
    | 'validFrom'
    | 'validUntil';

  export interface Links {
    readonly governingPolicy: $SingleLinkAccessor<DisclosurePolicy>;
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
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntitlementId'
     */
    readonly entitlementId: $PropType['string'];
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
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OperatorIdentityHash'
     */
    readonly operatorIdentityHash: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PolicyId'
     */
    readonly policyId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScopeBoundaries'
     */
    readonly scopeBoundaries: $PropType['string'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'ValidFrom'
     */
    readonly validFrom: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidUntil'
     */
    readonly validUntil: $PropType['timestamp'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<LicensedEntitlement, LicensedEntitlement.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LicensedEntitlement.Props = keyof LicensedEntitlement.Props,
  > = $Osdk.Instance<LicensedEntitlement, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LicensedEntitlement.Props = keyof LicensedEntitlement.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface LicensedEntitlement extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'LicensedEntitlement';
  primaryKeyApiName: 'entitlementId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: LicensedEntitlement.ObjectSet;
    props: LicensedEntitlement.Props;
    linksType: LicensedEntitlement.Links;
    strictProps: LicensedEntitlement.StrictProps;
    requiredProps: 'entitlementId';
    apiName: 'LicensedEntitlement';
    description: 'A contractual entitlement granting a qualified operator access to specific dossier columns under defined scope boundaries.';
    displayName: 'Licensed Entitlement';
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
      governingPolicy: $ObjectMetadata.Link<DisclosurePolicy, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entitlementId';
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
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntitlementId'
       */
      entitlementId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperatorIdentityHash'
       */
      operatorIdentityHash: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PolicyId'
       */
      policyId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScopeBoundaries'
       */
      scopeBoundaries: $PropertyDef<'string', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'ValidFrom'
       */
      validFrom: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidUntil'
       */
      validUntil: $PropertyDef<'timestamp', 'nullable', 'single'>;
    };
    rid: 'ri.LicensedEntitlement';
    status: 'ACTIVE';
    titleProperty: 'entitlementId';
    type: 'object';
    visibility: undefined;
  };
}

export const LicensedEntitlement = {
  type: 'object',
  apiName: 'LicensedEntitlement',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entitlementId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.LicensedEntitlement',
  },
} satisfies LicensedEntitlement & { internalDoNotUseMetadata: { rid: string } } as LicensedEntitlement;
