import { AxiosCore, vFormsAPIPath } from "@acutech_WEP/Base/baseEndPoints";

const ControllerPath: string = `/SYM/sym_user_types`;
const fullPathv1 = `${vFormsAPIPath}/v1${ControllerPath}`;


export const GetUserTypeEP = async (
    flag?: string | null,
    status?: boolean,
    org_id?: number,
    installation_id?: number
) => {
    try {
        const res = await AxiosCore.get(
            `${fullPathv1}/GetUserType?flag=${flag}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`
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