import { AxiosCore, vMasterAPIPath } from "@acutech_WEP/Base/baseEndPoints";

const ControllerPath = `/DMS/dms_tabular_test_headers`;
const fullPathv1 = `${vMasterAPIPath}/v1${ControllerPath}`;

export const InsertUpdateTabularTestHeaderLinesEP = async (request: any) => {
  try {
    const res = await AxiosCore.post(
      `${fullPathv1}/InsertUpdateTabularTestHeaderLines`,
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

export const GetTabularTestHeadersDetailsEP = async (
  tabular_header_id?: number | null | undefined,
  test_component_id?: number | null | undefined,
  installation_id?: Number,
  org_id?: Number | null,
  status?: boolean
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetTabularTestHeadersDetails?tabular_header_id=${tabular_header_id}&test_component_id=${test_component_id}&status=${status}&installation_id=${installation_id}&org_id=${org_id}`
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
export const GetTabularTestHeadersListEP = async (
  status: boolean = true,
  search_string: string = "",
  org_id?: string | null | number,
  installation_id?: string | null | number
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetTabularTestHeadersList?status=${status}&search_string=${search_string}&org_id=${org_id}&installation_id=${installation_id}`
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
