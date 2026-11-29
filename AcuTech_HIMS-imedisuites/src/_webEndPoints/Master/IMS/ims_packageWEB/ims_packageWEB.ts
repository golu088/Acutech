import { AxiosCore, vMasterAPIPath } from "../../../Base/baseEndPoints";

const ControllerPath = `/IMS/ims_package`;
const fullPathv1 = `${vMasterAPIPath}/v1${ControllerPath}`;



export const InsertUpdatePackageEP = async (request: any) => {
  try {
    const { data } = await AxiosCore.post(
      `${fullPathv1}/InsertUpdatePackage`,
      request
    );

    if (typeof data === "string") {
      try {
        return JSON.parse(data);
      } catch {
        return {
          action: "error",
          title: data || "Invalid response from server.",
        };
      }
    }

    if (data && typeof data === "object") {
      return data;
    }

    return {
      action: "error",
      title: "The server returned an empty response.",
    };
  } catch (error: any) {
    const body = error?.response?.data;

    return {
      action: "error",
      title:
        typeof body === "string"
          ? body
          : body?.title ??
            body?.message ??
            error?.message ??
            "InsertUpdatePackage request failed.",
      response: {
        status: error?.response?.status,
        data: body,
      },
    };
  }
};

type TPackageListDetailsParams = {
  flag: "LIST" | "DETAILS";
  package_id?: number;
  search_string?: string;
};

export const GetPackageListAndDetailsEP = async (
  values: TPackageListDetailsParams
) => {
  try {
    const params = new URLSearchParams();
    params.set("flag", values.flag);

    if (values.package_id != null) {
      params.set("package_id", String(values.package_id));
    }

    if (values.search_string?.trim()) {
      params.set("search_string", values.search_string.trim());
    }

    const res = await AxiosCore.get(
      `${fullPathv1}/GetPackageListAndDetails?${params.toString()}`
    );

    let responseData = res.data;
    if (typeof responseData === "string") {
      responseData = JSON.parse(responseData);
    }

    return responseData;
  } catch (error) {
    return error;
  }
};
