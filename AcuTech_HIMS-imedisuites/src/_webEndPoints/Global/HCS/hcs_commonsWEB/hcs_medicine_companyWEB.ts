import { AxiosCore, vGlobalAPIPath } from "../../../Base/baseEndPoints";


const ControllerPath = `/HCS/hcs_medicine_company`;
const fullPathv1 = `${vGlobalAPIPath}/v1${ControllerPath}`

export const GetMedicineCompaniesEP = async (status: boolean, user_id: Number) => {
  try {
    const res = await AxiosCore.get(`${fullPathv1}/GetMedicineCompanies?status=${status}&?user_id=${user_id}`);
    try {
      return { ...res.data, data: res.data.data };
    } catch (eRes) {
      return { ...res.data }
    }

    //  return await ResponseDataAsync(enumHttpData.OK, res.data);

  } catch (error) {
    //  alert(error);
    // return await ResponseDataAsync(error.response?.status, {}, error.response.data);
    return error;
  }
};


