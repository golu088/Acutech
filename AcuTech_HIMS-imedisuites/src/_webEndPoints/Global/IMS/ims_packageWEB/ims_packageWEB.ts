export type TBillingItemListFlag =
  | "ONLY_PACKAGE_ITEMS"
  | "WITHOUT_PACKAGE_ITEMS";

const ControllerPath = `/IMS/ims_items`;

  const fullPathv1 = `${vGlobalAPIPath}/v1${ControllerPath}`;
  import { AxiosCore, vGlobalAPIPath } from "../../../Base/baseEndPoints";
  
export const GetBillingItemListEP = async (
  flag: TBillingItemListFlag,
  department_id?: number,
  status: boolean = true,
  org_id: number = 5,
  installation_id: number = 1
) => {
  try {
    const params = new URLSearchParams({
      flag,
      status: String(status),
      org_id: String(org_id),
      installation_id: String(installation_id),
    });

    if (flag === "WITHOUT_PACKAGE_ITEMS" && department_id != null) {
      params.set("department_id", String(department_id));
    }

    const res = await AxiosCore.get(
      `${fullPathv1}/GetBillingItemList?${params.toString()}`
    );

    return { ...res.data, data: res.data.data };
  } catch (error) {
    return error;
  }
};