"use client";
import * as React from "react";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import {
  Grid,
  IconButton,
  Modal,
  ModalDialog,
  Stack,
  Tooltip,
  Option,
} from "@mui/joy";
import SelectRF from "@acutech_lib/SelectRF";
import {
  containerSpacing1CSS,
  containerSpacing2CSS,
  inputEndDecorator2CSS,
} from "@acutech_appearance/customStyle";
import AddIcon from "@mui/icons-material/Add";
import InputRF from "@acutech_lib/InputRF";
import SwitchRF from "@acutech_lib/SwitchRF";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import Sym_unit_of_measurement_group_master_segment from "../sym_unit_of_measurement_group_master/sym_unit_of_measurement_group_master_segment";
import Sym_unit_of_measurement_group_list_segment from "../sym_unit_of_measurement_group_list/sym_unit_of_measurement_group_list_segment";
import { toast } from "react-toastify";
import { IUomMasterTabDetails } from "./Isym_unit_of_measurement_master_section";
import { IUomGroupMasterTabDetails } from "../sym_unit_of_measurement_group_master/Isym_unit_of_measurement_group_master_section";
import { IUomGroupListTabDetails } from "../sym_unit_of_measurement_group_list/Isym_unit_of_measurement_group_list_section";
import ScaleIcon from "@mui/icons-material/Scale";
import * as allVs from "@acutech_utils/validationSchema";
import { iconSize_14px } from "@acutech_appearance/iconSize";
type AdditionalFieldType =
  | "UOMGROUP"
  | "UOMCODE"
  | "UOMNAME"
  | "DISPLAYNAME"
  | "UOMVALUE";

interface IProps {
  tab_uom_master?: IUomMasterTabDetails | undefined;
  tab_uom_group_master?: IUomGroupMasterTabDetails | undefined;
  tab_uom_group_list?: IUomGroupListTabDetails | undefined;
}
export interface IUomMastrDefault {
  ddl_uom_group?: string | undefined;
  txt_uom_code?: string | undefined;
  txt_uom_name?: string | undefined;
  txt_uom_display_name?: string | undefined;
  txt_uom_value?: string | undefined;
  swt_status?: boolean;
  swt_convert_to_unit?: boolean;
}
const initValues: IUomMastrDefault = {
  ddl_uom_group: "",
  txt_uom_code: "",
  txt_uom_name: "",
  txt_uom_display_name: "",
  txt_uom_value: "",
  swt_status: true,
  swt_convert_to_unit: true,
};
const SYM_unit_of_measurement_master_segment = ({
  ref,
  ...props
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  const tab_uom_master = props?.tab_uom_master;
  const columns = tab_uom_master?.columns;
  const [open, setOpen] = React.useState<boolean>(false);
  const formMethods = useForm({
    defaultValues: initValues,
  });
  const {
    getValues,
    reset,
    handleSubmit,
    watch,
    setValue,
    formState: { isValid: fromIsValid },
  } = formMethods;
  const [stripe, setStripe] = React.useState("odd");

  const handleOnClose = async () => {
    setOpen(false);
  };
  const uom_group = [
    { id: "1", value: "Diagnostics Test" },
    { id: "1", value: "Drugs" },
    { id: "1", value: "Height" },
    { id: "1", value: "Item" },
    { id: "1", value: "Valuem" },
    { id: "1", value: "Weight" },
  ];
  React.useImperativeHandle(
    ref,
    () => ({
      getData: async () => {
        let isValidated = true;
        var param = initValues;
        await handleSubmit(
          (param1: IUomMastrDefault) => {
            param = param1;
          },
          (param: FieldErrors<IUomMastrDefault>) => {
            isValidated = false;
            const fieldError = Object.keys(
              param,
            )[0] as unknown as IUomMastrDefault;
            const eProperty =
              fieldError as unknown as keyof FieldErrors<IUomMastrDefault>;
            toast.error(param[eProperty]?.message);
          },
        )();
        return { isValidated, param };
      },
      clearAll: async () => {
        reset({ ...initValues });
      },
    }),
    [],
  );

  const fieldValidations = React.useCallback(
    (Flag: AdditionalFieldType) => {
      const defaultReturn = undefined;
      switch (Flag) {
        case "UOMGROUP": {
          return columns?.ddl_uom_group?.column_visibility
            ? {
                ...allVs[
                  columns?.ddl_uom_group
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_uom_group?.column_display_name_1,
                  columns?.ddl_uom_group?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "UOMCODE": {
          return columns?.txt_uom_code?.column_visibility
            ? {
                ...allVs[
                  columns?.txt_uom_code
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_uom_code?.column_display_name_1,
                  columns?.txt_uom_code?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "UOMNAME": {
          return columns?.txt_uom_name?.column_visibility
            ? {
                ...allVs[
                  columns?.txt_uom_name
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_uom_name?.column_display_name_1,
                  columns?.txt_uom_name?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "DISPLAYNAME": {
          return columns?.txt_uom_display_name?.column_visibility
            ? {
                ...allVs[
                  columns?.txt_uom_display_name
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_uom_display_name?.column_display_name_1,
                  columns?.txt_uom_display_name?.column_not_null,
                ),
              }
            : defaultReturn;
        }
        case "UOMVALUE": {
          return columns?.txt_uom_value?.column_visibility
            ? {
                ...allVs[
                  columns?.txt_uom_value
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_uom_value?.column_display_name_1,
                  columns?.txt_uom_value?.column_not_null,
                ),
              }
            : defaultReturn;
        }
      }
    },
    [columns],
  );
  return (
    <FormProvider {...formMethods}>
      <LayoutSet1
        title={tab_uom_master?.tab_display_name_1}
        subtitle={tab_uom_master?.tab_display_name_2}
        widgetIcon={<ScaleIcon sx={{ color: "#007475" }} />}
      >
        <Grid container sx={{ ...containerSpacing2CSS }}>
          {columns?.ddl_uom_group?.column_visibility && (
            <Grid sm={3} xs={12} md={3}>
              <SelectRF
                name="ddl_uom_group"
                size="sm"
                rules={fieldValidations("UOMGROUP")}
                isRequired={columns?.ddl_uom_group?.column_not_null}
                label={columns?.ddl_uom_group?.column_display_name_1}
                title={columns?.ddl_uom_group?.column_tool_tip}
                endDecorator={
                  <IconButton sx={inputEndDecorator2CSS}>
                    <Tooltip title="add" variant="soft">
                      <AddIcon
                        onClick={() => setOpen(true)}
                        sx={iconSize_14px}
                      />
                    </Tooltip>
                  </IconButton>
                }
              >
                {uom_group?.map((x, index) => (
                  <Option key={index} value={x?.value}>
                    {x?.value}
                  </Option>
                ))}
              </SelectRF>
            </Grid>
          )}
          {columns?.txt_uom_code?.column_visibility && (
            <Grid sm={3} xs={12} md={3}>
              <InputRF
                name="txt_uom_code"
                label={columns?.txt_uom_code?.column_display_name_1}
                rules={fieldValidations("UOMCODE")}
                isRequired={columns?.txt_uom_code?.column_not_null}
                title={`${columns?.txt_uom_code?.column_tool_tip}`}
              ></InputRF>
            </Grid>
          )}
          {columns?.txt_uom_name?.column_visibility && (
            <Grid sm={3} xs={12} md={3}>
              <InputRF
                name="txt_uom_name"
                label={columns?.txt_uom_name?.column_display_name_1}
                rules={fieldValidations("UOMNAME")}
                isRequired={columns?.txt_uom_name?.column_not_null}
                title={`${columns?.txt_uom_name?.column_tool_tip}`}
              ></InputRF>
            </Grid>
          )}
          {columns?.txt_uom_display_name?.column_visibility && (
            <Grid sm={3} xs={12} md={3}>
              <InputRF
                name="txt_uom_display_name"
                label={columns?.txt_uom_display_name?.column_display_name_1}
                title={`${columns?.txt_uom_display_name?.column_tool_tip}`}
              ></InputRF>
            </Grid>
          )}
          {columns?.txt_uom_value?.column_visibility && (
            <Grid sm={3} xs={12} md={3}>
              <InputRF
                name="txt_uom_value"
                label={columns?.txt_uom_value?.column_display_name_1}
                title={`${columns?.txt_uom_value?.column_tool_tip}`}
              ></InputRF>
            </Grid>
          )}
          {columns?.swt_status?.column_visibility && (
            <Grid sm={3} xs={12} md={3}>
              <Stack direction={"column"} sx={{ display: "flex" }}>
                <FormLabelAT>
                  {columns?.swt_status?.column_display_name_1}
                </FormLabelAT>
                <SwitchRF
                  sx={{ display: "flex", alignSelf: "start" }}
                  size="sm"
                  name="swt_status"
                  startDecorator="Inactive"
                  endDecorator="Active"
                />
              </Stack>
            </Grid>
          )}
          {columns?.swt_convert_to_unit?.column_visibility && (
            <Grid sm={3} xs={12} md={3}>
              <Stack direction={"column"} sx={{ display: "flex" }}>
                <FormLabelAT>
                  {columns?.swt_convert_to_unit?.column_display_name_1}
                </FormLabelAT>
                <SwitchRF
                  sx={{ display: "flex", alignSelf: "start" }}
                  size="sm"
                  name="swt_convert_to_unit"
                />
              </Stack>
            </Grid>
          )}
        </Grid>
      </LayoutSet1>
      <Modal open={open} onClose={handleOnClose}>
        <ModalDialog
          sx={{
            padding: "0",
            margin: "0",
            paddingTop: "0px",
            marginTop: "0px",
            width: "80%",
          }}
        >
          {props?.tab_uom_group_master?.tab_visibility && (
            <Grid sm={12} xs={12}>
              <Sym_unit_of_measurement_group_master_segment
                tab_uom_group_master={props?.tab_uom_group_master}
              ></Sym_unit_of_measurement_group_master_segment>
            </Grid>
          )}
          {props?.tab_uom_group_list?.tab_visibility && (
            <Grid sx={{ overflow: "auto" }} sm={12} xs={12}>
              <Sym_unit_of_measurement_group_list_segment
                tab_uom_group_list={props?.tab_uom_group_list}
              ></Sym_unit_of_measurement_group_list_segment>
            </Grid>
          )}
        </ModalDialog>
      </Modal>
    </FormProvider>
  );
};

export default React.memo(SYM_unit_of_measurement_master_segment);
SYM_unit_of_measurement_master_segment.displayName =
  "SYM_unit_of_measurement_master_segment";
