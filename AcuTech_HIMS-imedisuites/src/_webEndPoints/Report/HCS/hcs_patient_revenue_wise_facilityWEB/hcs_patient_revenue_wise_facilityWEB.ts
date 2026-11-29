import { AxiosCore, vReportAPIPath } from "../../../Base/baseEndPoints";

const ControllerPath = `/HCS/hcs_patient_revenue_wise_facility`;
const fullPathv1 = `${vReportAPIPath}/v1${ControllerPath}`;

export const GetPatientRevenueFacilityWiseEP = async (
    from_date: string,
    to_date: string,
    facility_id: number | null | string,
    item_type: string,
    ispackage: boolean,
    search_key: string,
    status: boolean,
    installation_id: number = 1,
    org_id: number = 5,
    json_filter: string,
) => {
    try {
        const res = await AxiosCore.get(
            `${fullPathv1}/GetPatientRevenueFacilityWise?from_date=${from_date}&to_date=${to_date}&facility_id=${facility_id}&item_type=${item_type}&ispackage=${ispackage}&search_key=${search_key}&status=${status}&installation_id=${installation_id}&org_id=${org_id}&json_filter=${json_filter}`,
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
export const GetPatientBedOccupancyReportEP = async (
    from_date: string,
    to_date: string,
    facility_id: number | null | string,
    search_key: string,
    status: boolean,
    installation_id: number = 1,
    org_id: number = 5,
    json_filter: string,
) => {
    try {
        const res = await AxiosCore.get(
            `${fullPathv1}/GetPatientBedOccupancyReport?from_date=${from_date}&to_date=${to_date}&facility_id=${facility_id}&search_key=${search_key}&status=${status}&installation_id=${installation_id}&org_id=${org_id}&json_filter=${json_filter}`,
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