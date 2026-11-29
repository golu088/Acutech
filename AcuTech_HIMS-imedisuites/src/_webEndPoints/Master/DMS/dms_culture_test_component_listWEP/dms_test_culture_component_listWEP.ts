import { AxiosCore, vMasterAPIPath } from "@acutech_WEP/Base/baseEndPoints";


const ControllerPath = `/DMS/dms_culture_test_headers`;
const fullPathv1 = `${vMasterAPIPath}/v1${ControllerPath}`


// export const GetCultureTestHeadersListEP = async (search_string: string = '', status: boolean) => {

//     try {
//         const res = await AxiosCore.get(`${fullPathv1}/GetCultureTestHeadersList?search_string=${search_string}&status=${status}`);
//         try {
//             return { ...res.data, data: res.data.data };
//         } catch (eRes) {
//             return { ...res.data }
//         }

//     } catch (error) {
//         //  alert(error);
//         // return await ResponseDataAsync(error.response?.status, {}, error.response.data);
//         return error;
//     }
// };

export const GetCultureTestHeadersListEP = async (from_date?: Date | string, to_date?: Date | string, search_string: string = '', status?: boolean, org_id?: number, installation_id?: number) => {

    try {
        const res = await AxiosCore.get(`${fullPathv1}/GetCultureTestHeadersList?from_date=${from_date}&to_date=${to_date}&search_string=${search_string}&status=${status}&&org_id=${org_id}&installation_id=${installation_id}`);
        try {
            return { ...res.data, data: res.data.data };
        } catch (eRes) {
            return { ...res.data }
        }
    } catch (error) {
        return error;
    }
};
