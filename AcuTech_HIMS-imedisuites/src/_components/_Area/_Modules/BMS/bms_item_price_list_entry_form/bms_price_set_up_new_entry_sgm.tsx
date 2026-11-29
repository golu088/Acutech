"use client";
import * as React from "react";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import {
  IPopFacility,
  IPopupGrid,
  ISetupEntryTabsDetails,
  QuickCode,
  UnitOfMeasurement,
} from "./Ibms_item_price_list_entry_form";
import { Box, Grid, Option, Stack, useTheme } from "@mui/joy";
import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import SwitchRF from "@acutech_lib/SwitchRF";
import DateTimePickerRF from "@acutech_lib/DateTimePickerRF";
import { toast } from "react-toastify";
import { v4 as uuidv4 } from "uuid";
import * as allVs from "@acutech_utils/validationSchema";
import { useMediaQuery } from "@mui/material";
interface IProps {
  UomData: UnitOfMeasurement[];
  overWriteList: QuickCode[];
  popupFacility: IPopFacility;
  tab_setup_entry_form_details?: ISetupEntryTabsDetails;
  popupApi: {
    item_id: number;
    facility_id: number;
    facility_code: string;
    price_list_id: number;
  };
}
type AdditionalFieldType =
  | "PRICE_AMOUNT"
  | "PRICE_UOM_ID"
  | "EFFECTIVE_DATE_FROM"
  | "EFFECTIVE_DATE_TO"
  | "IS_DISCOUNT_ALLOWED"
  | "MAX_DISCOUNT_ALLOWED"
  | "OVERWRITE"
  | "STATUS";
const Bms_price_set_up_new_entry_sgm = ({
  ref,
  ...props
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  const theme = useTheme();
  const sm = useMediaQuery(theme.breakpoints.up("md"));
  const xs = useMediaQuery(theme.breakpoints.up("sm"));

  const popupFacility = props?.popupFacility;
  const popupApi = props.popupApi;
  console.log("popupFacility==1", props.popupApi);
  const initValues: IPopupGrid = {
    reference_id: uuidv4(),
    serial_no: 0,
    item_id: popupApi?.item_id,
    item_price_list_id: 0,
    price_uom_id: 47,
    price_amount: "",
    is_discount_allowed: false,
    max_discount_allowed: "",
    ddl_overwrite: "NO",
    effective_date_from: null,
    effective_date_from_v: null,
    effective_date_to: null,
    effective_date_to_v: null,
    status_new: true,
    tense: "",
  };
  const formMethods = useForm<IPopupGrid>({
    defaultValues: initValues,
  });
  const columns = props?.tab_setup_entry_form_details?.columns;
  console.log("lkkk111", columns?.price_amount?.column_validation_schema_name);

  const fieldValidations = React.useCallback(
    (flag: AdditionalFieldType) => {
      let defaultReturn = undefined;
      switch (flag) {
        case "PRICE_UOM_ID": {
          return columns?.price_uom_id?.column_visibility &&
            columns?.price_uom_id?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.price_uom_id
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.price_uom_id?.column_display_name_1,
                  columns?.price_uom_id?.column_not_null
                ),
              }
            : defaultReturn;
        }

        case "PRICE_AMOUNT": {
          return columns?.price_amount?.column_visibility &&
            columns?.price_amount?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.price_amount
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.price_amount?.column_display_name_1,
                  columns?.price_amount?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "EFFECTIVE_DATE_FROM": {
          return columns?.effective_date_from?.column_visibility &&
            columns?.effective_date_from?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.effective_date_from
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.effective_date_from?.column_display_name_1,
                  columns?.effective_date_from?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "EFFECTIVE_DATE_TO": {
          return columns?.effective_date_to?.column_visibility &&
            columns?.effective_date_to?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.effective_date_to
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.effective_date_to?.column_display_name_1,
                  columns?.effective_date_to?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "IS_DISCOUNT_ALLOWED": {
          return columns?.is_discount_allowed?.column_visibility &&
            columns?.is_discount_allowed?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.is_discount_allowed
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.is_discount_allowed?.column_display_name_1,
                  columns?.is_discount_allowed?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "MAX_DISCOUNT_ALLOWED": {
          return columns?.max_discount_allowed?.column_visibility &&
            columns?.max_discount_allowed?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.max_discount_allowed
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.max_discount_allowed?.column_display_name_1,
                  columns?.max_discount_allowed?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "OVERWRITE": {
          return columns?.ddl_overwrite?.column_visibility &&
            columns?.ddl_overwrite?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_overwrite
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_overwrite?.column_display_name_1,
                  columns?.ddl_overwrite?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "STATUS": {
          return columns?.status_new?.column_visibility &&
            columns?.status_new?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.status_new
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.status_new?.column_display_name_1,
                  columns?.status_new?.column_not_null
                ),
              }
            : defaultReturn;
        }
        default:
          defaultReturn;
      }
    },
    [columns]
  );
  console.log("columns", columns?.status_new?.column_visibility);

  const {
    handleSubmit,
    watch,
    setValue,
    clearErrors,
    reset,
    getValues,
    formState: { isValid: fromIsValid },
    setFocus,
  } = formMethods;
  React.useImperativeHandle(
    ref,
    () => ({
      getData: async () => {
        let isValidated = true;
        let param = null;
        await handleSubmit(
          (param1: IPopupGrid) => {
            param = {
              reference_id: param1.reference_id,
              item_id: popupApi?.item_id,
              item_price_list_id: param1.item_price_list_id,
              price_uom_id: param1.price_uom_id,
              price_amount: param1.price_amount,
              is_discount_allowed: param1.is_discount_allowed,
              max_discount_allowed: param1.max_discount_allowed,
              ddl_overwrite: param1.ddl_overwrite,
              effective_date_from: param1.effective_date_from,
              effective_date_from_v: param1.effective_date_from_v,
              effective_date_to: param1.effective_date_to,
              effective_date_to_v: param1.effective_date_to_v,
              status_new: param1.status_new,
              tense: param1.tense,
            };
          },
          (param2: FieldErrors<IPopupGrid>) => {
            isValidated = false;
            param = param2;
            const fieldError = (Object.keys(
              param2
            )[0] as unknown) as IPopupGrid;
            const eProperty = (fieldError as unknown) as keyof FieldErrors<
              IPopupGrid
            >;
            toast.error(param2[eProperty]?.message);
          }
        )();

        return { isValidated, param };
      },
      crearAll: async (isAllClear = false) => {
        setFocus("price_amount");
        if (isAllClear) {
          reset(initValues);
        } else {
          reset(initValues);
        }
      },
    }),
    []
  );
  React.useEffect(() => {
    setFocus("price_amount");
  }, []);
  console.log("console--1", xs, sm);

  return (
    <FormProvider {...formMethods}>
      <Box height={sm === true ? "47vh" : "auto"}>
        <Grid container sx={containerSpacing2CSS}>
          {columns?.price_uom_id?.column_visibility && (
            <Grid
              xs={12}
              sm={12}
              md={6}
              lg={4}
              sx={{ order: columns?.price_uom_id?.column_sequence_no }}
            >
              <SelectRF
                name={"price_uom_id"}
                title={columns?.price_uom_id?.column_tool_tip ?? ""}
                label={columns?.price_uom_id?.column_display_name_1}
                placeholder={columns?.price_uom_id?.column_place_holder ?? ""}
                tabIndex={columns?.price_uom_id?.column_sequence_no + 1}
                rules={fieldValidations("PRICE_UOM_ID")}
                isRequired={columns?.price_uom_id?.column_not_null}
              >
                {props?.UomData?.map(
                  (item: UnitOfMeasurement, index: number) => (
                    <Option key={item?.uom_id} value={item.uom_id}>
                      {item.uom_display_name}
                    </Option>
                  )
                )}
              </SelectRF>
            </Grid>
          )}
          {columns?.price_amount?.column_visibility && (
            <Grid
              xs={12}
              sm={12}
              md={6}
              lg={4}
              sx={{ order: columns?.price_amount?.column_sequence_no }}
            >
              <InputRF
                name={"price_amount"}
                title={columns?.price_amount?.column_tool_tip ?? ""}
                label={columns?.price_amount?.column_display_name_1}
                placeholder={columns?.price_amount?.column_place_holder ?? ""}
                tabIndex={columns?.price_amount?.column_sequence_no + 1}
                rules={fieldValidations("PRICE_AMOUNT")}
                isRequired={columns?.price_amount?.column_not_null}
                type="number"
              ></InputRF>
            </Grid>
          )}
          {columns?.effective_date_from?.column_visibility && (
            <Grid
              xs={12}
              sm={12}
              md={6}
              lg={4}
              sx={{ order: columns?.effective_date_from?.column_sequence_no }}
            >
              <FormLabelAT>
                {columns?.effective_date_from?.column_display_name_1}
              </FormLabelAT>
              <DateTimePickerRF
                name="effective_date_from"
                formControlSx={{
                  "& .MuiInput-root": {
                    width: "100%",
                  },
                }}
                rules={fieldValidations("EFFECTIVE_DATE_FROM")}
              ></DateTimePickerRF>
            </Grid>
          )}
          {columns?.effective_date_to?.column_visibility && (
            <Grid
              xs={12}
              sm={12}
              md={6}
              lg={4}
              sx={{ order: columns?.effective_date_to?.column_sequence_no }}
            >
              <FormLabelAT>
                {columns?.effective_date_to?.column_display_name_1}
              </FormLabelAT>
              <DateTimePickerRF
                name="effective_date_to"
                formControlSx={{
                  "& .MuiInput-root": {
                    width: "100%",
                  },
                }}
              ></DateTimePickerRF>
            </Grid>
          )}
          {columns?.is_discount_allowed?.column_visibility && (
            <Grid
              xs={12}
              sm={12}
              md={6}
              lg={4}
              sx={{ order: columns?.is_discount_allowed?.column_sequence_no }}
            >
              <Stack
                direction={"column"}
                sx={{
                  display: "flex",
                }}
              >
                <FormLabelAT>
                  {" "}
                  {columns?.is_discount_allowed?.column_display_name_1}
                </FormLabelAT>
                <SwitchRF
                  sx={{ display: "flex", alignSelf: "start" }}
                  size="sm"
                  name="is_discount_allowed"
                  startDecorator={
                    columns?.is_discount_allowed?.column_display_name_2
                  }
                  endDecorator={
                    columns?.is_discount_allowed?.column_display_name_3
                  }
                ></SwitchRF>
              </Stack>
            </Grid>
          )}
          {columns?.max_discount_allowed?.column_visibility && (
            <Grid
              xs={12}
              sm={12}
              md={6}
              lg={4}
              sx={{
                order: columns?.max_discount_allowed?.column_sequence_no,
              }}
            >
              <InputRF
                name={"max_discount_allowed"}
                title={columns?.max_discount_allowed?.column_tool_tip ?? ""}
                label={columns?.max_discount_allowed?.column_display_name_1}
                placeholder={
                  columns?.max_discount_allowed?.column_place_holder ?? ""
                }
                tabIndex={columns?.max_discount_allowed?.column_sequence_no + 1}
                rules={fieldValidations("MAX_DISCOUNT_ALLOWED")}
                isRequired={columns?.max_discount_allowed?.column_not_null}
              ></InputRF>
            </Grid>
          )}
          {columns?.ddl_overwrite?.column_visibility && (
            <Grid
              xs={12}
              sm={12}
              md={6}
              lg={4}
              sx={{ order: columns?.ddl_overwrite?.column_sequence_no }}
            >
              <SelectRF
                name={"ddl_overwrite"}
                title={columns?.ddl_overwrite?.column_tool_tip ?? ""}
                label={columns?.ddl_overwrite?.column_display_name_1}
                placeholder={columns?.ddl_overwrite?.column_place_holder ?? ""}
                rules={fieldValidations("OVERWRITE")}
                isRequired={columns?.ddl_overwrite?.column_not_null}
              >
                {props?.overWriteList?.map((item: QuickCode, index: number) => (
                  <Option key={item?.quick_code_value_id} value={item.value}>
                    {item.value}
                  </Option>
                ))}
              </SelectRF>
            </Grid>
          )}
          {columns?.status_new?.column_visibility && (
            <Grid
              xs={12}
              sm={12}
              md={6}
              lg={4}
              sx={{ order: columns?.status_new?.column_sequence_no }}
            >
              <Stack
                direction={"column"}
                sx={{
                  display: "flex",
                }}
              >
                <FormLabelAT>
                  {columns?.status_new?.column_display_name_1}
                </FormLabelAT>
                <SwitchRF
                  sx={{ display: "flex", alignSelf: "start" }}
                  size="sm"
                  name="status_new"
                  startDecorator={columns?.status_new?.column_display_name_2}
                  endDecorator={columns?.status_new?.column_display_name_3}
                ></SwitchRF>
              </Stack>
            </Grid>
          )}
        </Grid>
      </Box>
    </FormProvider>
  );
};
export default React.memo(Bms_price_set_up_new_entry_sgm);
Bms_price_set_up_new_entry_sgm.displayName = "Bms_price_set_up_new_entry_sgm";
