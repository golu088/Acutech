import { AxiosCore, vGlobalAPIPath } from "../../../Base/baseEndPoints";

const ControllerPath = `/EMR/emr_room`;
const fullPathv1 = `${vGlobalAPIPath}/v1${ControllerPath}`



export const GetRoomDisplayGroupByEmpIdsEP = async (
    employee_ids:string|number,
    from_date:string,
    to_date:string,
    installation_id: number,
    org_id: number,
    status: boolean
) => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetRoomDisplayGroupByEmpIds?employee_ids=${employee_ids}&from_date=${from_date}&to_date=${to_date}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }
    } catch (error) {
        return error;
    }
};

export const GetRoomByDisplayGroupIdsEP = async (
    display_group_ids:string,
    from_date:string,
    to_date:string,
    installation_id: number,
    org_id: number,
    status: boolean
) => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetRoomByDisplayGroupIds?display_group_ids=${display_group_ids}&from_date=${from_date}&to_date=${to_date}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }
    } catch (error) {
        return error;
    }
};