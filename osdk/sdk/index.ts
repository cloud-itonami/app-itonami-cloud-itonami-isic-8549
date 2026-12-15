export {
  deactivateTrainingProvider,
  issueCertification,
  registerStudentIntake,
  renewInstructorLicense,
  sealAuditLedgerEntry,
  submitRegulatoryAssessment,
} from './ontology/actions.js';
export * as $Actions from './ontology/actions.js';
export {} from './ontology/agents.js';
export * as $Agents from './ontology/agents.js';
export { DomainGovernedArtifact } from './ontology/interfaces.js';
export * as $Interfaces from './ontology/interfaces.js';
export {
  AuditLedgerEntry,
  CertificationRecord,
  InstructorLicense,
  RegulatoryAssessment,
  StudentIntakeRecord,
  TrainingProvider,
} from './ontology/objects.js';
export * as $Objects from './ontology/objects.js';
export {} from './ontology/queries.js';
export * as $Queries from './ontology/queries.js';
export { $osdkMetadata } from './OntologyMetadata.js';
export { $branch, $ontologyRid } from './OntologyMetadata.js';
