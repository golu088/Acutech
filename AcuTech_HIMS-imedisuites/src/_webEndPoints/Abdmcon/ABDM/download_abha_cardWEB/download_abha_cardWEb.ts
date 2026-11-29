import { enumHttpData, JSON2QueryParam } from "@acutech_utils/appConstants";
import { AxiosCore, vAbdmconAPIPath } from "../../../Base/baseEndPoints";
import { ResponseDataAsync } from "@acutech_WEP/IGlobal/ICommon_WEP";
const ControllerPath = `/ABDM/download_abha_card`;
const fullPathv1 = `${vAbdmconAPIPath}/v1${ControllerPath}`;

export const DownloadAbhaCardEP = async (
  abha_number: string,
  json_filter: string,
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/DownloadAbhaCard?abha_number=${abha_number}&json_filter=${json_filter}`,
      {
        responseType: "blob",
      },
    );
    try {
      return await ResponseDataAsync(enumHttpData.OK, res.data);
    } catch (eRes) {
      return { ...res.data };
    }
  } catch (error) {
    return error;
  }
};
export const VerifiedDownloadAbhaCardEP = async (
  abha_number: string,
  token: string,
  json_filter: string,
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/VerifiedDownloadAbhaCard?abha_number=${abha_number}&token=${token}&json_filter=${json_filter}`,
      {
        responseType: "blob",
      },
    );
    try {
      return await ResponseDataAsync(enumHttpData.OK, res.data);
    } catch (eRes) {
      return { ...res.data };
    }
  } catch (error) {
    return error;
  }
};
export const DownloadAbhaCardAgainstAbhaEP = async (
  abha_number: string,
  token: string,
  json_filter: string,
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/DownloadAbhaCardAgainstAbha?abha_number=${abha_number}&token=${token}&json_filter=${json_filter}`,
      {
        responseType: "blob",
      },
    );
    try {
      return await ResponseDataAsync(enumHttpData.OK, res.data);
    } catch (eRes) {
      return { ...res.data };
    }
  } catch (error) {
    return error;
  }
};
