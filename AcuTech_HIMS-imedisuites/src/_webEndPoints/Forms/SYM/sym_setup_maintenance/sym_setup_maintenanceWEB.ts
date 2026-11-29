import { AxiosCore, vFormsAPIPath } from "@acutech_WEP/Base/baseEndPoints";


const ControllerPath: string = `/SYM/sym_setup_maintenance`;
const fullPathv1 = `${vFormsAPIPath}/v1${ControllerPath}`;


export const GetProfileListEP = async (
    flag?: string | null,
    status?: boolean,
    org_id?: number,
    installation_id?: number
) => {
    try {
        const res = await AxiosCore.get(
            `${fullPathv1}/GetProfileList?flag=${flag}`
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

export const GetProfileFormEP = async (
    job_profile_master_id?:number|null,
    flag?: string | null,
    search_key?: string | null,
    status?: boolean,
    org_id?: number,
    installation_id?: number
) => {
    try {
        const res = await AxiosCore.get(
            `${fullPathv1}/GetProfileForm?job_profile_master_id=${job_profile_master_id}&flag=${flag}&search_key=${search_key}`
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



