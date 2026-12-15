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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-791 under ADR-2608130100 and ADR-0093.",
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

export const objItineraryBooking = defineObject({
  apiName: "ItineraryBooking",
  displayName: "Itinerary Booking",
  pluralDisplayName: "Itinerary Bookings",
  description: "A proposed or confirmed travel itinerary booking record within the agency coordination scope.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    bookingReference: str(),
    travelerCount: int(),
    estimatedCost: dbl(),
    departureDate: ts(),
    isConfirmed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBookingStatusRecord = defineObject({
  apiName: "BookingStatusRecord",
  displayName: "Booking Status Record",
  pluralDisplayName: "Booking Status Records",
  description: "Tracks the lifecycle state of a booking through the propose-only coordination workflow.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    currentPhase: str(),
    statusTimestamp: ts(),
    governorCheckPassed: bool(),
    retryCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTravelSupplyCoordination = defineObject({
  apiName: "TravelSupplyCoordination",
  displayName: "Travel Supply Coordination",
  pluralDisplayName: "Travel Supply Coordinations",
  description: "Represents coordination of travel supply resources such as transport, accommodation, and tour packages.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    supplyType: str(),
    supplierCode: str(),
    capacityAvailable: int(),
    unitPrice: dbl(),
    isAvailable: bool(),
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
  description: "Append-only journal entry recording governance decisions and coordination actions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionType: str(),
    actorIdentity: str(),
    occurredAt: ts(),
    governorVerdict: str(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRolloutPhase = defineObject({
  apiName: "RolloutPhase",
  displayName: "Rollout Phase",
  pluralDisplayName: "Rollout Phases",
  description: "Defines a phase in the 0-to-3 rollout progression for the booking coordination actor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseNumber: int(),
    phaseLabel: str(),
    activatedAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorCheckResult = defineObject({
  apiName: "GovernorCheckResult",
  displayName: "Governor Check Result",
  pluralDisplayName: "Governor Check Results",
  description: "Result of one of the three HARD governor checks: booking-verification, effect, or scope-exclusion.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    checkName: str(),
    passed: bool(),
    checkedAt: ts(),
    severity: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHasBookingStatus = defineLink({
  apiName: "hasBookingStatus",
  one: {
    object: objItineraryBooking,
    metadata: {
      apiName: "statusRecords",
      displayName: "statusRecords",
      pluralDisplayName: "statusRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBookingStatusRecord,
    metadata: {
      apiName: "booking",
      displayName: "booking",
      pluralDisplayName: "booking",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCoordinatesSupply = defineLink({
  apiName: "coordinatesSupply",
  one: {
    object: objItineraryBooking,
    metadata: {
      apiName: "supplyCoordinations",
      displayName: "supplyCoordinations",
      pluralDisplayName: "supplyCoordinations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTravelSupplyCoordination,
    metadata: {
      apiName: "booking",
      displayName: "booking",
      pluralDisplayName: "booking",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLoggedInLedger = defineLink({
  apiName: "loggedInLedger",
  one: {
    object: objBookingStatusRecord,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "statusRecord",
      displayName: "statusRecord",
      pluralDisplayName: "statusRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernedByPhase = defineLink({
  apiName: "governedByPhase",
  one: {
    object: objBookingStatusRecord,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRolloutPhase,
    metadata: {
      apiName: "statusRecord",
      displayName: "statusRecord",
      pluralDisplayName: "statusRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVerifiedByCheck = defineLink({
  apiName: "verifiedByCheck",
  one: {
    object: objBookingStatusRecord,
    metadata: {
      apiName: "checkResults",
      displayName: "checkResults",
      pluralDisplayName: "checkResults",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorCheckResult,
    metadata: {
      apiName: "statusRecord",
      displayName: "statusRecord",
      pluralDisplayName: "statusRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionProposeItineraryBooking = defineCreateObjectAction({
  objectType: objItineraryBooking,
  apiName: "propose-itinerary-booking",
  displayName: "Propose Itinerary Booking",
  description: "Creates a new itinerary booking proposal within the closed operation set. Subject to governor scope-exclusion check.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    bookingReference: reqStr(),
    travelerCount: reqInt(),
    estimatedCost: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateBookingStatus = defineCreateObjectAction({
  objectType: objBookingStatusRecord,
  apiName: "update-booking-status",
  displayName: "Update Booking Status",
  description: "Transitions the booking status record to a new lifecycle phase. Requires booking-verification governor check.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    currentPhase: reqStr(),
    statusTimestamp: reqTs(),
    governorCheckPassed: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReserveTravelSupply = defineCreateObjectAction({
  objectType: objTravelSupplyCoordination,
  apiName: "reserve-travel-supply",
  displayName: "Reserve Travel Supply",
  description: "Reserves capacity for a travel supply resource linked to an active booking coordination.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    supplyType: reqStr(),
    supplierCode: reqStr(),
    capacityAvailable: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-entry",
  displayName: "Append Audit Entry",
  description: "Appends an immutable entry to the audit-first ledger recording a governance decision or coordination action.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionType: reqStr(),
    actorIdentity: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateRolloutPhase = defineCreateObjectAction({
  objectType: objRolloutPhase,
  apiName: "activate-rollout-phase",
  displayName: "Activate Rollout Phase",
  description: "Activates the next rollout phase (0 through 3) for the booking coordination actor.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseNumber: reqInt(),
    phaseLabel: reqStr(),
    activatedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunGovernorCheck = defineCreateObjectAction({
  objectType: objGovernorCheckResult,
  apiName: "run-governor-check",
  displayName: "Run Governor Check",
  description: "Executes one of the three HARD governor checks against a booking status record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    checkName: reqStr(),
    passed: reqBool(),
    checkedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
