/**
 * Interfaces for SYM / sym_system Web End Points.
 */

/** Request payload for GHeartbeat endpoint. */
export interface IGHeartbeatRequest {
    session_id: string;
    user_login_id: number;
}

/** System mode details (returned as JSON string inside IGHeartbeatData). */
export interface IGHeartbeatMode {
    type: string | null;
    message: string | null;
    description: string | null;
}

/** Heartbeat data payload (serialised as a JSON string in IGHeartbeatResponse.data). */
export interface IGHeartbeatData {
    isLogged: boolean;
    mode: IGHeartbeatMode;
}

/** Toast / notification config returned when action === "info". */
export interface IGHeartbeatMessage {
    isShow: boolean;
    toastType: string | null;
    exception: unknown;
    description: string | null;
    severity: string | null;
    toastId: string | null;
    containerId: string | null;
    targetUrl: string | null;
    targetFunction: string | null;
    autoClose: number | null;
    errorCode: string | null;
}

/** Response payload for GHeartbeat endpoint. */
export interface IGHeartbeatResponse {
    action: string;
    title: string;
    /** Serialised JSON string of IGHeartbeatData. */
    data: string;
    message: IGHeartbeatMessage | null;
}
