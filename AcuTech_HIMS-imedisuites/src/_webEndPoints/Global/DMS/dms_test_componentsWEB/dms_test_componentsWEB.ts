import { AxiosCore, vGlobalAPIPath } from "../../../Base/baseEndPoints";


const ControllerPath = `/DMS/dms_test_components`;
const fullPathv1 = `${vGlobalAPIPath}/v1${ControllerPath}`

export const GetTestComponentEP = async (status: boolean) => {

    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetTestComponent?status=${status}`);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {

        return error;
    }
};
