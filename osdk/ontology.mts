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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-8549 under ADR-2608130100 and ADR-0093.",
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

export const objStudentIntakeRecord = defineObject({
  apiName: "StudentIntakeRecord",
  displayName: "Student Intake Record",
  pluralDisplayName: "Student Intake Records",
  description: "A student enrolled in an other-education training program, tracked from initial intake through completion.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    enrollmentDate: ts(),
    programCode: str(),
    jurisdictionCode: str(),
    completionStatus: bool(),
    gpaScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryAssessment = defineObject({
  apiName: "RegulatoryAssessment",
  displayName: "Regulatory Assessment",
  pluralDisplayName: "Regulatory Assessments",
  description: "A jurisdiction-specific regulatory evaluation of a training provider's compliance posture.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assessmentDate: ts(),
    jurisdictionCode: str(),
    complianceScore: dbl(),
    isCompliant: bool(),
    findingCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInstructorLicense = defineObject({
  apiName: "InstructorLicense",
  displayName: "Instructor License",
  pluralDisplayName: "Instructor Licenses",
  description: "A license record for an instructor authorized to teach under a training provider.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    licenseNumber: str(),
    issuedDate: ts(),
    expiryDate: ts(),
    isActive: bool(),
    screeningScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCertificationRecord = defineObject({
  apiName: "CertificationRecord",
  displayName: "Certification Record",
  pluralDisplayName: "Certification Records",
  description: "A final certification or completion certificate issued to a student upon program completion.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    certificateNumber: str(),
    issuedDate: ts(),
    finalScore: dbl(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTrainingProvider = defineObject({
  apiName: "TrainingProvider",
  displayName: "Training Provider",
  pluralDisplayName: "Training Providers",
  description: "An independent or community-based education provider operating under ISIC 8549 classification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    providerName: str(),
    registrationDate: ts(),
    jurisdictionCode: str(),
    isActive: bool(),
    totalEnrollments: int(),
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
  description: "An immutable audit trail entry recording a governance-relevant event in the provider lifecycle.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventTimestamp: ts(),
    eventType: str(),
    actorId: str(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkStudentEnrolledInProvider = defineLink({
  apiName: "studentEnrolledInProvider",
  one: {
    object: objStudentIntakeRecord,
    metadata: {
      apiName: "providerRecord",
      displayName: "providerRecord",
      pluralDisplayName: "providerRecord",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTrainingProvider,
    metadata: {
      apiName: "enrolledStudents",
      displayName: "enrolledStudents",
      pluralDisplayName: "enrolledStudents",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProviderSubjectToAssessment = defineLink({
  apiName: "providerSubjectToAssessment",
  one: {
    object: objTrainingProvider,
    metadata: {
      apiName: "regulatoryAssessments",
      displayName: "regulatoryAssessments",
      pluralDisplayName: "regulatoryAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryAssessment,
    metadata: {
      apiName: "assessedProvider",
      displayName: "assessedProvider",
      pluralDisplayName: "assessedProvider",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkInstructorAssignedToProvider = defineLink({
  apiName: "instructorAssignedToProvider",
  one: {
    object: objInstructorLicense,
    metadata: {
      apiName: "teachingProvider",
      displayName: "teachingProvider",
      pluralDisplayName: "teachingProvider",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTrainingProvider,
    metadata: {
      apiName: "licensedInstructors",
      displayName: "licensedInstructors",
      pluralDisplayName: "licensedInstructors",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStudentCertifiedByRecord = defineLink({
  apiName: "studentCertifiedByRecord",
  one: {
    object: objStudentIntakeRecord,
    metadata: {
      apiName: "certificationRecord",
      displayName: "certificationRecord",
      pluralDisplayName: "certificationRecord",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCertificationRecord,
    metadata: {
      apiName: "certifiedStudents",
      displayName: "certifiedStudents",
      pluralDisplayName: "certifiedStudents",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditEntryForProvider = defineLink({
  apiName: "auditEntryForProvider",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "auditedProvider",
      displayName: "auditedProvider",
      pluralDisplayName: "auditedProvider",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTrainingProvider,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterStudentIntake = defineCreateObjectAction({
  objectType: objStudentIntakeRecord,
  apiName: "register-student-intake",
  displayName: "Register Student Intake",
  description: "Creates a new student intake record and links it to the training provider.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    enrollmentDate: reqTs(),
    programCode: reqStr(),
    jurisdictionCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitRegulatoryAssessment = defineCreateObjectAction({
  objectType: objRegulatoryAssessment,
  apiName: "submit-regulatory-assessment",
  displayName: "Submit Regulatory Assessment",
  description: "Files a new jurisdiction-specific regulatory assessment against a training provider.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assessmentDate: reqTs(),
    jurisdictionCode: reqStr(),
    complianceScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRenewInstructorLicense = defineCreateObjectAction({
  objectType: objInstructorLicense,
  apiName: "renew-instructor-license",
  displayName: "Renew Instructor License",
  description: "Extends the expiry date of an instructor license after successful re-screening.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    licenseNumber: reqStr(),
    issuedDate: reqTs(),
    expiryDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueCertification = defineCreateObjectAction({
  objectType: objCertificationRecord,
  apiName: "issue-certification",
  displayName: "Issue Certification",
  description: "Issues a final certification record to a student upon successful program completion.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    certificateNumber: reqStr(),
    issuedDate: reqTs(),
    finalScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSealAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "seal-audit-ledger-entry",
  displayName: "Seal Audit Ledger Entry",
  description: "Marks an audit ledger entry as immutable, preventing further modification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventTimestamp: reqTs(),
    eventType: reqStr(),
    actorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivateTrainingProvider = defineCreateObjectAction({
  objectType: objTrainingProvider,
  apiName: "deactivate-training-provider",
  displayName: "Deactivate Training Provider",
  description: "Sets a training provider to inactive status, halting new student enrollments.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    providerName: reqStr(),
    registrationDate: reqTs(),
    jurisdictionCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
