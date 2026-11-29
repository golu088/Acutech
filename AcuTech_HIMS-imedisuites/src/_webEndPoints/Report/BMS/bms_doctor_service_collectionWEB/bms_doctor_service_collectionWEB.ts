import { AxiosCore, vReportAPIPath } from "../../../Base/baseEndPoints";

const ControllerPath = `/BMS/bms_doctor_service_collection`;
const fullPathv1 = `${vReportAPIPath}/v1${ControllerPath}`;

export const GetDoctorServiceWiseReportEP = async (
    doctor_id: string | null | number,
    from_date: string,
    to_date: string,
    bill_type: string,
    department_group_code: string | null | number,
    status: boolean,
    installation_id: number = 1,
    org_id: number = 5,
    json_filter: string,
) => {
    try {
        const res = await AxiosCore.get(
            `${fullPathv1}/GetDoctorServiceWiseReport?doctor_id=${doctor_id}&from_date=${from_date}&to_date=${to_date}&bill_type=${bill_type}&department_group_code=${department_group_code}&status=${status}&installation_id=${installation_id}&org_id=${org_id}&json_filter=${json_filter}`,
        );

        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data };
        }
    } catch (error) {
        // return error;
    }
};
export const GetDoctorSummarisedReportEP = async (
    from_date: string,
    to_date: string,
    department_group_code: string | null | number,
    status: boolean,
    installation_id: number = 1,
    org_id: number = 5,
    json_filter: string,
) => {
    try {
        const res = await AxiosCore.get(
            `${fullPathv1}/GetDoctorSummarisedReport?from_date=${from_date}&to_date=${to_date}&department_group_code=${department_group_code}&status=${status}&installation_id=${installation_id}&org_id=${org_id}&json_filter=${json_filter}`,
        );

        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data };
        }
    } catch (error) {
        // return error;
    }
};
