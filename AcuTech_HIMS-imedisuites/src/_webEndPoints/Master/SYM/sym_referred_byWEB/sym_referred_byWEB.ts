import { AxiosCore, vMasterAPIPath } from "../../../Base/baseEndPoints";



const ControllerPath = `/SYM/sym_referred_by`;
const fullPathv1 = `${vMasterAPIPath}/v1${ControllerPath}`

export const GetReferredByTypeEP = async (flag: string = '', status?: boolean, org_id?: number, installation_id?: number) => {

    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetReferredByType?flag=${flag}&status=${status}&&org_id=${org_id}&installation_id=${installation_id}`);

        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {

        return error;
    }
};

