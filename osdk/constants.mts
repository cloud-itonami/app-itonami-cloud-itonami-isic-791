export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-791" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-791-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.travelagencybookingcoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic791" as const;
export const ONTOLOGY_DISPLAY_NAME = "Travel Agency Booking Coordination Ontology" as const;
export const ONTOLOGY_SUMMARY = "ISIC Rev.5 Division 79.1 travel agency booking coordination ontology covering itinerary scheduling, booking status tracking, supply coordination, and audit-ledger governance." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/travel-agency-booking-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ItineraryBooking": "entityId",
  "BookingStatusRecord": "entityId",
  "TravelSupplyCoordination": "entityId",
  "AuditLedgerEntry": "entityId",
  "RolloutPhase": "entityId",
  "GovernorCheckResult": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "propose-itinerary-booking": {
    "objectType": "ItineraryBooking",
    "primaryKey": "entityId"
  },
  "update-booking-status": {
    "objectType": "BookingStatusRecord",
    "primaryKey": "entityId"
  },
  "reserve-travel-supply": {
    "objectType": "TravelSupplyCoordination",
    "primaryKey": "entityId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "activate-rollout-phase": {
    "objectType": "RolloutPhase",
    "primaryKey": "entityId"
  },
  "run-governor-check": {
    "objectType": "GovernorCheckResult",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
