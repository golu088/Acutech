import { AxiosCore, vGlobalAPIPath } from "../../../Base/baseEndPoints";

const ControllerPath = `/IMS/ims_items`;
const fullPathv1 = `${vGlobalAPIPath}/v1${ControllerPath}`;

// Added By Pradum On 03 Feb 2024
export const GetOTProcedureNameEP = async (
  status: boolean,
  org_id: number,
  installation_id: Number,
  department_id: number
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetOTProcedureName?status=${status}&org_id=${org_id}&installation_id=${installation_id}&department_id=${department_id}`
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

// Added By Pradum On 03 Feb 2024
type Ijson_filter = {
  isInternal_order_item: boolean;
};

export const GetAllBillingItemsWithUomEP = async (
  department_id: number = 0,
  department_code: string = "",
  status: boolean = true,
  org_id: number = 5,
  installation_id: Number = 1,
  json_filter: Ijson_filter | string = "",
  flag?:string
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetAllBillingItemsWithUom?department_id=${department_id}&department_code=${department_code}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&json_filter=${json_filter}&flag=${flag ?? ""}`
    );
    try {
      return { ...res.data, data: res.data.data };
    } catch (eRes) {
      return { ...res.data };
    }
  } catch (error) {
    //  return error;
  }
};


export const GetConsultationItemByDepartmentEP = async (
  department_id: number = 0,
  status: boolean = true,
  org_id: number = 5,
  installation_id: Number = 1,
  json_filter: Ijson_filter | string = ""
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetConsultationItemByDepartment?department_id=${department_id}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&json_filter=${json_filter}`
    );
    try {
      return { ...res.data, data: res.data.data };
    } catch (eRes) {
      return { ...res.data };
    }
  } catch (error) {
    //  return error;
  }
};


export const GetAvailableStoreItemEP = async (
  item_id: number = 0,
  product_family_id:number,
  status: boolean = true,
  org_id: number = 5,
  installation_id: Number = 1,
  json_filter: string = ""
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetAvailableStoreItem?item_id=${item_id}&product_family_id=${product_family_id}&status=true`
    );
    try {
      return { ...res.data, data: res.data.data };
    } catch (eRes) {
      return { ...res.data };
    }
  } catch (error) {
    //  return error;
  }
};

export const GetAvailableStoreItemForAllDepartmentEP = async (
  item_id: number = 0,
  product_family_id:number,
  status: boolean = true,
  org_id: number = 5,
  installation_id: Number = 1,
  json_filter: string = ""
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetAvailableStoreItemForAllDepartment?item_id=${item_id}&product_family_id=${3}&status=true`
    );
    try {
      return { ...res.data, data: res.data.data };
    } catch (eRes) {
      return { ...res.data };
    }
  } catch (error) {
    //  return error;
  }
};




export const GetItemBatchEP = async (
  item_id: number = 0,
  department_id:number,
  status: boolean = true,
  org_id: number = 5,
  installation_id: Number = 1
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetItemBatch?item_id=${item_id}&department_id=${department_id}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`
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


export const GetItemPriceBasedOnUomEP = async (
  item_id: number,
  lot_number: string,
  uom_id: number,
  department_id: number,
  status: boolean = true,
  org_id:number,
  installation_id: number = 1
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetItemPriceBasedOnUom?item_id=${item_id}&lot_number=${lot_number}&uom_id=${uom_id}&department_id=${department_id}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`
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


export const GetMedicineBatchListEP = async (
  item_id: number,
  uom_id: number,
  department_id: number,
  status: boolean = true,
  org_id:number,
  installation_id: number = 1,
  json_filter:string=''
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetMedicineBatchList?item_id=${item_id}&uom_id=${uom_id}&department_id=${department_id}&status=${status}&org_id=${org_id}&installation_id=${installation_id}&json_filter=${json_filter ?? ""}`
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

export const GetExpiredMedicineBatchListEP = async (
  item_id: number,
  uom_id: number,
  department_id: number,
  status: boolean = true,
  org_id:number,
  installation_id: number = 1
) => {
  try {
    const res = await AxiosCore.get(
      `${fullPathv1}/GetExpiredMedicineBatchList?item_id=${item_id}&uom_id=${uom_id}&department_id=${department_id}&status=${status}&org_id=${org_id}&installation_id=${installation_id}`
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

