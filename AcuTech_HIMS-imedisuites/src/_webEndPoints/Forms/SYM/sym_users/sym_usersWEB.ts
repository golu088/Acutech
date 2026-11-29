import { AxiosCore, vFormsAPIPath } from "@acutech_WEP/Base/baseEndPoints";
import { IInsertUpdateUser, IInsertUpdateUserDataFilterEP, IInsertUpdateUserExcludeFunEP, IInsertUpdateUserSegmentExcludeFunEP } from "./Isym_usersWEB";

const ControllerPath: string = `/SYM/sym_users`;
const fullPathv1 = `${vFormsAPIPath}/v1${ControllerPath}`;


export const GetUserListEP = async (
    flag?: string | null,
    status?: boolean,
    org_id?: number,
    installation_id?: number,
    json_filter?: string | null
) => {
    try {
        const res = await AxiosCore.get(
            `${fullPathv1}/GetUserList?flag=${flag}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&json_filter=${json_filter}`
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

export const GetUserDetailsEP = async (
    flag?: string | null,
    v_user_id?: number | null,
    user_id?: string | number | null,
    status?: boolean,
    org_id?: number,
    installation_id?: number
) => {
    try {
        const res = await AxiosCore.get(
            `${fullPathv1}/GetUserDetails?flag=${flag}&v_user_id=${v_user_id}&user_id=${user_id}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`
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


export const InsertUpdateUserEP = async (jsonObj: IInsertUpdateUser) => {

    try {
        const res = await AxiosCore.post(`${fullPathv1}/InsertUpdateUserNew`, jsonObj);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {
        return error;
    }
};

export const InsertUpdateUserExcludeFunEP = async (jsonObj: IInsertUpdateUserExcludeFunEP) => {

    try {
        const res = await AxiosCore.post(`${fullPathv1}/InsertUpdateUserExcludeFun`, jsonObj);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {
        return error;
    }
};


export const InsertUpdateUserDataFilterEP = async (jsonObj: IInsertUpdateUserDataFilterEP) => {

    try {
        const res = await AxiosCore.post(`${fullPathv1}/InsertUpdateUserDataFilter`, jsonObj);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {
        return error;
    }
};


export const InsertUpdateUserSegmentExcludeFunEP = async (jsonObj: IInsertUpdateUserSegmentExcludeFunEP) => {

    try {
        const res = await AxiosCore.post(`${fullPathv1}/InsertUpdateUserSegmentExcludeFun`, jsonObj);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {
        return error;
    }
};