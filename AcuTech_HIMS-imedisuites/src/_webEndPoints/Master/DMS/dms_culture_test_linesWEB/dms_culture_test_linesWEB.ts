import { AxiosCore, vMasterAPIPath } from "@acutech_WEP/Base/baseEndPoints";

const ControllerPath1 = `/DMS/dms_culture_test_lines`
const fullPathv = `${vMasterAPIPath}/v1${ControllerPath1}`
export const GetCultureTestLinesEP = async (culture_test_header_id: number | null | undefined) => {

    try {
        const res = await AxiosCore.get(`${fullPathv}/GetCultureTestLinesList?culture_test_header_id=${culture_test_header_id}`);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }

    } catch (error) {
        return error;
    }
};