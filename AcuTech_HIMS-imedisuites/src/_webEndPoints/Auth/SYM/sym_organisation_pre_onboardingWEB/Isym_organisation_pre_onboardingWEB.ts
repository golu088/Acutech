// ── Diagnostics ──────────────────────────────────────────────────────────────

export interface IDiagnosticsClient {
  browser: string;
  os: string;
  appMode: string;
  ipAddress: string;
}

export interface IDiagnosticsMachine {
  serverName: string;
  ipAddress: string;
  osVersion: string;
  cpuUsagePercent: number;
  memoryUsagePercent: number;
  totalAvailableMemory: number;
  currentMachineId: string;
}

export interface IDiagnosticsLicense {
  type: string;
  issuedTo: string;
  expiryDate: string;
  daysRemaining: number;
  hoursRemaining: number;
  status: string;
  title: string;
  message: string;
  errorCode: string;
}

export interface IDiagnosticsDatabase {
  server: string;
  name: string;
  status: string;
  responseTimeMs: number;
  activeConnections: number;
  lastBackupTime: string;
  sizeMb: number;
  health: string;
}

export interface IDiagnosticsResponse {
  client: IDiagnosticsClient;
  machine: IDiagnosticsMachine;
  license: IDiagnosticsLicense;
  database: IDiagnosticsDatabase;
}