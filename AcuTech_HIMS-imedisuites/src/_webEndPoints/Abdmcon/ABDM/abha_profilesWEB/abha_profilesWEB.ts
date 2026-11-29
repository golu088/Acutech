import { JSON2QueryParam } from "@acutech_utils/appConstants";
import { AxiosCore, vAbdmconAPIPath } from "../../../Base/baseEndPoints";
const ControllerPath = `/ABDM/abha_profiles`;
const fullPathv1 = `${vAbdmconAPIPath}/v1${ControllerPath}`;

export const SendOTPForLoginAbhaEP = async (request: any) => {
  try {
    const res = await AxiosCore.post(
      `${fullPathv1}/SendOTPForLoginAbha?${JSON2QueryParam(request)}`,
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

export const VerifyOTPForLoginAbhaEP = async (request: any) => {
  try {
    const res = await AxiosCore.post(
      `${fullPathv1}/VerifyOTPForLoginAbha?${JSON2QueryParam(request)}`,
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

//doubt todo path
export const GetProfileDetailsAgainstAbhaEP = async (request: any) => {
  try {
    const res = await AxiosCore.post(
      `${fullPathv1}/GetProfileDetailsAgainstAbha?${JSON2QueryParam(request)}`,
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

export const SendOTPForLoginAadhaarEP = async (request: any) => {
  try {
    const res = await AxiosCore.post(
      `${fullPathv1}/SendOTPForLoginAadhaar?${JSON2QueryParam(request)}`,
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

export const VerifyOTPForLoginAadhaarEP = async (request: any) => {
  try {
    const res = await AxiosCore.post(
      `${fullPathv1}/VerifyOTPForLoginAadhaar?${JSON2QueryParam(request)}`,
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

export const SendOTPForLoginMobileEP = async (request: any) => {
  try {
    const res = await AxiosCore.post(
      `${fullPathv1}/SendOTPForLoginMobile?${JSON2QueryParam(request)}`,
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

export const VerifyOTPForLoginMobileEP = async (request: any) => {
  try {
    const res = await AxiosCore.post(
      `${fullPathv1}/VerifyOTPForLoginMobile?${JSON2QueryParam(request)}`,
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

export const GetProfileDetailsAgainstMobileEP = async (request: any) => {
  try {
    const res = await AxiosCore.post(
      `${fullPathv1}/GetProfileDetailsAgainstMobile?${JSON2QueryParam(
        request,
      )}`,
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

export const SearchAgainstABHAEP = async (request: any) => {
  try {
    const res = await AxiosCore.post(
      `${fullPathv1}/SearchAgainstABHA?${JSON2QueryParam(request)}`,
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

export const SendOTPForABHAAddressVerificationEP = async (request: any) => {
  try {
    const res = await AxiosCore.post(
      `${fullPathv1}/SendOTPForABHAAddressVerification?${JSON2QueryParam(
        request,
      )}`,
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
export const VerifyOTPWithProfileDetailEP = async (request: any) => {
  try {
    const res = await AxiosCore.post(
      `${fullPathv1}/VerifyOTPWithProfileDetail?${JSON2QueryParam(request)}`,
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
export const SearchMultipleAbhaAgainstMobileEP = async (request: any) => {
  try {
    const res = await AxiosCore.post(
      `${fullPathv1}/SearchMultipleAbhaAgainstMobile?${JSON2QueryParam(
        request,
      )}`,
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

export const SendOTPAginstMultipleABHAEP = async (request: any) => {
  try {
    const res = await AxiosCore.post(
      `${fullPathv1}/SendOTPAginstMultipleABHA?${JSON2QueryParam(request)}`,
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
export const VerifyOTPAginstMultipleABHAEP = async (request: any) => {
  try {
    const res = await AxiosCore.post(
      `${fullPathv1}/VerifyOTPAginstMultipleABHA?${JSON2QueryParam(request)}`,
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
