import { AxiosCore, vFormsAPIPath } from "@acutech_WEP/Base/baseEndPoints";
import { IInsertUpdateUserJobProfileWebpage, IInsertUpdateUserWebPageSegments } from "./Isym_job_profiles_masterWEB";

const ControllerPath: string = `/SYM/sym_job_profiles_master`;
const fullPathv1 = `${vFormsAPIPath}/v1${ControllerPath}`;


export const GetJobProfilesEP = async (
    flag?: string | null,
    status?: boolean,
    org_id?: number,
    installation_id?: number
) => {
    try {
        const res = await AxiosCore.get(
            `${fullPathv1}/GetJobProfiles?flag=${flag}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`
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

export const GetUserMasterJobProfileListEP = async (
    v_user_id?: number | null,
    flag?: string | null,
    status?: boolean,
    org_id?: number,
    installation_id?: number,
    json_filter?: string | null

) => {
    try {
        const res = await AxiosCore.get(
            `${fullPathv1}/GetUserMasterJobProfileList?v_user_id=${v_user_id}&flag=${flag}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&json_filter=${json_filter}`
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

export const GetUserJobProfileWebpageListEP = async (
    v_user_id?: number | null,
    job_profile_master_id?: number | null,
    flag?: string | null,
    status?: boolean,
    org_id?: number,
    installation_id?: number,
    json_filter?: string | null

) => {
    try {
        const res = await AxiosCore.get(
            `${fullPathv1}/GetUserJobProfileWebpageList?v_user_id=${v_user_id}&job_profile_master_id=${job_profile_master_id}&flag=${flag}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&json_filter=${json_filter}`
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

export const InsertUpdateUserJobProfileWebpageEP = async (jsonObj: IInsertUpdateUserJobProfileWebpage) => {

    try {
        const res = await AxiosCore.post(`${fullPathv1}/InsertUpdateUserJobProfileWebpage`, jsonObj);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {
        return error;
    }
};

export const GetUserWebPageSegmentsEP = async (
    web_page_id?: number | null,
    job_profile_master_id?: number | null,
    v_user_id?: number | null,
    flag?: string | null,
    status?: boolean,
    org_id?: number,
    installation_id?: number,
    json_filter?: string | null

) => {
    try {
        const res = await AxiosCore.get(
            `${fullPathv1}/GetUserWebPageSegments?web_page_id=${web_page_id}&v_user_id=${v_user_id}&job_profile_master_id=${job_profile_master_id}&flag=${flag}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&json_filter=${json_filter}`
        );

        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data };
        }
    } catch (error) {
       return error;
    }
};

export const InsertUpdateUserWebPageSegmentsEP = async (jsonObj: IInsertUpdateUserWebPageSegments) => {

    try {
        const res = await AxiosCore.post(`${fullPathv1}/InsertUpdateUserWebPageSegments`, jsonObj);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {
        return error;
    }
};
