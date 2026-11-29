import { AxiosCore, vAbdmconAPIPath } from "../../../Base/baseEndPoints";
const ControllerPath = `/HIU/hiu`;
const fullPathv1 = `${vAbdmconAPIPath}/v1${ControllerPath}`;
export const InsertConsentRequestOnInitEP = async (jsonObj: any) => {
  try {
    const res = await AxiosCore.post(
      `${fullPathv1}/InsertConsentRequestOnInit`,
      jsonObj,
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

export const GetUserConsentListEP = async (
  flag: string,
  search_string: string,
  user_id: number,
  org_id: number,
  session_id: string,
  language_id: number,
  location_id: number,
  installation_id: number,
  json_filter: string,
  hiu_id:string
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetUserConsentList?flag=${flag}&search_string=${search_string}&user_id=${user_id}&org_id=${org_id}&session_id=${session_id}&language_id=${language_id}&location_id=${location_id}&installation_id=${installation_id}&json_filter=${json_filter}&hiu_id=${hiu_id ?? ""}`,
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

export const GetConsentRequestDetailEP = async (
  flag: string,
  consent_init_id: number,
  status: boolean,
  user_id: number,
  org_id: number,
  session_id: string,
  language_id: number,
  location_id: number,
  installation_id: number,
  json_filter: string,
  hiu_id:string
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetConsentRequestDetail?flag=${flag}&consent_init_id=${consent_init_id}&status=${status}&user_id=${user_id}&org_id=${org_id}&session_id=${session_id}&language_id=${language_id}&location_id=${location_id}&installation_id=${installation_id}&json_filter=${json_filter}&hiu_id=${hiu_id}`,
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

export const GetConsentFetchDetailEP = async (
  flag: string,
  consent_init_id: number,
  status: boolean,
  user_id: number,
  org_id: number,
  session_id: string,
  language_id: number,
  location_id: number,
  installation_id: number,
  json_filter: string,
  hiu_id:string
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetConsentFetchDetail?flag=${flag}&consent_init_id=${consent_init_id}&status=${status}&user_id=${user_id}&org_id=${org_id}&session_id=${session_id}&language_id=${language_id}&location_id=${location_id}&installation_id=${installation_id}&json_filter=${json_filter}&hip_id=${hiu_id}`,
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

export const GetConsentStatusRequestEP = async (
  flag: string,
  consentRequestId: string,
  user_id: number,
  org_id: number,
  session_id: string,
  language_id: number,
  location_id: number,
  installation_id: number,
  json_filter: string,
  hiu_id: string
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetConsentStatusRequest?flag=${flag}&consentRequestId=${consentRequestId}&user_id=${user_id}&org_id=${org_id}&session_id=${session_id}&language_id=${language_id}&location_id=${location_id}&installation_id=${installation_id}&json_filter=${json_filter}&hiu_id=${hiu_id}`,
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

export const GetConsentStatusHistoryEP = async (
  flag: string,
  consent_init_id: number,
  user_id: number,
  org_id: number,
  session_id: string,
  language_id: number,
  location_id: number,
  installation_id: number,
  json_filter: string,
  hiu_id:string
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetConsentStatusHistory?flag=${flag}&consent_init_id=${consent_init_id}&user_id=${user_id}&org_id=${org_id}&session_id=${session_id}&language_id=${language_id}&location_id=${location_id}&installation_id=${installation_id}&json_filter=${json_filter}&hiu_id=${hiu_id}`,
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

export const GetTransactionHealthInfoByConsentRequestEP = async (
  consentRequestId: string,
  hiu_id: string
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetTransactionHealthInfoByConsentRequest?consentRequestId=${consentRequestId}&hiu_id=${hiu_id}`,
      { timeout: 0 },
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
export const GetHealthInfoOnRequestByConsentRequestIdEP = async (
  consentRequestId: string,
  hiu_id: string
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetHealthInfoOnRequestByConsentRequestId?consentRequestId=${consentRequestId}&hiu_id=${hiu_id}`,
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
export const GetLatestTxnDateByConsentRequestIDEP = async (
  consentRequestId: string,
  flag: string,
  status: boolean,
  user_id: number,
  org_id: number,
  session_id: string,
  language_id: number,
  location_id: number,
  installation_id: number,
  json_filter: string,
  hiu_id: string
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetLatestTxnDateByConsentRequestID?consentRequestId=${consentRequestId}&flag=${flag}&status=${status}&user_id=${user_id}&org_id=${org_id}&session_id=${session_id}&language_id=${language_id}&location_id=${location_id}&installation_id=${installation_id}&json_filter=${json_filter}&hiu_id=${hiu_id}`,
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
// export
