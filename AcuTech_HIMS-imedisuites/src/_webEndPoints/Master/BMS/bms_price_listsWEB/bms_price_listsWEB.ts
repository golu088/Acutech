import { AxiosCore, vMasterAPIPath } from "@acutech_WEP/Base/baseEndPoints";

const ControllerPath = `/BMS/bms_price_lists`;

const fullPathv1 = `${vMasterAPIPath}/v1${ControllerPath}`


export const InsertUpdatePriceListEP = async (request: any) => {
    try {
        const res = await AxiosCore.post(`${fullPathv1}/InsertUpdatePriceList`, request);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {
        return error;
    }
};



export const GetItemPriceListFacilityWiseEP = async (flag: string | null = null, item_id: number, price_list_id: number, facility_id: number, status: boolean, userId: number = 0, session_id: string | null = null, language_id: number, location_id: number, org_id: number, installation_id: number, json_filter: string | null = null) => {

    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetItemPriceListFacilityWise?flag=${flag}&item_id=${item_id}&price_list_id=${price_list_id}&facility_id=${facility_id}&status=${status}&userId=${userId}&session_id=${session_id}&language_id=${language_id}&location_id=${location_id}&org_id=${org_id}&installation_id=${installation_id}&json_filter=${json_filter}`);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {
        return error;
    }
};
export const GetItemPriceListWithFacilityEP = async (flag: string | null, price_list_id: number | null = 0, department_group_ids: string | null = "", department_ids: string | null = "", sort_by: string | null = "", search_string: string | null = "", status: boolean, userId: number, session_id: string | null, language_id: number, location_id: number, org_id: number, installation_id: number, json_filter: string | null) => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetItemPriceListWithFacility?flag=${flag}&price_list_id=${price_list_id}&department_group_ids=${department_group_ids}&department_ids=${department_ids}&sort_by=${sort_by}&search_string=${search_string}&status=${status}&userId=${userId}&session_id=${session_id}&language_id=${language_id}&location_id=${location_id}&org_id=${org_id}&installation_id=${installation_id}&json_filter=${json_filter}`);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {
        return error;
    }
};
export const GetPriceNameListEP = async (flag: string | null, from_date: string, to_date: string, search_string: string = "", status: boolean) => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetPriceNameList?flag=${flag}&from_date=${from_date}&to_date=${to_date}&search_string=${search_string}&status=${status}`);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {
        return error;
    }
};
export const GetPriceNameListDetailsEP = async (flag: string | null, price_list_id: number | null | undefined, status: boolean, userId: number, session_id: string | null, language_id: number, location_id: number, org_id: number, installation_id: number, json_filter: string | null
) => {
    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetPriceNameListDetails?flag=${flag}&price_list_id=${price_list_id}&status=${status}&userId=${userId}&session_id=${session_id}&language_id=${language_id}&location_id=${location_id}&org_id=${org_id}&installation_id=${installation_id}&json_filter=${json_filter}`);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {
        return error;
    }
};