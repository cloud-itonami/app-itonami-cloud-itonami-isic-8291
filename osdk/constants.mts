export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-8291" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-829-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.compliancecorporateintelligence" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic8291" as const;
export const ONTOLOGY_DISPLAY_NAME = "Corporate Compliance Intelligence Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.4 8291 collection-agency and credit-bureau operations, governing dossier assembly, disclosure gating, audit-ledger integrity, and data-subject correction workflows." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/compliance-corporate-intelligence-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "DossierRecord": "dossierId",
  "DisclosurePolicy": "policyId",
  "AuditLedgerEntry": "ledgerEntryId",
  "CorrectionRequest": "correctionRequestId",
  "SourceProvenance": "provenanceId",
  "LicensedEntitlement": "entitlementId"
} as const;
export const ACTION_BINDINGS = {
  "assemble-dossier": {
    "objectType": "DossierRecord",
    "primaryKey": "dossierId"
  },
  "evaluate-disclosure": {
    "objectType": "DisclosurePolicy",
    "primaryKey": "policyId"
  },
  "submit-correction": {
    "objectType": "CorrectionRequest",
    "primaryKey": "correctionRequestId"
  },
  "seal-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "ledgerEntryId"
  },
  "revoke-entitlement": {
    "objectType": "LicensedEntitlement",
    "primaryKey": "entitlementId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
