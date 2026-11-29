import { AxiosCore, vGlobalAPIPath } from "../../../Base/baseEndPoints";
import type { IGHeartbeatRequest, IGHeartbeatResponse } from "./Isym_systemWEB";

const ControllerPath: string = `/SYM/sym_system`;
const fullPathv1 = `${vGlobalAPIPath}/v1${ControllerPath}`;

/**
 * POST /Global/api/v1/SYM/sym_system/GHeartbeat
 * Heartbeat check used to verify service connectivity and system mode.
 */
export const GHeartbeatEP = async (): Promise<IGHeartbeatResponse> => {
    const payload: IGHeartbeatRequest = {
        session_id: "string",
        user_login_id: 0,
    };

    try {
        const res = await AxiosCore.post(`${fullPathv1}/GHeartbeat`, payload, {
            headers: {
                Accept: "*/*",
                "Content-Type": "application/json",
            },
        });

        try {
            return { ...res.data, data: res.data.data } as IGHeartbeatResponse;
        } catch {
            return { ...res.data } as IGHeartbeatResponse;
        }
    } catch (error) {
        throw error;
    }
};
