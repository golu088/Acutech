"use client";
import * as React from "react";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import { Grid, Option, AutocompleteOption } from "@mui/joy";
import { toast } from "react-toastify";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import { useQuery } from "@tanstack/react-query";
import * as allVs from "@acutech_utils/validationSchema";

import InputRF from "@acutech_lib/InputRF";
import TextAreaRF from "@acutech_lib/TextAreaRF";
import SwitchRF from "@acutech_lib/SwitchRF";
import SelectRF from "@acutech_lib/SelectRF";
import AutoCompleteRF from "@acutech_lib/AutoCompleteRF";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";

import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import { ApiBaseAddress } from "../../../../../_app_config/acutech_system_config";
import { vMasterAPIPath } from "@acutech_WEP/Base/baseEndPoints";
import { GetStatusValueEP } from "@acutech_WEP_GLOBAL/SYM/SYM_StatusWEB/SYM_StatusWEB";
import {
  IPackageItemDefaultValue,
} from "./Iims_package_master_form";

type IPackageEditData = Partial<IPackageDefaultValue> & {
  packageItemsList?: IPackageItemDefaultValue[];
  packagePrices?: any[];
};

import {
  IPackageDefaultValue,
  IItemOption,
  IRegistrationFormTabDetails,
} from "./Iims_package_master_form";
import { minHeight } from "@mui/system";
import { IQuickCode } from "@acutech_modules/SYM/sym_bank/ISym_bank";
import { GetBillingItemListEP } from "@acutech_WEP_GLOBAL/IMS/ims_packageWEB/ims_packageWEB";

interface Iprops {
  tab_package_details: IRegistrationFormTabDetails | undefined;
  segmentRef: React.RefObject<IDetailsRef | null>;
  packageDataN?: IPackageEditData | null;
}



export type IDetailsRef = {
  getData(): Promise<{ isValidated: boolean; params: any }>;
  clearAll(): void;
  getPackageName(): string;
};

type IValidationFlag =
  | "TXT_PACKAGE_NAME"
  | "TXT_PACKAGE_CODE"
  | "ATC_ITEM"
  | "TXT_SEQUENCE_NUMBER"
  | "DDL_PACKAGE_TYPE_ID"
  | "TXT_DESCRIPTION"
  | "TXT_NOTES"
  | "SWT_STATUS"




const defaultValue: IPackageDefaultValue = {
  txt_package_name: "",
  txt_package_code: "",
  atc_item: null,
  txt_sequence_number: "",
  txt_description: "",
  swt_status: "Active",
  swt_opd_consultation_free_rule: false,
  swt_package_for_ipd: true,
  swt_package_for_opd: true,
  swt_is_amount_show_in_billing: true,
  swt_is_fixed_item: false,
  swt_is_package_cost_fixed: false,
  ddl_package_type_id: " ",
  swt_is_auto_billing: false,
  txt_notes: "",
  package_type: null,
};

const Ims_package_master_form_details_segment = (props: Iprops) => {
  const columns = props?.tab_package_details?.columns;

  const formMethods = useForm<IPackageDefaultValue>({ defaultValues: defaultValue });
  const { handleSubmit, reset, setFocus, getValues, watch, setValue } = formMethods;

  React.useEffect(() => {
    reset({
      ...defaultValue,
      ...(props.packageDataN ?? {}),
    });
  }, [props.packageDataN, reset]);



  const { data: packageTypeList } = useQuery({
    queryKey: ["PACKAGE_TYPE"],
    refetchOnWindowFocus: false,
    queryFn: async () => await GetQuickCodesEP("PACKAGE_TYPE", true, 5, 1),
  });

  const selectedPackageTypeId = watch("ddl_package_type_id");

  React.useEffect(() => {
    if (!Array.isArray(packageTypeList?.data)) return;

    // const selectedType = packageTypeList.data.find(
    //   (type: IQuickCode) =>
    //     Number(type.quick_code_value_id) === Number(selectedPackageTypeId)
    // );

    // setValue("package_type", selectedType?.description ?? null, {
    //   shouldDirty: false,
    //   shouldValidate: false,
    // });
    // const packageTypeName = selectedType?.description?.trim() ?? "";
    // setValue("package_type", packageTypeName || null, {
    //   // shouldDirty: false,
    //   // shouldValidate: false,
    // });

    if (selectedPackageTypeId) {
      const toggleValue = selectedPackageTypeId === "PROCEDURE";

      setValue("swt_is_fixed_item", toggleValue, {
        shouldDirty: false,
        shouldValidate: true,
      });
      setValue("swt_is_package_cost_fixed", toggleValue, {
        shouldDirty: false,
        shouldValidate: true,
      });
    }



  }, [selectedPackageTypeId, packageTypeList?.data, setValue]);



  const { data: statusList } = useQuery({
    queryKey: ["PKG_ITEM_STATUS"],
    refetchOnWindowFocus: false,
    queryFn: async () => await GetStatusValueEP("STATUS"),
  });

  const { data: packageCandidates, isLoading: isPackageLoading } = useQuery({
    queryKey: ["PKG_BILLING"],
    queryFn: () => GetBillingItemListEP("ONLY_PACKAGE_ITEMS"),
  });


  const fieldValidations = React.useCallback(
    (flag: IValidationFlag) => {
      const defaultReturn = undefined;

      switch (flag) {
        case "TXT_PACKAGE_NAME":
          return columns?.txt_package_name?.column_visibility &&
            columns?.txt_package_name?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.txt_package_name
                  ?.column_validation_schema_name as "vsTextFielderequired"
              ](
                columns?.txt_package_name?.column_display_name_1,
                columns?.txt_package_name?.column_not_null
              ),
            }
            : defaultReturn;

        case "TXT_PACKAGE_CODE":
          return columns?.txt_package_code?.column_visibility &&
            columns?.txt_package_code?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.txt_package_code
                  ?.column_validation_schema_name as "vsTextFielderequired"
              ](
                columns?.txt_package_code?.column_display_name_1,
                columns?.txt_package_code?.column_not_null
              ),
            }
            : defaultReturn;

        case "ATC_ITEM":
          return columns?.atc_item?.column_visibility &&
            columns?.atc_item?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.atc_item
                  ?.column_validation_schema_name as "vsCheckAutoComplete"
              ](
                columns?.atc_item?.column_display_name_1,
                columns?.atc_item?.column_not_null
              ),
            }
            : defaultReturn;

        case "TXT_SEQUENCE_NUMBER":
          return columns?.txt_sequence_number?.column_visibility &&
            columns?.txt_sequence_number?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.txt_sequence_number
                  ?.column_validation_schema_name as "vsCheckSequenceNo"
              ](
                columns?.txt_sequence_number?.column_display_name_1,
                columns?.txt_sequence_number?.column_not_null
              ),
            }
            : defaultReturn;

        case "DDL_PACKAGE_TYPE_ID":
          return columns?.ddl_package_type_id?.column_visibility &&
            columns?.ddl_package_type_id?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.ddl_package_type_id
                  ?.column_validation_schema_name as "vsCheckSelect"
              ](
                columns?.ddl_package_type_id?.column_display_name_1,
                columns?.ddl_package_type_id?.column_not_null
              ),
            }
            : defaultReturn;

        case "TXT_DESCRIPTION":
          return columns?.txt_description?.column_visibility &&
            columns?.txt_description?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.txt_description
                  ?.column_validation_schema_name as "vsCheckDescription1"
              ](
                columns?.txt_description?.column_display_name_1,
                columns?.txt_description?.column_not_null
              ),
            }
            : defaultReturn;

        case "TXT_NOTES":
          return columns?.txt_notes?.column_visibility &&
            columns?.txt_notes?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.txt_notes
                  ?.column_validation_schema_name as "vsCheckTextArea"
              ](
                columns?.txt_notes?.column_display_name_1,
                columns?.txt_notes?.column_not_null
              ),
            }
            : defaultReturn;

        case "SWT_STATUS":
          return columns?.swt_status?.column_visibility &&
            columns?.swt_status?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.swt_status
                  ?.column_validation_schema_name as "vsCheckSelect"
              ](
                columns?.swt_status?.column_display_name_1,
                columns?.swt_status?.column_not_null
              ),
            }
            : defaultReturn;

        default:
          return defaultReturn;
      }
    },
    [columns]
  );



  React.useImperativeHandle(props.segmentRef, () => ({
    getData: async () => {
      let isValidated = true;
      let params: IPackageDefaultValue = defaultValue;
      await handleSubmit(
        (param: IPackageDefaultValue) => {
          params = param;
        },

        (param: FieldErrors<IPackageDefaultValue>) => {
          isValidated = false;
          const fieldError = Object.keys(param)[0] as keyof IPackageDefaultValue;
          toast.error(String(param[fieldError]?.message || "Please fill required fields"));
        }
      )();
      return { isValidated, params };
    },

    clearAll: () => {
      reset({ ...defaultValue });
      setFocus("txt_package_name");
    },
    getPackageName: () => {
      return getValues("txt_package_name") ?? "";
    },
  }));



  return (
    <FormProvider {...formMethods}>
      {props?.tab_package_details?.tab_visibility && (
        <LayoutSet1 title={props?.tab_package_details?.tab_display_name_1}
          sx={{ height: "auto", minHeight: 0 }}
        >

          <Grid container sx={containerSpacing2CSS} alignItems={"center"}>
            {(columns?.txt_package_name?.column_visibility) && (
              <Grid xs={12} sm={4} md={3} order={columns?.txt_package_name?.column_sequence_no}>
                <InputRF
                  name="txt_package_name"
                  label={columns?.txt_package_name?.column_display_name_1}
                  isRequired={columns?.txt_package_name?.column_not_null}
                  title={columns?.txt_package_name?.column_tool_tip ?? undefined}
                  rules={fieldValidations("TXT_PACKAGE_NAME")}
                  transformType={columns?.txt_package_name?.text_transformation}


                />
              </Grid>
            )}

            {(columns?.txt_package_code?.column_visibility) && (
              <Grid xs={12} sm={3} md={2} order={columns?.txt_package_code?.column_sequence_no}>
                <InputRF
                  name="txt_package_code"
                  label={columns?.txt_package_code?.column_display_name_1}
                  isRequired={columns?.txt_package_code?.column_not_null}
                  rules={fieldValidations("TXT_PACKAGE_CODE")}
                  title={columns?.txt_package_code?.column_tool_tip ?? undefined}
                  transformType={columns?.txt_package_code?.text_transformation}

                />
              </Grid>
            )}

            {(columns?.atc_item?.column_visibility) && (
              <Grid xs={12} sm={2} md={4} sx={{ order: columns?.atc_item?.column_sequence_no }}>
                <AutoCompleteRF<IItemOption>
                  name="atc_item"
                  label={columns?.atc_item?.column_display_name_1}
                  rules={fieldValidations("ATC_ITEM")}
                  transformType={columns?.atc_item?.text_transformation}
                  title={columns?.atc_item?.column_tool_tip ?? undefined}
                  isRequired={columns?.atc_item?.column_not_null}
                  // apiFn={() => `${ApiBaseAddress}${vMasterAPIPath}/v1/IMS/IMS_items/GetBillingItemList?status=true & flag=ONLY_PACKAGE_ITEMS`}
                  optionList={packageCandidates?.data ?? []}
                  pLoading={isPackageLoading}
                  getOptionLabel={(option: IItemOption) => `${option.item_name}`}
                  isOptionEqualToValue={(a: IItemOption, b: IItemOption) => a.item_id === b.item_id}
                  renderOption={(propss: any, option: IItemOption) => (
                    <AutocompleteOption {...propss} key={option.item_id}>{option.item_name}</AutocompleteOption>
                  )}
                  defaultValue={null}
                />
              </Grid>
            )}

            {(columns?.txt_sequence_number?.column_visibility) && (
              <Grid xs={6} sm={2} md={1} order={columns?.txt_sequence_number?.column_sequence_no}>
                <InputRF
                  name="txt_sequence_number"
                  label={columns?.txt_sequence_number?.column_display_name_1}
                  transformType={columns?.txt_sequence_number?.text_transformation}
                  // rules={fieldValidations("TXT_SEQUENCE_NUMBER")}
                  isRequired={columns?.txt_sequence_number?.column_not_null}
                  title={columns?.txt_sequence_number?.column_tool_tip ?? undefined}
                />
              </Grid>
            )}

            {(columns?.ddl_package_type_id?.column_visibility) && (
              <Grid xs={12} sm={3} md={2} order={columns?.ddl_package_type_id?.column_sequence_no}>
                <SelectRF
                  placeholder="-Select-"
                  name="ddl_package_type_id"
                  rules={fieldValidations("DDL_PACKAGE_TYPE_ID")}
                  label={columns?.ddl_package_type_id?.column_display_name_1}
                  transformType={columns?.ddl_package_type_id?.text_transformation}
                  title={columns?.ddl_package_type_id?.column_tool_tip ?? undefined}
                  isRequired={columns?.ddl_package_type_id?.column_not_null}
                >

                  {packageTypeList?.data?.map((data: IQuickCode) => (
                    <Option key={data.quick_code_value_id} value={data.code}>
                      {data.description}
                    </Option>
                  ))}

                </SelectRF>
              </Grid>
            )}

            {(columns?.txt_description?.column_visibility) && (
              <Grid xs={12} sm={6} md={6} order={columns?.txt_description?.column_sequence_no}>
                <TextAreaRF name="txt_description" label={columns?.txt_description?.column_display_name_1}
                  rules={fieldValidations("TXT_DESCRIPTION")}
                  title={columns?.txt_description?.column_tool_tip ?? undefined}
                  isRequired={columns?.txt_description?.column_not_null}
                />
              </Grid>
            )}

            {(columns?.txt_notes?.column_visibility) && (
              <Grid xs={12} sm={6} md={6} order={columns?.txt_notes?.column_sequence_no ?? 7}>
                <TextAreaRF name="txt_notes" label={columns?.txt_notes?.column_display_name_1}
                  rules={fieldValidations("TXT_NOTES")}
                  isRequired={columns?.txt_notes?.column_not_null}
                  title={columns?.txt_notes?.column_tool_tip ?? undefined}
                />
              </Grid>
            )}


            {(columns?.swt_status?.column_visibility) && (
              <Grid xs={6} sm={3} md={3} order={columns?.swt_status?.column_sequence_no}>
                <SelectRF
                  placeholder="-Select-"
                  name="swt_status"
                  label={columns?.swt_status?.column_display_name_1}
                  rules={fieldValidations("SWT_STATUS")}
                  isRequired={columns?.swt_status?.column_not_null}
                  title={columns?.swt_status?.column_tool_tip ?? undefined}
                  transformType={columns?.swt_status?.text_transformation}
                >
                  {statusList?.data?.map((status: any) => (
                    <Option key={status.id} value={status.value}>
                      {status.value}
                    </Option>
                  ))}
                </SelectRF>
              </Grid>
            )}


            {(columns?.swt_opd_consultation_free_rule?.column_visibility) && (
              <Grid xs={6} sm={3} md={3} sx={{ order: columns?.swt_opd_consultation_free_rule?.column_sequence_no, display: "flex", flexDirection: "column", alignItems: "center" }}>
                <FormLabelAT>{columns?.swt_opd_consultation_free_rule?.column_display_name_1}
                </FormLabelAT>
                <SwitchRF name="swt_opd_consultation_free_rule" startDecorator="No" endDecorator="Yes"
                  size="sm"
                  sx={{
                    "--Switch-trackWidth": "70px",
                    "--Switch-trackHeight": "26px",
                    "--Switch-thumbSize": "20px",
                  }}
                />
              </Grid>
            )}

            {(columns?.swt_package_for_ipd?.column_visibility) && (
              <Grid xs={6} sm={3} md={3} sx={{ order: columns?.swt_package_for_ipd?.column_sequence_no, display: "flex", flexDirection: "column", alignItems: "center" }}>
                <FormLabelAT>{columns?.swt_package_for_ipd?.column_display_name_1}</FormLabelAT>
                <SwitchRF name="swt_package_for_ipd" startDecorator="No" endDecorator="Yes"
                  size="sm"
                  sx={{
                    "--Switch-trackWidth": "70px",
                    "--Switch-trackHeight": "26px",
                    "--Switch-thumbSize": "20px",
                  }}
                />
              </Grid>
            )}

            {(columns?.swt_package_for_opd?.column_visibility) && (
              <Grid xs={6} sm={3} md={3} sx={{ order: columns?.swt_package_for_opd?.column_sequence_no, display: "flex", flexDirection: "column", alignItems: "center" }}>
                <FormLabelAT>{columns?.swt_package_for_opd?.column_display_name_1
                }</FormLabelAT>
                <SwitchRF name="swt_package_for_opd" startDecorator="No" endDecorator="Yes"
                  size="sm"
                  sx={{
                    "--Switch-trackWidth": "70px",
                    "--Switch-trackHeight": "26px",
                    "--Switch-thumbSize": "20px",
                  }}
                />
              </Grid>
            )}

            {(columns?.swt_is_amount_show_in_billing?.column_visibility) && (
              <Grid xs={6} sm={3} md={3} sx={{ order: columns?.swt_is_amount_show_in_billing?.column_sequence_no, display: "flex", flexDirection: "column", alignItems: "center" }}>
                <FormLabelAT>{columns?.swt_is_amount_show_in_billing?.column_display_name_1}</FormLabelAT>
                <SwitchRF name="swt_is_amount_show_in_billing" startDecorator="No" endDecorator="Yes"
                  size="sm"
                  sx={{
                    "--Switch-trackWidth": "70px",
                    "--Switch-trackHeight": "26px",
                    "--Switch-thumbSize": "20px",
                  }} />
              </Grid>
            )}

            {(columns?.swt_is_fixed_item?.column_visibility) && (
              <Grid xs={6} sm={3} md={3} sx={{ order: columns?.swt_is_fixed_item?.column_sequence_no, display: "flex", flexDirection: "column", alignItems: "center" }}>
                <FormLabelAT>{columns?.swt_is_fixed_item?.column_display_name_1}</FormLabelAT>
                <SwitchRF name="swt_is_fixed_item" startDecorator="No" endDecorator="Yes"
                  size="sm"
                  sx={{
                    "--Switch-trackWidth": "70px",
                    "--Switch-trackHeight": "26px",
                    "--Switch-thumbSize": "20px",
                  }} />
              </Grid>
            )}

            {(columns?.swt_is_package_cost_fixed?.column_visibility) && (
              <Grid xs={6} sm={3} md={3} sx={{ order: columns?.swt_is_package_cost_fixed?.column_sequence_no, display: "flex", flexDirection: "column", alignItems: "center" }}>
                <FormLabelAT>{columns?.swt_is_package_cost_fixed?.column_display_name_1}</FormLabelAT>
                <SwitchRF name="swt_is_package_cost_fixed" startDecorator="No" endDecorator="Yes"
                  size="sm"
                  sx={{
                    "--Switch-trackWidth": "70px",
                    "--Switch-trackHeight": "26px",
                    "--Switch-thumbSize": "20px",
                  }} />
              </Grid>
            )}

            {(columns?.swt_is_auto_billing?.column_visibility) && (
              <Grid xs={6} sm={3} md={3} sx={{ order: columns?.swt_is_auto_billing?.column_sequence_no, display: "flex", flexDirection: "column", alignItems: "center" }}>
                <FormLabelAT>{columns?.swt_is_auto_billing?.column_display_name_1}</FormLabelAT>
                <SwitchRF name="swt_is_auto_billing" startDecorator="No" endDecorator="Yes"
                  size="sm"
                  sx={{
                    "--Switch-trackWidth": "70px",
                    "--Switch-trackHeight": "26px",
                    "--Switch-thumbSize": "20px",
                  }} />
              </Grid>
            )}

          </Grid>
        </LayoutSet1>
      )}
    </FormProvider>
  );
};

export default Ims_package_master_form_details_segment;
Ims_package_master_form_details_segment.displayName = "Ims_package_master_form_details_segment";


