import { AxiosCore,AxiosPCore, vGlobalAPIPath } from "../../../Base/baseEndPoints";

const ControllerPath: string = `/SYM/sym_user_web_pages`;
const fullPathv1 = `${vGlobalAPIPath}/v1${ControllerPath}`;

export const GetJobUserWebPagesEP = async (
    status: boolean = true,
    org_id: number,
    installation_id: number,
    uToken?: string
) => {
    try {


        if (uToken) {
            AxiosCore.defaults.headers.common.Authorization = `Bearer ${uToken}`;
             AxiosPCore.defaults.headers.common.Authorization = `Bearer ${uToken}`;
        }
        const res = await AxiosCore.get(
            `${fullPathv1}/GetJobUserWebPages?status=${status}&org_id=${org_id ?? 0}&installation_id=${installation_id ?? 0}`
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
