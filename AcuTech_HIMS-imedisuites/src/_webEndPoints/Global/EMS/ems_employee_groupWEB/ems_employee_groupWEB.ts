import { AxiosCore, vGlobalAPIPath } from "@acutech_WEP/Base/baseEndPoints";

const ControllerPath = `/EMS/ems_employee_group`;
const fullPathv1 = `${vGlobalAPIPath}/v1${ControllerPath}`


export const GetEmployeeGroupWithDetailsEP = async (
    flag: string = '',
    employee_group_id: number = 0,
    specialization_id: number = 0,
    status: boolean = true,
    org_id: number = 5,
    installation_id: number = 1) => {
    // Added By Sakshi On 07-may-2025

    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetEmployeeGroupWithDetails?flag=${flag}&employee_group_id=${employee_group_id}&specialization_id=${specialization_id}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {
    }

};
