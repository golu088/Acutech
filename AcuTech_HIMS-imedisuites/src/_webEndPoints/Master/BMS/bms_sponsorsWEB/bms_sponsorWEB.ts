import { AxiosCore, vMasterAPIPath } from "../../../Base/baseEndPoints";
import { IjsonobjItem, IJsonObjSponsor } from "./Ibms_sponsorWEB";


const ControllerPath = `/BMS/bms_sponsors`;
const fullPathv1 = `${vMasterAPIPath}/v1${ControllerPath}`

export const GetSponsorListEP = async (from_date?: Date | string, to_date?: Date | string, search_string: string = '', status?: boolean, org_id?: number, installation_id?: number) => {

    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetSponsorList?from_date=${from_date}&to_date=${to_date}&search_string=${search_string}&status=${status}&&org_id=${org_id}&installation_id=${installation_id}`);

        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {

        return error;
    }
};
export const GetSponsorLocationDetailsEP = async (flag_for: string, sponsor_id: number, sponsor_location_id: number, status: boolean) => {

    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetSponsorLocationDetails?flag_for=${flag_for}&sponsor_id=${sponsor_id}&sponsor_location_id=${sponsor_location_id}&status=${status}`);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {
        return error;
    }
};

export const GetSponsorDetailsEP = async (sponsor_id: number | null | undefined, status: boolean) => {

    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetSponsorDetails?sponsor_id=${sponsor_id}&status=${status}`);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {
        return error;
    }
};

export const InsertUpdateSponsorEP = async (jsonObj: IJsonObjSponsor) => {

    try {
        const res = await AxiosCore.post(`${fullPathv1}/InsertUpdateSponsor`, jsonObj);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {
        return error;
    }
};
export const InsertUpdateSponsorItemListEP = async (jsonObj: IjsonobjItem) => {

    try {
        const res = await AxiosCore.post(`${fullPathv1}/InsertUpdateSponsorItemList`, jsonObj);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {
        return error;
    }
};