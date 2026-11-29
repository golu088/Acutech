import { AxiosCore, vGlobalAPIPath } from "../../../Base/baseEndPoints";

const ControllerPath: string = `/SYM/sym_user_permissions`;
const fullPathv1 = `${vGlobalAPIPath}/v1${ControllerPath}`;

// Added By Sakshi On 23 july 2025
export const GetUserPermissionEP = async (
    web_page_url: string,
    status: boolean = true,
    installation_id: number,
    org_id: number,
    json_filter: string
) => {
    try {
        const res = await AxiosCore.get(
            `${fullPathv1}/GetUserPermission?web_page_url=${web_page_url}&status=${status}&installation_id=${installation_id}&org_id=${org_id}&json_filter=${json_filter}`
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

