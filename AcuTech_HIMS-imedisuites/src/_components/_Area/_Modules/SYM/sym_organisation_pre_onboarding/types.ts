// ── Re-export WebEndpoint types for convenience ─────────────────────────────
export type {
  IDiagnosticsClient,
  IDiagnosticsMachine,
  IDiagnosticsLicense,
  IDiagnosticsDatabase,
  IDiagnosticsResponse,
} from "@acutech_WEP/Auth/SYM/sym_organisation_pre_onboardingWEB/Isym_organisation_pre_onboardingWEB";

// ── Service connectivity ────────────────────────────────────────────────────

export interface IServiceConnectivityItem {
  id: "internet" | "auth" | "global" | "form";
  title: string;
  description: string;
  status: "connected" | "disconnected" | "loading";
  errorMessage?: string;
  /** GHeartbeat action ("success" | "info"). Drives warning colour when "info". */
  action?: string;
}