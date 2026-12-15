import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-8291 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objDossierRecord = defineObject({
  apiName: "DossierRecord",
  displayName: "Dossier Record",
  pluralDisplayName: "Dossier Records",
  description: "A curated corporate/compliance dossier assembled from multiple registry and open-source data sources, representing a single entity's compliance profile.",
  primaryKeyPropertyApiName: "dossierId",
  titlePropertyApiName: "dossierId",
  implementsInterfaces: interfaceMapping,
  properties: {
    dossierId: str(),
    entityName: str(),
    jurisdictionCode: str(),
    confidenceScore: dbl(),
    lastAssembledAt: ts(),
    isLocked: bool(),
    correctionRequestId: str(),
    ledgerEntryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDisclosurePolicy = defineObject({
  apiName: "DisclosurePolicy",
  displayName: "Disclosure Policy",
  pluralDisplayName: "Disclosure Policys",
  description: "A policy document defining which dossier columns may be disclosed, to whom, under what licensing entitlement, and with what confidence floor.",
  primaryKeyPropertyApiName: "policyId",
  titlePropertyApiName: "policyId",
  implementsInterfaces: interfaceMapping,
  properties: {
    policyId: str(),
    policyName: str(),
    scopeGateEnabled: bool(),
    sourceBasisRequired: bool(),
    confidenceFloor: dbl(),
    highStakesGateEnabled: bool(),
    dossierId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An append-only, tamper-evident record of a governance decision, disclosure event, or correction request within the compliance pipeline.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    eventType: str(),
    actorIdentityHash: str(),
    occurredAt: ts(),
    payloadDigest: str(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCorrectionRequest = defineObject({
  apiName: "CorrectionRequest",
  displayName: "Correction Request",
  pluralDisplayName: "Correction Requests",
  description: "A data-subject-initiated request to review, correct, or dispute a record held in a dossier, always escalated through the disclosure governor.",
  primaryKeyPropertyApiName: "correctionRequestId",
  titlePropertyApiName: "correctionRequestId",
  implementsInterfaces: interfaceMapping,
  properties: {
    correctionRequestId: str(),
    requesterIdentityHash: str(),
    targetDossierId: str(),
    requestedChange: str(),
    submittedAt: ts(),
    status: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSourceProvenance = defineObject({
  apiName: "SourceProvenance",
  displayName: "Source Provenance",
  pluralDisplayName: "Source Provenances",
  description: "Metadata about a data source contributing to a dossier, including licensing terms, retrieval method, and reliability rating.",
  primaryKeyPropertyApiName: "provenanceId",
  titlePropertyApiName: "provenanceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    provenanceId: str(),
    sourceName: str(),
    retrievalMethod: str(),
    licenseType: str(),
    reliabilityRating: dbl(),
    lastRetrievedAt: ts(),
    dossierId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLicensedEntitlement = defineObject({
  apiName: "LicensedEntitlement",
  displayName: "Licensed Entitlement",
  pluralDisplayName: "Licensed Entitlements",
  description: "A contractual entitlement granting a qualified operator access to specific dossier columns under defined scope boundaries.",
  primaryKeyPropertyApiName: "entitlementId",
  titlePropertyApiName: "entitlementId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entitlementId: str(),
    operatorIdentityHash: str(),
    scopeBoundaries: str(),
    validFrom: ts(),
    validUntil: ts(),
    isActive: bool(),
    policyId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkDossierHasProvenance = defineLink({
  apiName: "dossierHasProvenance",
  one: {
    object: objDossierRecord,
    metadata: {
      apiName: "provenanceRecords",
      displayName: "provenanceRecords",
      pluralDisplayName: "provenanceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSourceProvenance,
    metadata: {
      apiName: "dossierRecord",
      displayName: "dossierRecord",
      pluralDisplayName: "dossierRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "dossierId",
});

export const linkDossierGovernedByPolicy = defineLink({
  apiName: "dossierGovernedByPolicy",
  one: {
    object: objDossierRecord,
    metadata: {
      apiName: "governingPolicies",
      displayName: "governingPolicies",
      pluralDisplayName: "governingPolicies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDisclosurePolicy,
    metadata: {
      apiName: "dossierRecords",
      displayName: "dossierRecords",
      pluralDisplayName: "dossierRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "dossierId",
});

export const linkPolicyAuthorizesEntitlement = defineLink({
  apiName: "policyAuthorizesEntitlement",
  one: {
    object: objDisclosurePolicy,
    metadata: {
      apiName: "authorizedEntitlements",
      displayName: "authorizedEntitlements",
      pluralDisplayName: "authorizedEntitlements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLicensedEntitlement,
    metadata: {
      apiName: "governingPolicy",
      displayName: "governingPolicy",
      pluralDisplayName: "governingPolicy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "policyId",
});

export const linkCorrectionTargetsDossier = defineLink({
  apiName: "correctionTargetsDossier",
  one: {
    object: objCorrectionRequest,
    metadata: {
      apiName: "correctionRequests",
      displayName: "correctionRequests",
      pluralDisplayName: "correctionRequests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDossierRecord,
    metadata: {
      apiName: "targetDossier",
      displayName: "targetDossier",
      pluralDisplayName: "targetDossier",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "correctionRequestId",
});

export const linkLedgerEntryRecordsEvent = defineLink({
  apiName: "ledgerEntryRecordsEvent",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDossierRecord,
    metadata: {
      apiName: "subjectDossier",
      displayName: "subjectDossier",
      pluralDisplayName: "subjectDossier",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "ledgerEntryId",
});

export const actionAssembleDossier = defineCreateObjectAction({
  objectType: objDossierRecord,
  apiName: "assemble-dossier",
  displayName: "Assemble Dossier",
  description: "Trigger a dossier assembly run that aggregates data from all linked source provenance records, computes the confidence score, and locks the dossier upon completion.",
  status: "active",
  parameterConfiguration: {
    dossierId: reqStr(),
    entityName: reqStr(),
    jurisdictionCode: reqStr(),
    confidenceScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateDisclosure = defineCreateObjectAction({
  objectType: objDisclosurePolicy,
  apiName: "evaluate-disclosure",
  displayName: "Evaluate Disclosure",
  description: "Run the six-check disclosure governor pipeline (scope-gate, source-basis, licensed-disclosure, confidence-floor, high-stakes-gate, correction-escalation) against a dossier and emit",
  status: "active",
  parameterConfiguration: {
    policyId: reqStr(),
    policyName: reqStr(),
    scopeGateEnabled: reqBool(),
    sourceBasisRequired: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitCorrection = defineCreateObjectAction({
  objectType: objCorrectionRequest,
  apiName: "submit-correction",
  displayName: "Submit Correction Request",
  description: "Create a new correction request on behalf of a data subject, automatically escalating it through the disclosure governor and recording the submission in the audit ledger.",
  status: "active",
  parameterConfiguration: {
    correctionRequestId: reqStr(),
    requesterIdentityHash: reqStr(),
    targetDossierId: reqStr(),
    requestedChange: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSealLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "seal-ledger-entry",
  displayName: "Seal Ledger Entry",
  description: "Mark an audit ledger entry as immutable by computing its final payload digest and setting the isImmutable flag, preventing any subsequent modification.",
  status: "active",
  parameterConfiguration: {
    ledgerEntryId: reqStr(),
    eventType: reqStr(),
    actorIdentityHash: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRevokeEntitlement = defineCreateObjectAction({
  objectType: objLicensedEntitlement,
  apiName: "revoke-entitlement",
  displayName: "Revoke Entitlement",
  description: "Deactivate a licensed entitlement, immediately blocking any further disclosures under that entitlement and recording the revocation in the audit ledger.",
  status: "active",
  parameterConfiguration: {
    entitlementId: reqStr(),
    operatorIdentityHash: reqStr(),
    scopeBoundaries: reqStr(),
    validFrom: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
