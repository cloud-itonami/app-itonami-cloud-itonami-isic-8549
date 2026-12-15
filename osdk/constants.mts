export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-8549" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-854-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.othereducationprovider" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic8549" as const;
export const ONTOLOGY_DISPLAY_NAME = "Other Education Provider Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 8549 (Other education n.e.c.) covering student intake, regulatory assessment, instructor licensing, and certification finalization for independent training providers." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/other-education-provider-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "StudentIntakeRecord": "entityId",
  "RegulatoryAssessment": "entityId",
  "InstructorLicense": "entityId",
  "CertificationRecord": "entityId",
  "TrainingProvider": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-student-intake": {
    "objectType": "StudentIntakeRecord",
    "primaryKey": "entityId"
  },
  "submit-regulatory-assessment": {
    "objectType": "RegulatoryAssessment",
    "primaryKey": "entityId"
  },
  "renew-instructor-license": {
    "objectType": "InstructorLicense",
    "primaryKey": "entityId"
  },
  "issue-certification": {
    "objectType": "CertificationRecord",
    "primaryKey": "entityId"
  },
  "seal-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "deactivate-training-provider": {
    "objectType": "TrainingProvider",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
