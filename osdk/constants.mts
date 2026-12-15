export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-dnk" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.dnkmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Dnk" as const;
export const ONTOLOGY_DISPLAY_NAME = "Denmark Market-Entry Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for Denmark's public-sector market-entry and procurement compliance pipeline, covering engagement filings, governor checks, statutory obligations, and regional-culture catalog entries." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/dnk-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "EngagementFiling": "entityId",
  "GovernorCheckResult": "entityId",
  "StatutoryObligation": "entityId",
  "CultureCatalogEntry": "entityId",
  "MarketEntryPhase": "entityId",
  "AuditLedgerRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-engagement-filing": {
    "objectType": "EngagementFiling",
    "primaryKey": "entityId"
  },
  "run-governor-check": {
    "objectType": "GovernorCheckResult",
    "primaryKey": "entityId"
  },
  "register-culture-entry": {
    "objectType": "CultureCatalogEntry",
    "primaryKey": "entityId"
  },
  "advance-market-entry-phase": {
    "objectType": "MarketEntryPhase",
    "primaryKey": "entityId"
  },
  "append-audit-ledger-record": {
    "objectType": "AuditLedgerRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
