import { AxiosCore, vMasterAPIPath } from "../../../Base/baseEndPoints";
import { IInsertUpdateMaster, IInsertUpdateMasterList } from "./Isym_help_masterWEB";
const ControllerPath = `/SYM/sym_help_master`;
const fullPathv1 = `${vMasterAPIPath}/v1${ControllerPath}`;

export const GetHelpContentListEP = async (
  flag: string = "",
  search_string: string = "",
  json_filter: string = ''
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetHelpContentList?flag=${flag}&search_string=${search_string}&json_filter=${json_filter}`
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

export const GetHelpContentDetailsEP = async (
  help_id: number,
  help_code: string,
  flag: string = "",
  json_filter: string = ""
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetHelpContentDetails?help_id=${help_id}&help_code=${help_code}&flag=${flag}&json_filter=${json_filter}`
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
// Added by Sakshi on 18-09-25
export const GetHelpMasterListEP = async (
  help_code: string,
  flag: string = "",
  status: boolean,
  org_id: number,
  installation_id: number,
  json_filter: string = ""
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetHelpMasterList?help_code=${help_code}&flag=${flag}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&json_filter=${json_filter}`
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

export const GetHelpContentMasterListEP = async (
  flag: string = "",
  search_string: string = "",
  from_date: string = "",
  to_date: string = "",
  status: boolean,
  org_id: number,
  installation_id: number
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetHelpContentMasterList?flag=${flag}&search_string=${search_string}&from_date=${from_date}&to_date=${to_date}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`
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

export const GetHelpMasterDetailsEP = async (
  help_content_detail_id: number,
  flag: string = "",
  status?: boolean,
  org_id: number = 5,
  installation_id: number = 1
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetHelpMasterDetails?help_content_detail_id=${help_content_detail_id}&flag=${flag}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`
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


export const InsertUpdateHelpMasterEP = async (jsonObj: IInsertUpdateMaster) => {

  try {
    const res = await AxiosCore.post(`${fullPathv1}/InsertUpdateHelpMaster`, jsonObj);
    try {
      return { ...res.data, data: res.data.data };
    } catch (eRes) {
      return { ...res.data }
    }

  } catch (error) {
    return error;
  }
};
export const InsertUpdateHelpMasterListEP = async (jsonObj: IInsertUpdateMasterList) => {

  try {
    const res = await AxiosCore.post(`${fullPathv1}/InsertUpdateHelpMasterList`, jsonObj);
    try {
      return { ...res.data, data: res.data.data };
    } catch (eRes) {
      return { ...res.data }
    }

  } catch (error) {
    return error;
  }
};

