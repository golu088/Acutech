import { JSON2QueryParam } from "@acutech_utils/appConstants";
import { AxiosCore, vAbdmconAPIPath } from "../../../Base/baseEndPoints";
const ControllerPath = `/ABDM/create_abha_number`;
const fullPathv1 = `${vAbdmconAPIPath}/v1${ControllerPath}`;

export const SendOTPForCreateAbhaNumberEP = async (request: any) => {
  try {
    const res = await AxiosCore.post(
      `${fullPathv1}/SendOTPForCreateAbhaNumber?${JSON2QueryParam(request)}`,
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

export const CreateAbhaNumberViaAadhaarEP = async (request: any) => {
  try {
    const res = await AxiosCore.post(
      `${fullPathv1}/CreateAbhaNumberViaAadhaar?${JSON2QueryParam(request)}`,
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

export const CreateCustomAbhaAddressEP = async (request: any) => {
  try {
    const res = await AxiosCore.post(
      `${fullPathv1}/CreateCustomAbhaAddress?${JSON2QueryParam(request)}`,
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

export const GetAbhaAddressSuggestionEP = async (transaction_id: string) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetAbhaAddressSuggestion?transaction_id=${transaction_id}`,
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

export const CreateAbhaNumberViaAadhaarBiometricEP = async (request: any) => {
  try {
    const res = await AxiosCore.post(
      `${fullPathv1}/CreateAbhaNumberViaAadhaarBiometric?`,
      request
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