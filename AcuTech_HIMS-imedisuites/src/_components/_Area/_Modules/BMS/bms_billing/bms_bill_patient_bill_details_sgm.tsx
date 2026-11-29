import * as React from "react";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import { FieldErrors, FormProvider, useForm, useWatch } from "react-hook-form";
import CheckIcon from "@mui/icons-material/Check";
import {
  AutocompleteOption,
  Divider,
  Grid,
  Option,
  Stack,
  IconButton,
  Tooltip,
  ListItemDecorator,
  Avatar,
  Typography,
  ListItemContent,
  Box,
} from "@mui/joy";
import {
  containerSpacing2CSS,
  CSSInputReadOnly,
  inputStartDecorator1CSS,
} from "@acutech_appearance/customStyle";
import SelectRF from "@acutech_lib/SelectRF";
import { toast } from "react-toastify";
import {
  IBillType,
  IClickNavItem,
  IOnHandleClickTempBill,
  IPatientBillDetailsRes,
  IPatientBillDtDefVal,
  IReferredType,
} from "./Ibms_billing";
import { useQuery } from "@tanstack/react-query";
import { GetCommonValueEP } from "@acutech_WEP_GLOBAL/BMS/bms_commonsWEB/bms_commonsWEB";
import { GetCustomersEP } from "@acutech_WEP_GLOBAL/BMS/bms_customersWEB/bms_customersWEB";
import { IBMSCommonValue } from "@acutech_WEP_GLOBAL/BMS/bms_commonsWEB/Ibms_commonsWEB";
import { ICustomer } from "@acutech_WEP_GLOBAL/BMS/bms_customersWEB/Ibms_customersWEB";
import { GetDepartmentsEP } from "@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/sym_departmentsWEB";
import { GetEmployeesAgainstEmpTypeEP } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/ems_employees";
import { IEmployees1 } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/Iems_employeesWEB";
import AutoCompleteRF from "@acutech_lib/AutoCompleteRF";
import { IDepartment } from "@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/Isym_departmentsWEB";
import InputRF from "@acutech_lib/InputRF";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import DateTimePickerRF from "@acutech_lib/DateTimePickerRF";
import { useTheme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";
import { GetReferredByTypeEP } from "@acutech_WEP_MASTER/SYM/sym_referred_byWEB/sym_referred_byWEB";
import {
  IBmsBillDetailsTabDetails,
} from "./IBmsBillingColumnFormRules";
import * as allVs from "@acutech_utils/validationSchema";
import { GetReferredByEP } from "@acutech_WEP_GLOBAL/SYM/sym_referred_byWEB/sym_referred_byWEB";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import { deepOrange } from "@mui/material/colors";
import { GetPriceListEP } from "@acutech_WEP_GLOBAL/BMS/bms_price_listsWEB/bms_price_listsWEB";
import { IGetPriceListDetailsEP } from "@acutech_WEP_GLOBAL/BMS/bms_price_listsWEB/Ibms_price_listsWEB";
import { applyDefault, applyDefaultObject, GlobalDateFormat, GlobalDateTimeFormat, toSqlDateTime } from "@acutech_utils/appConstants";
import { v4 as uuidv4 } from "uuid";
import { GetBillingHeaderDetailsEP } from "@acutech_WEP_GLOBAL/BMS/bms_billingWEB/bms_billingWEB";
import { toastAT } from "@acutech_lib/ToastAT";
import { format } from "date-fns";

type IBillingValidationFlag =
  | "TXT_INVOICE_NUMBER"
  | "DT_BILLING_DATE_TIME"
  | "DDL_PRIMARY_REFER_TYPE_BY_ID"
  | "DDL_PRIMARY_REFERRED_BY"
  | "DDL_SECONDARY_REFER_TYPE_BY_ID"
  | "DDL_SECONDARY_REFERRED_BY"
  | "ATC_CONSULTANT"
  | "DDL_DEPARTMENT_ID"
  | "DDL_SPONSER_TYPE_ID"
  | "DDL_CUSTOMER_ID"
  | "DDL_TPA_ID"
  | "DDL_PRICE_LIST";

const defaultValue: IPatientBillDtDefVal = {
  ddl_sponser_type_id: 0,
  atc_consultant: null,
  ddl_department_id: 0,
  txt_invoice_number: "",
  dt_billing_date_time: new Date(),
  ddl_primary_refer_type_by_id: 0,
  ddl_primary_referred_by: 0,
  ddl_secondary_refer_type_by_id: 0,
  ddl_secondary_referred_by: 0,
  ddl_price_list_id: 0,
  atc_customer: null,
  atc_tpa: null,
  is_return_bill: false
};

interface IProps {
  tab_details?: IBmsBillDetailsTabDetails | undefined;
  profileMap: Record<string, string>;
  onBillDetailsChange: (data: IPatientBillDtDefVal) => void;
  billingHeaderId: number;
  isEditable: boolean;
  isNewIPDBill: boolean;
  billType: IBillType;
  admNumber?: string;
  navClickProps: IClickNavItem | null | undefined;
  requisitionHeaderId: number;
  isBillDateDisbled: boolean;
  isStockReturnMode: boolean;
  isAdvancedBooking: boolean;
  advance_booking_id: number;
  onHandleNewClick: () => void;
  hasBillingItems: boolean;
  tempBillDetails: IOnHandleClickTempBill | null | undefined
}

const Bms_bill_patient_bill_details_sgm = ({
  ref,
  tab_details,
  onBillDetailsChange,
  profileMap,
  billingHeaderId,
  isEditable,
  isNewIPDBill,
  billType,
  admNumber,
  navClickProps,
  requisitionHeaderId,
  isBillDateDisbled,
  isStockReturnMode,
  isAdvancedBooking,
  advance_booking_id,
  onHandleNewClick,
  hasBillingItems,
  tempBillDetails
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  const theme = useTheme();
  const columns = React.useMemo(() => tab_details?.columns, [tab_details]);

  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const isTablet = useMediaQuery(theme.breakpoints.between("sm", "md"));
  const [forceReset, setForceReset] = React.useState<string>();
  const [copied, setCopied] = React.useState(false);
  const [refreshKey, setRefreshKey] = React.useState(uuidv4());
  const [tempSavedData, setTempSavedData] = React.useState<
    IPatientBillDtDefVal | null
  >();
  const [isTempBillExists, setIsTempBillExists] = React.useState(true);

  const formMethods = useForm<IPatientBillDtDefVal>({
    mode: "onBlur",
    defaultValues: defaultValue,
  });

  const {
    getValues,
    reset,
    handleSubmit,
    watch,
    setValue,
    control,
    register,
    setFocus,
    formState: { isValid: fromIsValid },
  } = formMethods;

  const sponserTypeIdWatch = watch("ddl_sponser_type_id");
  const customerWatch = watch("atc_customer");
  const departmentIdWatch = watch("ddl_department_id");
  const primaryRefTypeWatch = watch("ddl_primary_refer_type_by_id");
  const secondRefTypeWatch = watch("ddl_secondary_refer_type_by_id");
  const billingDateTimeWatch = watch("dt_billing_date_time");
  const allValues = useWatch({ control });


  const { data: sponserTypeList } = useQuery({
    queryKey: ["Bms_bill_patient_bill_details_sgm", "CustomerTypeKey"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetCommonValueEP("BILLING_CUSTOMER_TYPE", true, 5, 1);
    },
  });

  const vSponserType: IBMSCommonValue =
    sponserTypeList?.data &&
    sponserTypeList?.data.find(
      (x: IBMSCommonValue) => x.id === sponserTypeIdWatch
    );

  // React.useEffect(() => {
  //   if (onBillDetailsChange) {
  //     onBillDetailsChange(allValues as IPatientBillDtDefVal);
  //   }
  // }, [allValues, onBillDetailsChange, sponserTypeList?.data]);


  React.useEffect(() => {
    if (onBillDetailsChange) {

      const res = sponserTypeList?.data?.find(
        (x: IBMSCommonValue) => x.id === allValues.ddl_sponser_type_id
      );

      onBillDetailsChange({ ...allValues, sponser_type_code: res?.code } as IPatientBillDtDefVal);
    }
  }, [allValues, sponserTypeList?.data]);


  const { data: customerList } = useQuery({
    queryKey: [
      "Bms_bill_patient_bill_details_sgm",
      "CustomerList",
      sponserTypeIdWatch,
    ],
    enabled: Number(sponserTypeIdWatch ?? 0) > 0,
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const res = await GetCustomersEP(
        0,
        Number(sponserTypeIdWatch ?? 0),
        "",
        "",
        "",
        "CUST_WITH_LOCATION",
        true,
        5,
        1
      );
      const data = res?.data;
      if (data && data?.length === 1) {
        const obj = data[0];
        setValue("atc_customer", obj);
      }
      return res;
    },
  });

  const { data: priceList } = useQuery<IGetPriceListDetailsEP[]>({
    queryKey: ["BILLING", customerWatch?.customer_location_id],
    enabled: (customerWatch?.customer_location_id ?? 0) > 0,
    queryFn: async () => {
      const jsonFilter = {
        flag: "BILLING",
        customer_location_id: customerWatch?.customer_location_id ?? 0,
      };
      const res = await GetPriceListEP(true, 5, 1, JSON.stringify(jsonFilter));

      const data = res?.data;
      if (data && data?.length === 2) {
        const obj = data[1];
        setValue("ddl_price_list_id", obj?.price_list_id);
      }

      return data ?? [];
    },
  });

  const { data: reftypeData } = useQuery({
    queryKey: ["GetReferredByTypeEP"],
    queryFn: async () => {
      return await GetReferredByTypeEP("BILLING_REF_BY_TYPE", true, 5, 1);
    },
  });

  const { data: primaryReferredByList } = useQuery({
    queryKey: ["Billing", primaryRefTypeWatch],
    enabled: Number(primaryRefTypeWatch) > 0,
    queryFn: async () => {
      const res = await GetReferredByEP(0, primaryRefTypeWatch ?? 0, "", "");

      const data = res?.data;
      if (data && data?.length === 1 && Number(billingHeaderId < 1)) {
        const deptObj = data[0];
        setValue("ddl_primary_referred_by", deptObj?.referred_by_id);
      }

      return res;
    },
  });

  const { data: secondReferredByList } = useQuery({
    queryKey: ["Billing", secondRefTypeWatch],
    enabled: Number(secondRefTypeWatch) > 0,
    queryFn: async () => {
      const res = await GetReferredByEP(0, secondRefTypeWatch ?? 0, "", "");

      const data = res?.data;
      if (data && data?.length === 1 && Number(billingHeaderId < 1)) {
        const deptObj = data[0];
        setValue("ddl_secondary_referred_by", deptObj?.referred_by_id);
      }

      return res;
    },
  });

  const { data: tpaList } = useQuery({
    queryKey: [
      "Bms_bill_patient_bill_details_sgm",
      "tpaList",
      sponserTypeIdWatch,
      vSponserType?.code,
    ],
    enabled: vSponserType?.code === "TPA",
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const res = await GetCustomersEP(0, 0, "", "TPA", "", "", true, 5, 1);

      const data = res?.data;
      if (data && data?.length === 1 && Number(billingHeaderId < 1)) {
        const deptObj = data[0];
        setValue("atc_tpa", deptObj);
      }

      return res;
    },
  });

  const { data: departmentList } = useQuery({
    queryKey: ["billCategoryList", "department"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const jsonFilter = {
        flag: "BILLING_CONSULTATION",
        bill_type: "CAT120,CAT130",
      };
      return await GetDepartmentsEP(
        0,
        0,
        true,
        5,
        1,
        JSON.stringify(jsonFilter)
      );
    },
  });

  const { data: doctorList } = useQuery({
    queryKey: ["employeeList", "bms_billing_item_sgm", departmentIdWatch],
    enabled: Number(departmentIdWatch ?? 0) > 0,
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const res = await GetEmployeesAgainstEmpTypeEP(
        0,
        "",
        0,
        "DOC",
        Number(departmentIdWatch ?? 0),
        "",
        "",
        true,
        5,
        1
      );

      const data = res?.data;
      if (data && data?.length === 1) {
        const obj = data[0];
        setValue("atc_consultant", obj);
      }
      return res;
    },
  });

  const bindBillingDetails = React.useCallback(
    async (billingHeaderId: number) => {

      try {
        const jsonFilter = {
          admision_number: billType === "IPD" ? admNumber : "",
          nav_flag: navClickProps?.flag,
          bill_type: billType,
          patient_id: navClickProps?.patient_id ?? 0,
          patient_encounter_id: navClickProps?.patient_encounter_id ?? 0,
          requisition_header_id: requisitionHeaderId,
          advance_booking_id: advance_booking_id ?? 0
        };

        const res = await GetBillingHeaderDetailsEP(
          billingHeaderId,
          isAdvancedBooking ? "ADV_BOOKING" : "",
          true,
          5,
          1,
          JSON.stringify(jsonFilter)
        );
        const data = res?.data;
        setTempSavedData(data);
        const action = res?.action;

        if (action === 'success') {
          if (data) {
            const VBillDate = data?.dt_billing_date_time;

            const billDate =
              VBillDate && VBillDate !== "" ? new Date(VBillDate) : VBillDate;

            const empObj = doctorList?.data?.find((x: IEmployees1) => x.employee_id === data?.atc_consultant?.employee_id);

            const vValue = getValues();

            setTimeout(() => {
              const result = {
                ...defaultValue,
                ...data,
                atc_consultant: empObj ? empObj : null,
                txt_invoice_number: billType === "IPD" ? vValue?.txt_invoice_number ?? "" : data?.txt_invoice_number,
                dt_billing_date_time: billType === "OPD" ? billDate : (
                  billType === "IPD" && isNewIPDBill === true
                    ? new Date()
                    : vValue?.dt_billing_date_time ?? billDate),
                ddl_primary_refer_type_by_id:
                  (advance_booking_id ?? 0) > 0
                    ? vValue?.ddl_primary_refer_type_by_id
                    : data?.ddl_primary_refer_type_by_id,

                ddl_primary_referred_by:
                  (advance_booking_id ?? 0) > 0
                    ? vValue?.ddl_primary_refer_type_by_id
                    : data?.ddl_primary_referred_by,
              };
              reset(result);

              onBillDetailsChange(result as IPatientBillDtDefVal);
            }, 140);
          }
        } else {

          if ((advance_booking_id ?? 0) > 0) {
            onHandleNewClick();
            reset({
              ...defaultValue,
            })
            toastAT[action as "success"]({
              title: res?.title,
              description: res?.message?.description,
            });
          }

        }

      } catch (error) {

        toast.error(
          "Something went wrong while loading billing details. Please try again later."
        );
      }
    },
    [billType, navClickProps, reset, requisitionHeaderId, doctorList, refreshKey, advance_booking_id, isAdvancedBooking]
  );

  React.useEffect(() => {
    const matched = priceList?.find(
      (p) => p.price_list_id === tempSavedData?.ddl_price_list_id
    );
    if (matched) {
      setValue("ddl_price_list_id", matched.price_list_id, {
        shouldValidate: false,
      });
    }
  }, [priceList, tempSavedData?.ddl_price_list_id]);


  React.useEffect(() => {
    if (
      tempSavedData?.atc_consultant?.employee_id &&
      doctorList?.data?.length
    ) {
      const empObj = doctorList?.data?.find(
        (x: IEmployees1) => x.employee_id === tempSavedData?.atc_consultant?.employee_id
      );

      if (empObj) {
        setValue("atc_consultant", empObj);
      }
    }
  }, [doctorList?.data, tempSavedData]);

  React.useEffect(() => {
    if (
      (advance_booking_id ?? 0) > 0 || billingHeaderId > 0 ||
      (admNumber && admNumber !== "") ||
      navClickProps?.flag
    ) {
      bindBillingDetails(billingHeaderId);
    }
  }, [billingHeaderId, navClickProps, requisitionHeaderId, refreshKey, advance_booking_id, isAdvancedBooking]);

  const fieldValidations = React.useCallback(
    (flag: IBillingValidationFlag) => {
      const defaultReturn = undefined;

      switch (flag) {
        case "TXT_INVOICE_NUMBER": {
          return columns?.txt_invoice_number?.column_visibility &&
            columns?.txt_invoice_number?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.txt_invoice_number
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.txt_invoice_number?.column_display_name_1,
                columns?.txt_invoice_number?.column_not_null
              ),
            }
            : defaultReturn;
        }
        case "DT_BILLING_DATE_TIME": {
          return columns?.dt_billing_date_time?.column_visibility &&
            columns?.dt_billing_date_time?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.dt_billing_date_time
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.dt_billing_date_time?.column_display_name_1,
                columns?.dt_billing_date_time?.column_not_null
              ),
            }
            : defaultReturn;
        }
        case "DDL_PRIMARY_REFER_TYPE_BY_ID": {
          return columns?.ddl_primary_refer_type_by_id?.column_visibility &&
            columns?.ddl_primary_refer_type_by_id?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.ddl_primary_refer_type_by_id
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.ddl_primary_refer_type_by_id?.column_display_name_1,
                columns?.ddl_primary_refer_type_by_id?.column_not_null
              ),
            }
            : defaultReturn;
        }
        case "DDL_PRIMARY_REFERRED_BY": {
          return columns?.ddl_primary_referred_by?.column_visibility &&
            columns?.ddl_primary_referred_by?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.ddl_primary_referred_by
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.ddl_primary_referred_by?.column_display_name_1,
                columns?.ddl_primary_referred_by?.column_not_null
              ),
            }
            : defaultReturn;
        }
        case "DDL_SECONDARY_REFER_TYPE_BY_ID": {
          return columns?.ddl_secondary_refer_type_by_id?.column_visibility &&
            columns?.ddl_secondary_refer_type_by_id
              ?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.ddl_secondary_refer_type_by_id
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.ddl_secondary_refer_type_by_id
                  ?.column_display_name_1,
                columns?.ddl_secondary_refer_type_by_id?.column_not_null
              ),
            }
            : defaultReturn;
        }
        case "DDL_SECONDARY_REFERRED_BY": {
          return columns?.ddl_secondary_referred_by?.column_visibility &&
            columns?.ddl_secondary_referred_by?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.ddl_secondary_referred_by
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.ddl_secondary_referred_by?.column_display_name_1,
                columns?.ddl_secondary_referred_by?.column_not_null
              ),
            }
            : defaultReturn;
        }
        case "ATC_CONSULTANT": {
          return columns?.atc_consultant?.column_visibility &&
            columns?.atc_consultant?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.atc_consultant
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.atc_consultant?.column_display_name_1,
                columns?.atc_consultant?.column_not_null
              ),
            }
            : defaultReturn;
        }
        case "DDL_DEPARTMENT_ID": {
          return columns?.ddl_department_id?.column_visibility &&
            columns?.ddl_department_id?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.ddl_department_id
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.ddl_department_id?.column_display_name_1,
                columns?.ddl_department_id?.column_not_null
              ),
            }
            : defaultReturn;
        }
        case "DDL_SPONSER_TYPE_ID": {
          return columns?.ddl_sponser_type_id?.column_visibility &&
            columns?.ddl_sponser_type_id?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.ddl_sponser_type_id
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.ddl_sponser_type_id?.column_display_name_1,
                columns?.ddl_sponser_type_id?.column_not_null
              ),
            }
            : defaultReturn;
        }
        case "DDL_CUSTOMER_ID": {
          return columns?.ddl_customer_id?.column_visibility &&
            columns?.ddl_customer_id?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.ddl_customer_id
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.ddl_customer_id?.column_display_name_1,
                columns?.ddl_customer_id?.column_not_null
              ),
            }
            : defaultReturn;
        }
        case "DDL_TPA_ID": {
          return columns?.ddl_tpa_id?.column_visibility &&
            columns?.ddl_tpa_id?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.ddl_tpa_id
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.ddl_tpa_id?.column_display_name_1,
                columns?.ddl_tpa_id?.column_not_null
              ),
            }
            : defaultReturn;
        }
        case "DDL_PRICE_LIST": {
          return columns?.ddl_price_list?.column_visibility &&
            columns?.ddl_price_list?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.ddl_price_list
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.ddl_price_list?.column_display_name_1,
                columns?.ddl_price_list?.column_not_null
              ),
            }
            : defaultReturn;
        }
        default:
          return defaultReturn;
      }
    },
    [columns]
  );

  React.useEffect(() => {
    if (Number(billingHeaderId ?? 0) < 1) {
      const defCode =
        columns?.ddl_sponser_type_id?.column_default_value ||
        profileMap?.["ORG_DEFAULT_PRIMARY_CUSTOMER_TYPE_CODE"];

      applyDefault(
        sponserTypeList?.data,
        defCode,
        "code",
        "id",
        "ddl_sponser_type_id",
        setValue
      );
    }
  }, [sponserTypeList?.data, columns, profileMap, forceReset, billingHeaderId]);

  React.useEffect(() => {
    if (Number(billingHeaderId < 1)) {
      const defCode =
        columns?.ddl_customer_id?.column_default_value ||
        profileMap?.["ORG_DEFAULT_PRIMARY_CUSTOMER_CODE"];

      applyDefaultObject(
        customerList?.data,
        defCode,
        "customer_code",
        "atc_customer",
        setValue
      );
    }
  }, [customerList?.data, columns, profileMap, forceReset, billingHeaderId]);

  React.useEffect(() => {
    if (Number(billingHeaderId < 1)) {
      const defCode =
        columns?.ddl_price_list?.column_default_value ||
        profileMap?.["ORG_DEFAULT_PRIMARY_CASH_PRICE_CODE"];

      applyDefault(
        priceList,
        defCode,
        "price_list_code",
        "price_list_id",
        "ddl_price_list_id",
        setValue
      );
    }
  }, [priceList, columns, profileMap, forceReset, billingHeaderId]);


  React.useEffect(() => {
    if (Number(billingHeaderId < 1)) {
      const defCode =
        columns?.ddl_primary_refer_type_by_id?.column_default_value ||
        profileMap?.["ORG_DEFAULT_PRIMARY_REFERED_BY_TYPE_CODE"];

      applyDefault(
        reftypeData?.data,
        defCode,
        "referred_type",
        "referred_type_id",
        "ddl_primary_refer_type_by_id",
        setValue
      );
    }
  }, [reftypeData?.data, columns, profileMap, forceReset, billingHeaderId]);

  React.useEffect(() => {
    if (Number(billingHeaderId < 1)) {
      const defCode =
        columns?.ddl_primary_referred_by?.column_default_value ||
        profileMap?.["ORG_DEFAULT_PRIMARY_REFERED_BY_CODE"];

      applyDefault(
        primaryReferredByList?.data,
        defCode,
        "referred_by_code",
        "referred_by_id",
        "ddl_primary_referred_by",
        setValue
      );
    }
  }, [
    primaryReferredByList?.data,
    columns,
    profileMap,
    forceReset,
    billingHeaderId,
  ]);

  React.useImperativeHandle(ref, () => ({

    forceRefresh: (forceKey: string) => {
      setRefreshKey(forceKey);
    },
    getData: async () => {
      let res: IPatientBillDetailsRes | undefined = undefined;

      await handleSubmit(
        (param: IPatientBillDtDefVal) => {
          if (param.atc_consultant) {
            param.atc_consultant = {
              employee_id: param.atc_consultant.employee_id,
            } as any;
          }

          if (param.atc_customer) {
            param.atc_customer = {
              customer_id: param.atc_customer.customer_id,
              customer_location_id: param?.atc_customer?.customer_location_id,
            } as any;
          }

          if (param.atc_tpa) {
            param.atc_tpa = { customer_id: param?.atc_tpa.customer_id } as any;
          }

          res = {
            isValidate: true,
            data: {
              ...param,
              dt_billing_date_time: toSqlDateTime(param?.dt_billing_date_time ?? new Date())
            },
          };
        },
        (param: FieldErrors<IPatientBillDtDefVal>) => {
          res = {
            isValidate: false,
            data: undefined,
          };
          const fieldError = (Object.keys(
            param
          )[0] as unknown) as IPatientBillDtDefVal;
          const eProperty = (fieldError as unknown) as keyof FieldErrors<
            IPatientBillDtDefVal
          >;
          toast.error(param[eProperty]?.message);
        }
      )();

      return res;
    },
    reset: async () => {
      reset({ ...defaultValue, dt_billing_date_time: new Date() });
      setIsTempBillExists(true);
      setForceReset(uuidv4());
      setTempSavedData(null);

      setValue("ddl_department_id", 0);

      setTimeout(() => {
        setValue("atc_consultant", null);
      }, 90)

    },
    setIPDBillDetails: ({
      billing_date_time,
      invoice_number,
      is_temp_bill_exists,
    }: {
      billing_date_time?: Date | string | null;
      invoice_number?: string;
      is_temp_bill_exists: boolean;
    }) => {
      if (billType !== "IPD") return;

      setIsTempBillExists(is_temp_bill_exists);

      if (is_temp_bill_exists) {
        setValue(
          "dt_billing_date_time",
          billing_date_time
            ? new Date(billing_date_time)
            : new Date()
        );
        setValue("txt_invoice_number", invoice_number ?? "");
      } else {
        setValue("dt_billing_date_time", null as any);

        setValue("txt_invoice_number", "");
      }


    },

    onHandleNewClick: () => {
      setValue("dt_billing_date_time", new Date());
    }

  }), [billType]);

  const handleCopyInvoice = React.useCallback(async () => {
    const invoiceNumber = getValues("txt_invoice_number");
    if (invoiceNumber) {
      try {
        await navigator.clipboard.writeText(invoiceNumber);
        toast.success(`Invoice "${invoiceNumber}" copied to clipboard!`);
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      } catch (error) {
        toast.error("Failed to copy invoice number");
      }
    } else {
      toast.error("No invoice number to copy");
    }
  }, []);

  const isDisabled =
    billType === "IPD"
      ? true
      : !(isEditable === true || !(billingHeaderId > 0));


  const invoiceLabel = billType === "IPD" && isTempBillExists
    ? "Temp. Inv. No"
    : columns?.txt_invoice_number?.column_display_name_1;

  const invoiceDateLabel = billType === "IPD" && isTempBillExists
    ? "Temp. Inv. Date"
    : columns?.dt_billing_date_time?.column_display_name_1;

  const tempBillDate = React.useMemo(() => {
    const billDate = tempBillDetails?.bill_date;

    if (!billDate) return null;
    if (
      typeof billDate === "string" &&
      billDate.trim().toLowerCase() === "all"
    ) {
      return null;
    }

    const date = new Date(billDate);
    return Number.isNaN(date.getTime()) ? null : date;
  }, [tempBillDetails?.bill_date]);

  return (
    <FormProvider {...formMethods}>
      <LayoutSet2
        title={"Billing Details"}
        expanded={billType === "IPD" || isStockReturnMode === true ? false : isMobile === true || isTablet === true ? false : true}
        // sx={{
        //   '& .MuiAccordionSummary-indicator': {
        //    // minWidth: '68px'
        //   }
        // }}
        toolbarSx={{
          flexGrow: 1,
          padding: "1.5px"
        }}
        toolbar={
          <Box width={"100%"}
            sx={{
              display: "flex",
              justifyContent: "flex-end",
              alignItems: "center",
            }}
          >
            <Grid
              container
              spacing={1}
              width={"100%"}
              sx={{
                display: "flex",
                justifyContent: "flex-end",
                ".MuiFormControl-root": {
                  display: "grid",
                },
              }}
              about="accordionToolbarContainer"
            >
              {(columns?.txt_invoice_number?.column_visibility && isTempBillExists === true
                && (billType === "IPD" ? isNewIPDBill !== true : true)) && (
                  <Grid
                    xs={12}
                    sm={6}
                    md={5.5}
                    lg={4.3}
                    about="accordionToolbarContainer"

                  >
                    <Stack direction={"row"} spacing={0.5}>
                      <FormLabelAT
                        sx={{
                          minWidth: {
                            xs: "137px",
                            sm: "688px",
                            md: "80px",
                            lg: "78px",
                          },
                        }}
                      >
                        {invoiceLabel}
                      </FormLabelAT>
                      <FormLabelAT>{":"}</FormLabelAT>
                      <InputRF
                        name="txt_invoice_number"
                        title={columns?.txt_invoice_number?.column_tool_tip ?? ""}
                        readOnly={true}
                        endDecorator={
                          <Tooltip arrow title="Copy To Clipboard">
                            <Stack direction={"row"}>
                              <Divider orientation="vertical"></Divider>
                              <IconButton
                                color={copied ? "success" : "neutral"}
                                variant={"plain"}
                                sx={{
                                  minHeight: "unset",
                                  cursor: "pointer",
                                  transition: "all 0.3s ease",
                                }}
                                onClick={handleCopyInvoice}
                              >
                                {copied ? (
                                  <CheckIcon sx={{ fontSize: "14px" }} />
                                ) : (
                                  <ContentCopyIcon sx={{ fontSize: "12px" }} />
                                )}
                              </IconButton>
                            </Stack>
                          </Tooltip>
                        }
                        rootSx={{
                          ...CSSInputReadOnly
                        }}
                      />
                    </Stack>
                  </Grid>
                )}

              {(columns?.dt_billing_date_time?.column_visibility && (billType === "IPD" ? isNewIPDBill === true || isTempBillExists === true : true)) && (
                <Grid
                  xs={12}
                  sm={6}
                  md={6.5}
                  lg={billType === 'IPD' ? 5.3 : 4.7}
                  about="accordionToolbarContainer"
                  sx={{
                    "& .MuiInput-root": {
                      width: "100%",
                    },
                  }}
                >
                  <Stack direction={"row"} spacing={0.5}>
                    <FormLabelAT
                      sx={{
                        minWidth: "109px",
                        display: "flex",
                        justifyContent: "flex-end",
                        textAlign: "right",
                      }}
                    >
                      {invoiceDateLabel}
                    </FormLabelAT>
                    <FormLabelAT>{":"}</FormLabelAT>
                    <DateTimePickerRF
                      maxTime={
                        billingDateTimeWatch &&
                          new Date(billingDateTimeWatch).toDateString() === new Date().toDateString()
                          ? new Date()
                          : undefined
                      }
                      name="dt_billing_date_time"
                      variant="outlined"
                      title={
                        columns?.dt_billing_date_time?.column_tool_tip ?? ""
                      }
                      rules={fieldValidations("DT_BILLING_DATE_TIME")}
                      isRequired={
                        columns?.dt_billing_date_time?.column_not_null
                      }
                      disabled={isBillDateDisbled}
                      maxDate={new Date()}
                      format={GlobalDateTimeFormat()}
                      ampm={false}
                      formControlSx={{
                        "& .MuiInput-root": {
                          width: "100%",
                        },
                      }}
                    />
                  </Stack>
                </Grid>
              )}

              {billType === "IPD" &&
                isTempBillExists === false &&
                !isNewIPDBill &&
                tempBillDate && (
                  <Grid
                    xs={12}
                    sm={6}
                    md={6.5}
                    lg={5.3}
                    about="accordionToolbarContainer"
                  >
                    <Stack
                      direction="row"
                      spacing={0.5}
                      alignItems="center"
                      justifyContent="flex-end"
                    >
                      <FormLabelAT
                        sx={{
                          minWidth: "109px",
                          display: "flex",
                          justifyContent: "flex-end",
                          textAlign: "right",
                        }}
                      >
                        {"Temp. Invoice Date"}
                      </FormLabelAT>

                      <FormLabelAT>:</FormLabelAT>

                      <Typography
                        level="body-sm"
                        sx={{
                          fontWeight: 600,
                          whiteSpace: "nowrap",
                        }}
                      >
                        {format(tempBillDate, GlobalDateFormat())}
                      </Typography>
                    </Stack>
                  </Grid>
                )}
            </Grid>
          </Box>
        }
      >
        <Grid container sx={containerSpacing2CSS}>
          {columns?.ddl_primary_refer_type_by_id?.column_visibility && (
            <Grid xs={12} sm={4} md={3} lg={2}>
              <SelectRF
                name="ddl_primary_refer_type_by_id"
                sx={{ ...inputStartDecorator1CSS }}
                size="sm"
                label={
                  columns?.ddl_primary_refer_type_by_id?.column_display_name_1
                }
                title={
                  columns?.ddl_primary_refer_type_by_id?.column_tool_tip ?? ""
                }
                rules={fieldValidations("DDL_PRIMARY_REFER_TYPE_BY_ID")}
                isRequired={
                  columns?.ddl_primary_refer_type_by_id?.column_not_null
                }
                disabled={isDisabled}
              >
                {reftypeData?.data?.map(
                  (data: {
                    referred_type: String;
                    referred_type_id: number;
                  }) => (
                    <Option
                      key={data?.referred_type_id}
                      value={data.referred_type_id}
                    >
                      {data.referred_type}
                    </Option>
                  )
                )}
              </SelectRF>
            </Grid>
          )}

          {columns?.ddl_primary_referred_by?.column_visibility && (
            <Grid xs={12} sm={6} md={6} lg={4}>
              <SelectRF
                name="ddl_primary_referred_by"
                label={columns?.ddl_primary_referred_by?.column_display_name_1}
                title={columns?.ddl_primary_referred_by?.column_tool_tip ?? ""}
                rules={fieldValidations("DDL_PRIMARY_REFERRED_BY")}
                isRequired={columns?.ddl_primary_referred_by?.column_not_null}
                disabled={isDisabled}
              >
                {primaryReferredByList?.data?.map(
                  (data: IReferredType, index: number) => (
                    <Option key={index} value={data.referred_by_id}>
                      {data.referred_by_name}
                    </Option>
                  )
                )}
              </SelectRF>
            </Grid>
          )}

          {columns?.ddl_secondary_refer_type_by_id?.column_visibility && (
            <Grid xs={12} sm={6} md={3} lg={2}>
              <SelectRF
                name="ddl_secondary_refer_type_by_id"
                sx={{ ...inputStartDecorator1CSS }}
                size="sm"
                label={
                  columns?.ddl_secondary_refer_type_by_id?.column_display_name_1
                }
                title={
                  columns?.ddl_secondary_refer_type_by_id?.column_tool_tip ?? ""
                }
                rules={fieldValidations("DDL_SECONDARY_REFER_TYPE_BY_ID")}
                isRequired={
                  columns?.ddl_secondary_refer_type_by_id?.column_not_null
                }
                disabled={isDisabled}
              >
                {reftypeData?.data?.map(
                  (data: {
                    referred_type: String;
                    referred_type_id: number;
                  }) => (
                    <Option
                      key={data?.referred_type_id}
                      value={data.referred_type_id}
                    >
                      {data.referred_type}
                    </Option>
                  )
                )}
              </SelectRF>
            </Grid>
          )}

          {columns?.ddl_secondary_referred_by?.column_visibility && (
            <Grid xs={12} sm={6} md={4}>
              <SelectRF
                name="ddl_secondary_referred_by"
                label={
                  columns?.ddl_secondary_referred_by?.column_display_name_1
                }
                title={
                  columns?.ddl_secondary_referred_by?.column_tool_tip ?? ""
                }
                rules={fieldValidations("DDL_SECONDARY_REFERRED_BY")}
                isRequired={columns?.ddl_secondary_referred_by?.column_not_null}
                disabled={isDisabled}
              >
                {secondReferredByList?.data?.map(
                  (data: IReferredType, index: number) => (
                    <Option key={index} value={data.referred_by_id}>
                      {data.referred_by_name}
                    </Option>
                  )
                )}
              </SelectRF>
            </Grid>
          )}

          {columns?.ddl_sponser_type_id?.column_visibility && (
            <Grid
              xs={12}
              sm={vSponserType?.code !== "TPA" ? 5 : 6}
              md={2}
              lg={1.7}
            >
              <SelectRF
                name="ddl_sponser_type_id"
                label={columns?.ddl_sponser_type_id?.column_display_name_1}
                title={columns?.ddl_sponser_type_id?.column_tool_tip ?? ""}
                rules={fieldValidations("DDL_SPONSER_TYPE_ID")}
                isRequired={columns?.ddl_sponser_type_id?.column_not_null}
                disabled={isDisabled || billingHeaderId > 0 || hasBillingItems}
              >
                {sponserTypeList?.data?.map((data: IBMSCommonValue) => (
                  <Option key={data.id} value={data.id}>
                    {data.value}
                  </Option>
                ))}
              </SelectRF>
            </Grid>
          )}

          {columns?.ddl_customer_id?.column_visibility && (
            <Grid
              xs={12}
              sm={vSponserType?.code !== "TPA" ? 7 : 6}
              md={6}
              lg={vSponserType?.code !== "TPA" ? 2.8 : 3.1}
            >
              <AutoCompleteRF<ICustomer>
                filterSelectedOptions={true}
                name="atc_customer"
                rules={fieldValidations("DDL_CUSTOMER_ID")}
                isRequired={columns?.ddl_customer_id?.column_not_null}
                label={
                  vSponserType?.value === "TPA"
                    ? columns?.ddl_customer_id?.column_display_name_2
                    : columns?.ddl_customer_id?.column_display_name_1
                }
                optionList={customerList?.data ?? []}
                getOptionLabel={(option: ICustomer) =>
                  `${option.customer_name}`
                }
                isOptionEqualToValue={(option: ICustomer, value: ICustomer) =>
                  option.customer_id === value.customer_id
                }
                disabled={isDisabled || billingHeaderId > 0 || hasBillingItems}
                renderOption={(
                  propss: Omit<React.HTMLAttributes<HTMLLIElement>, "color">,
                  option: ICustomer
                ) => {
                  return (
                    <AutocompleteOption
                      {...propss}
                      key={`${option?.customer_id}_${option?.customer_location_id}`}
                    >
                      <ListItemDecorator>
                        <Avatar
                          sx={{
                            bgcolor: deepOrange[500],
                            color: "white",
                            width: 30,
                            height: 30,
                            fontSize: "12px",
                            fontWeight: 400,
                            alignItems: "center",
                          }}
                        >
                          {option?.photo_base64
                            ? null
                            : option?.customer_name?.[0] || "?"}
                        </Avatar>
                      </ListItemDecorator>
                      <ListItemContent
                        sx={{
                          fontSize: "xs",
                          color: "#080807",
                          fontWeight: 500,
                        }}
                      >
                        {option.customer_name}
                        <Typography fontSize={"10px"}>
                          {option.customer_number} |{" "}
                          {option?.customer_location_name}
                        </Typography>
                      </ListItemContent>
                    </AutocompleteOption>
                  );
                }}
                defaultValue={null}
              ></AutoCompleteRF>
            </Grid>
          )}

          {columns?.ddl_tpa_id?.column_visibility &&
            vSponserType?.code === "TPA" && (
              <Grid xs={12} sm={6} md={3} lg={4}>
                <AutoCompleteRF<ICustomer>
                  filterSelectedOptions={true}
                  name="atc_tpa"
                  label={columns?.ddl_tpa_id?.column_display_name_1}
                  rules={fieldValidations("DDL_TPA_ID")}
                  isRequired={columns?.ddl_tpa_id?.column_not_null}
                  apiFn={() => { }}
                  optionList={tpaList?.data ?? []}
                  getOptionLabel={(option: ICustomer) =>
                    `${option.customer_name}`
                  }
                  isOptionEqualToValue={(option: ICustomer, value: ICustomer) =>
                    option.customer_id === value.customer_id
                  }
                  renderOption={(
                    propss: Omit<React.HTMLAttributes<HTMLLIElement>, "color">,
                    option: ICustomer
                  ) => {
                    return (
                      <AutocompleteOption
                        {...propss}
                        key={`${option?.customer_id}`}
                      >
                        {option.customer_name}
                      </AutocompleteOption>
                    );
                  }}
                  defaultValue={null}
                  disabled={isDisabled || billingHeaderId > 0 || hasBillingItems}
                ></AutoCompleteRF>
              </Grid>
            )}

          {columns?.ddl_price_list?.column_visibility && (
            <Grid
              xs={12}
              sm={6}
              md={vSponserType?.code === "TPA" ? 3 : 6}
              lg={3}
            >
              <SelectRF
                name="ddl_price_list_id"
                label={columns?.ddl_price_list?.column_display_name_1}
                title={columns?.ddl_price_list?.column_tool_tip ?? ""}
                rules={fieldValidations("DDL_PRICE_LIST")}
                isRequired={columns?.ddl_price_list?.column_not_null}
                disabled={isDisabled || billingHeaderId > 0 || hasBillingItems}
              >
                {priceList?.map((data: IGetPriceListDetailsEP) => (
                  <Option key={data.price_list_id} value={data.price_list_id}>
                    {data.price_list_name}
                  </Option>
                ))}
              </SelectRF>
            </Grid>
          )}

          {columns?.atc_consultant?.column_visibility && (
            <Grid xs={12} sm={6} md={6} lg={4.5}>
              <Tooltip
                title={columns?.atc_consultant?.column_tool_tip ?? ""}
                arrow
              >
                <AutoCompleteRF<IEmployees1>
                  name="atc_consultant"
                  optionList={doctorList?.data ?? []}
                  label={columns?.atc_consultant?.column_display_name_1}
                  rules={fieldValidations("ATC_CONSULTANT")}
                  isRequired={columns?.atc_consultant?.column_not_null}
                  disabled={isDisabled || (advance_booking_id ?? 0) > 0}
                  sx={{
                    paddingLeft: 0,
                  }}
                  startDecorator={
                    <SelectRF name="ddl_department_id" title={`Department`}>
                      <Option value={0}>-Select-</Option>
                      {departmentList?.data &&
                        departmentList?.data?.map((dep: IDepartment) => (
                          <Option
                            key={dep.department_id}
                            value={dep.department_id}
                          >
                            {dep.department_name}
                          </Option>
                        ))}
                    </SelectRF>
                  }
                  getOptionLabel={(option: IEmployees1) =>
                    `${option.employee_name}`
                  }
                  isOptionEqualToValue={(
                    option: IEmployees1,
                    value: IEmployees1
                  ) => option.employee_name === value.employee_name}
                  renderOption={(propss: any, option: IEmployees1) => (
                    <AutocompleteOption {...propss} key={option.employee_id}>
                      {option.employee_name}
                    </AutocompleteOption>
                  )}
                  defaultValue={null}
                ></AutoCompleteRF>
              </Tooltip>
            </Grid>
          )}
        </Grid>
      </LayoutSet2>
    </FormProvider>
  );
};

export default React.memo(Bms_bill_patient_bill_details_sgm);
Bms_bill_patient_bill_details_sgm.displayName =
  "Bms_bill_patient_bill_details_sgm";
