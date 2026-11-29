import { AxiosCore, vGlobalAPIPath } from "../../../Base/baseEndPoints";
const ControllerPath = `/FDS/fds_doctors`;
const fullPathv1 = `${vGlobalAPIPath}/v1${ControllerPath}`;

export const GetDoctorsAgainstSpecializationEP = async (
  specialization_type_code: string,
  specialization_id: Number,
  json_filter?: string
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetDoctorsAgainstSpecialization?specialization_type_code=${specialization_type_code}&specialization_id=${specialization_id}&json_filter=${json_filter}`
    );
    try {
      return { ...res.data, data: res.data.data };
    } catch (eRes) {
      return { ...res.data };
    }

    //  return await ResponseDataAsync(enumHttpData.OK, res.data);
  } catch (error) {
    //  alert(error);
    // return await ResponseDataAsync(error.response?.status, {}, error.response.data);
    return error;
  }
};
