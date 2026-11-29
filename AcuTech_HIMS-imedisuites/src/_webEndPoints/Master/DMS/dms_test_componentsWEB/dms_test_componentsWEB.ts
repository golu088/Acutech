import React from "react";
import { AxiosCore, vMasterAPIPath } from "../../../Base/baseEndPoints";

const ControllerPath = `/DMS/dms_test_components`;
const fullPathv1 = `${vMasterAPIPath}/v1${ControllerPath}`;

export const InsertUpdateTestComponentsEP = async (vData: any) => {
  try {
    const res = await AxiosCore.post(
      `${fullPathv1}/InsertUpdateTestComponents`,
      vData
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
const ControllerPath2 = `/DMS/dms_test_components`;
const fullPathv12 = `${vMasterAPIPath}/v1${ControllerPath2}`;
// export const GetTestComponentListEP = async (search_string: string = '', status: boolean) => {

//     try {
//         const res = await AxiosCore.get(`${fullPathv12}/GetTestComponentList?search_string=${search_string}&status=${status}`);
//         try {
//             return { ...res.data, data: res.data.data };
//         } catch (eRes) {
//             return { ...res.data }
//         }

//     } catch (error) {

//         return error;
//     }
// };

export const GetTestComponentListEP = async (
  from_date: string = "",
  to_date: string = "",
  search_string: string = "",
  status: boolean
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv12}/GetTestComponentList?from_date=${from_date}&to_date=${to_date}&search_string=${search_string}&status=${status}`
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

export const GetTestComponentDetailsEP = async (
  reference_id: number,
  status: boolean,
  flag: string
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv12}/GetTestComponentDetails?reference_id=${reference_id}&flag=${flag}&status=${status}`
    );
    try {
      return { ...res.data, data: res.data.data };
    } catch (eRes) {
      return { ...res.data };
    }
  } catch (error) {
    //  alert(error);
    // return await ResponseDataAsync(error.response?.status, {}, error.response.data);
    return error;
  }
};

export const GetTestComponentAdditionalDetailsEP = async (
  reference_id: number,
  status: boolean,
  flag: string
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv12}/GetTestComponentAdditionalDetails?reference_id=${reference_id}&flag=${flag}&status=${status}`
    );
    try {
      return { ...res.data, data: res.data.data };
    } catch (eRes) {
      return { ...res.data };
    }
  } catch (error) {
    //  alert(error);
    // return await ResponseDataAsync(error.response?.status, {}, error.response.data);
    return error;
  }
};

export const GetNumericDetailsEP = async (
  reference_id: number,
  status: boolean,
  flag: string
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv12}/GetNumericDetails?reference_id=${reference_id}&flag=${flag}&status=${status}`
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

// added  by satendra----------
export const GetGroupTypeDetails = async (
  reference_id: number,
  status: boolean,
  flag: string
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv12}/GetGroupTypeDetails?reference_id=${reference_id}&flag=${flag}&status=${status}`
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
export const GetMultipleGroupDetails = async (
  reference_id: number,
  status: boolean,
  flag: string
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv12}/GetMultipleGroupDetails_GM?reference_id=${reference_id}&flag=${flag}&status=${status}`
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

export const GetNumericClubDetailsEP = async (
  reference_id: number,
  status: boolean
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetNumericClubDetails?reference_id=${reference_id}&status=${status}`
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
export const GetNumericGroupDetailsEP = async (
  reference_id: number,
  status: boolean
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetNumericGroupDetails?reference_id=${reference_id}&status=${status}`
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

//-----------------
export const GetTabularDetailsEP = async (
  reference_id: number,
  status: boolean,
  flag: string
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv12}/GetTabularDetails?reference_id=${reference_id}&flag=${flag}&status=${status}`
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

export const GetTestComponnetGroupListEP = async (status: boolean) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv12}/GetTestComponnetGroupList?status=${status}`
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
export const GetNumericTextDetailsEP = async (
  flag: string,
  test_component_id: number,
  orientation: string,
  status: boolean
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv12}/GetNumericTextDetails?flag=${flag}&test_component_id=${test_component_id}&orientation=${orientation}&status=${status}`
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

export const GetAgeGenderSegementTemplatesEP = async (
  flag?: string,
  age_from?: null | string,
  age_to?: null | string,
  gender_codes?: string,
  status?: boolean,
  userId?: null | string,
  session_id?: string,
  language_id?: null | string,
  location_id?: null | string,
  org_id?: number,
  installation_id?: number,
  json_filter?: string
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv12}/GetAgeGenderSegementTemplates?flag=${flag}&age_from=${age_from}&age_to=${age_to}&gender_codes=${gender_codes}&status=${status}&userId=${userId}&session_id=${session_id}&language_id=${language_id}&location_id=${location_id}&org_id=${org_id}&installation_id=${installation_id}&json_filter=${json_filter}`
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
