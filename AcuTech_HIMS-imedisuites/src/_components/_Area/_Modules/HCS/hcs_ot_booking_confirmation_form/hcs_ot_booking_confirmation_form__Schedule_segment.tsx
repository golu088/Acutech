"use client";
import * as React from "react";
import {
  Button,
  Grid,
  Stack,
  Option,
  IconButton,
  AutocompleteOption,
  Box,
} from "@mui/joy";
import SelectRF from "@acutech_lib/SelectRF";
import { FormProvider, useFieldArray, useForm } from "react-hook-form";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import TimePickerRF from "@acutech_lib/TimePickerRF";
import AddIcon from "@mui/icons-material/Add";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import { Checkbox, Input } from "@mui/joy";
import { ApiBaseAddress } from "../../../../../_app_config/acutech_system_config";
import { useQuery } from "@tanstack/react-query";
import TextAreaRF from "@acutech_lib/TextAreaRF";
import AutoCompleteRF from "@acutech_lib/AutoCompleteRF";

import { format, getDate, set } from "date-fns";
import SendIcon from "@mui/icons-material/Send";
import * as allVs from "@acutech_utils/validationSchema";
import { GetCommonValueEP } from "@acutech_WEP_GLOBAL/HCS/hcs_commonsWEB/hcs_commonsWEB";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import { vFormsAPIPath, vGlobalAPIPath } from "@acutech_WEP/Base/baseEndPoints";
import { GetDepartmentsEP } from "@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/sym_departmentsWEB";
import { iconSize_15px } from "@acutech_appearance/iconSize";
import { vsCheckDate, vsCheckSelect } from "@acutech_utils/validationSchema";
import { ISegmentTabs } from "./hcs_ot_booking_confirmation_form_section";
import { Style, Visibility } from "@mui/icons-material";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { toast } from "react-toastify";
import { GetOTProcedureNameEP } from "@acutech_WEP_GLOBAL/IMS/ims_itemsWEB/ims_itemsWEB";
type IcheckList = {
  id: number;
  Name: string | null;
};

type IProcedureName = {
  item_id: number | null;
  item_name: string | null;
};

interface IHcs_ot_booking_confirmation_form__Schedule_segment {
  procedure_name: IProcedureName;
  procedure_department_id: number;
  performing_method_ids: number;
  dt_expected_date: string;
  dt_expected_end: string;
  expected_start_time: string;
  expected_end_time: Date | null;
  Procedure_id?: number;
  ot_ddl: number;
  columnRules?: ISegmentTabs;
}

interface IDeafultValue {
  auto_complete_procedure_name: IProcedureName;
  add_point?: string;
  checkLists?: IcheckList[];
  Procedure_department?: number;
  performing_method?: number;
  ot_ddl?: number;
  dt_expected_date?: Date | null;
  dt_expected_end?: Date | null;
  expected_start_time?: Date | null;
  expected_end_time?: Date;
}

const defaultValue: IDeafultValue = {
  checkLists: [
    {
      id: 0,
      Name: "test",
    },
  ],
  add_point: "",
  auto_complete_procedure_name: {
    item_id: 0,
    item_name: "",
  },
  Procedure_department: 0,
  performing_method: 0,
  ot_ddl: 0,
  dt_expected_date: null,
  dt_expected_end: null,
  expected_start_time: new Date(),
  expected_end_time: new Date(),
};
type AdditionalFieldType =
  | "PROCEDURE DEPARTMENT"
  | "PROCEDURE NAME"
  | "PERFORMING METHOD"
  | "OT NAME"
  | "SCHEDULED OT  DATE"
  | "START TIME"
  | "END TIME";
const Hcs_ot_booking_confirmation_form__Schedule_segment = React.forwardRef(
  (props: IHcs_ot_booking_confirmation_form__Schedule_segment, ref) => {
    // const intialvalues: Iapprovedfrom = {
    //   dt_expected_date: null,
    //   expected_start_time: null,
    //   expected_end_time: null,
    //   add_point: null,
    // };

    // const [otRequestDetail, setotRequestDetail] = React.useState<
    //   OtRequestInfoType | any
    // >();
    const [checkList, setcheckList] = React.useState<IcheckList[]>([]);
    const [error, seterror] = React.useState(defaultValue);

    const formMethods = useForm({
      defaultValues: defaultValue,
    });
    const {
      getValues,
      reset,
      handleSubmit,
      watch,
      setValue,
      control,
      formState: { isValid: fromIsValid },
    } = formMethods;
    const {
      fields: checkLists,
      append: addcheckLists,
      remove: removecheckLists,
      update: updatecheckLists,
    } = useFieldArray({
      control,
      name: "checkLists",
    });
    const alertToast = (msg: string, toastType: string = "info") => {
      toast[toastType as "success"](msg);
    };

    const ex_startTime = props.expected_start_time;
    const jsDate = ex_startTime
      ? ex_startTime.includes("T")
        ? new Date(Date.parse(ex_startTime))
        : new Date(Date.parse(`1970-01-01 ${ex_startTime}`))
      : null;
    //const jsDates = new Date(Date.parse(ex_startTime));
    const ex_endTime = props.expected_end_time;
    const jeDate = new Date(Date.parse(`${ex_endTime}`));
    // console.log("ex_startTime",jsDate,jsDates)
    const exdate = props.dt_expected_date;
    const jexDate = new Date(Date.parse(`""${exdate}`));
    let colRules = props?.columnRules?.columns;
    React.useImperativeHandle(ref, () => ({
      getData: async () => {
        var param = null;

        await handleSubmit(
          (param1) => {
            const ex_date = getValues();
            // console.log("dt_expected_date", ex_date)
            // if (ex_date?.dt_expected_date) {
            //   const expectedDate = new Date(ex_date.dt_expected_date);
            //   const currentDate = new Date();

            //   if (expectedDate > currentDate) {
            //     toast.warning("Please select a valid date.");
            //     return;
            //   }
            // }

            param = {
              ...param1,
              ...{
                item_id: getValues("auto_complete_procedure_name"),
                expected_start_time: ex_date?.expected_start_time
                  ? ex_date?.expected_start_time?.toLocaleTimeString()
                  : ex_date?.expected_start_time,
                expected_end_time: ex_date?.expected_end_time
                  ? ex_date?.expected_end_time?.toLocaleTimeString()
                  : ex_date?.expected_end_time,
                dt_expected_date: format(
                  getValues("dt_expected_date") as Date,
                  "yyyy/MM/dd 00:00:00.000"
                ),
                dt_expected_end: format(
                  getValues("dt_expected_end") as Date,
                  "yyyy/MM/dd 00:00:00.000"
                ),
              },
            };
          },
          (param: any) => {
            toast.error(param[Object.keys(param)[0]].message);
          }
        )();
        //}
        return param;
      },
    }));

    const column = props.columnRules?.columns;

    React.useEffect(() => {
      //setValue("performing_method", props.performing_method_ids ?? "");
      debugger;
      let vGetValue = getValues();
      reset({
        ...vGetValue,
        performing_method: props.performing_method_ids ?? 0,
        Procedure_department: props.procedure_department_id ?? "",
        auto_complete_procedure_name: props.procedure_name ?? null,

        // ? JSON.parse(props.procedure_name)
        //: defaultValue.auto_complete_procedure_name,

        ot_ddl: props.ot_ddl,
        dt_expected_date: props?.dt_expected_date
          ? new Date(Date.parse(props?.dt_expected_date))
          : null, //jexDate ? jexDate : new Date(),
        dt_expected_end: props?.dt_expected_end
          ? new Date(Date.parse(props?.dt_expected_end))
          : null,
        expected_start_time: jsDate,
        expected_end_time: jeDate,
        // expected_end_time: jeDate,
        //dt_expected_date: new time(time.parse(props.dt_expected_date)),
      });
    }, [
      props.performing_method_ids,
      props.procedure_department_id,
      props.procedure_name,
      props.Procedure_id,
      props?.ot_ddl,
    ]);

    const {
      isLoading: isOtnameLoading,
      error: OtnameError,
      data: OtnameList,
      isFetching: isSalutationFetching,
    } = useQuery({
      queryKey: ["Otname"],

      queryFn: async () => {
        return await GetCommonValueEP("OT_NAME", 1);
      },
    });

    const {
      isLoading: isOtmethodLoading,
      error: OtmethodError,
      data: OtmethodList,
      isFetching: isMethodFetching,
    } = useQuery({
      queryKey: ["Otmethod"],

      queryFn: async () => {
        return await GetQuickCodesEP("PERFORMING_METHOD", true, 5, 1);
      },
    });

    const {
      isLoading: isproceduredepLoading,
      error: OtproceduredepError,
      data: OtproceduredepList,
      isFetching: isproceduredepFetching,
    } = useQuery({
      queryKey: ["Otproceduredc"],

      queryFn: async () => {
        return await GetDepartmentsEP(
          0,
          0,
          true,
          5,
          1,
          JSON.stringify({
            flag: "OT_PROCEDURE",
            department_group_code: "Surgery",
          })
        );
      },
    });

    const vddl_procedure_department = watch("Procedure_department");
    const handleOnDepartmentChange = () => {
      setValue("auto_complete_procedure_name", { item_id: 0, item_name: "" });
    };
    // React.useEffect(()=>{
    //     setValue("auto_complete_procedure_name",{item_id:0,item_name:""})
    // },[vddl_procedure_department])

    const {
      isLoading: isProcedureLoading,
      error: procedureError,
      data: procedureList,
      isFetching: isProcedureFetching,
    } = useQuery({
      queryKey: ["procedure", vddl_procedure_department],

      queryFn: async () =>
        await GetOTProcedureNameEP(
          true,
          5,
          1,
          Number(vddl_procedure_department ?? 0)
        ),
    });

    const handelonaddclick = () => {
      const todolist = watch("add_point");
      addcheckLists({
        id: +new Date(),
        Name: todolist as string,

        /// details: "",
      });

      checkList.push({ id: +new Date(), Name: todolist as string });
      setcheckList((prev) => [...checkList]);
      setValue("add_point", "");

      //  reset({ add_point: "" })
    };
    const handleTimeAccept = (times: any) => {
      debugger;

      const s_time = watch("expected_start_time");
      const e_time = watch("expected_end_time");
      const jexDate = new Date(Date.parse(`${s_time}`));
      const eexDate = new Date(Date.parse(`${e_time}`));
      let date = new Date(jexDate);
      let datee = new Date(eexDate);

      let time1Milliseconds = date.getTime();
      let time1Milliseconds1 = datee.getTime();
      console.log("time1Milliseconds", s_time);

      console.log("s_time", e_time, datee);

      if (time1Milliseconds > time1Milliseconds1) {
        toast.warning("End time not valid");

        // errors.expected_end_time = 'End time must be after start time';
      }
    };

    const fieldValidations = React.useCallback(
      (Flag: AdditionalFieldType) => {
        const defaultReturn = undefined;
        switch (Flag) {
          case "OT NAME": {
            return column?.lib_ot_name?.column_visibility &&
              column?.lib_ot_name?.column_validation_schema_name
              ? {
                  ...allVs[
                    column?.lib_ot_name
                      ?.column_validation_schema_name as "vsCheckLength"
                  ](
                    column?.lib_ot_name?.column_display_name_1,
                    column?.lib_ot_name?.column_not_null
                  ),
                }
              : defaultReturn;
          }
          case "PROCEDURE DEPARTMENT": {
            return column?.lib_procedure_department?.column_visibility &&
              column?.lib_procedure_department?.column_validation_schema_name
              ? {
                  ...allVs[
                    column?.lib_procedure_department
                      ?.column_validation_schema_name as "vsCheckLength"
                  ](
                    column?.lib_procedure_department?.column_display_name_1,
                    column?.lib_procedure_department?.column_not_null
                  ),
                }
              : defaultReturn;
          }
          case "PROCEDURE NAME": {
            return column?.lib_procedure_name?.column_visibility &&
              column?.lib_procedure_name?.column_validation_schema_name
              ? {
                  ...allVs[
                    column?.lib_procedure_name
                      ?.column_validation_schema_name as "vsCheckLength"
                  ](
                    column?.lib_procedure_name?.column_display_name_1,
                    column?.lib_procedure_name?.column_not_null
                  ),
                }
              : defaultReturn;
          }
          case "PERFORMING METHOD": {
            return column?.lib_performing_method?.column_visibility &&
              column?.lib_performing_method?.column_validation_schema_name
              ? {
                  ...allVs[
                    column?.lib_performing_method
                      ?.column_validation_schema_name as "vsCheckLength"
                  ](
                    column?.lib_performing_method?.column_display_name_1,
                    column?.lib_performing_method?.column_not_null
                  ),
                }
              : defaultReturn;
          }
          case "SCHEDULED OT  DATE": {
            return column?.lib_scheduel_date?.column_visibility &&
              column?.lib_scheduel_date?.column_validation_schema_name
              ? {
                  ...allVs[
                    column?.lib_scheduel_date
                      ?.column_validation_schema_name as "vsCheckLength"
                  ](
                    column?.lib_scheduel_date?.column_display_name_1,
                    column?.lib_scheduel_date?.column_not_null
                  ),
                }
              : defaultReturn;
          }

          case "START TIME": {
            return column?.lib_scheduel_time?.column_visibility &&
              column?.lib_scheduel_time?.column_validation_schema_name
              ? {
                  ...allVs[
                    column?.lib_scheduel_time
                      ?.column_validation_schema_name as "vsCheckLength"
                  ](
                    column?.lib_scheduel_time?.column_display_name_1,
                    column?.lib_scheduel_time?.column_not_null
                  ),
                }
              : defaultReturn;
          }

          case "END TIME": {
            return column?.lib_scheduel_end_time?.column_visibility &&
              column?.lib_scheduel_end_time?.column_validation_schema_name
              ? {
                  ...allVs[
                    column?.lib_scheduel_end_time
                      ?.column_validation_schema_name as "vsCheckLength"
                  ](
                    column?.lib_scheduel_end_time?.column_display_name_1,
                    column?.lib_scheduel_end_time?.column_not_null
                  ),
                }
              : defaultReturn;
          }
        }
      },
      [column]
    );

    const handeldate = () => {
      const date = watch("dt_expected_date");
      const d = date?.getUTCFullYear;
      const date1 = new Date(Date.parse(`""${date}`));
      const todate = new Date();

      const formated_date = date1.toLocaleDateString("en-US", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
      });
      const current_date = todate.toLocaleDateString("en-US", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
      });
      console.log("date", formated_date);
      console.log("date", current_date);
      const selectdate = dateF(formated_date);
      const currenttdate = dateF(current_date);
      //const currentdate=dateF(todate)
      if (selectdate < currenttdate) {
        // seterror(error => [...error, {dt_expected_date: selectedDate, message: "select valid date"}])
        let value;
        const errors = {};
        //errors.dt_expected_date=""
        seterror({ ...error, dt_expected_date: new Date() });
        toast.warning("Selected  Valid Date");
      }
    };
    const Vdt_expected_date = watch("dt_expected_date");
    const dateF = (date: any) => {
      const setdateFromate = date.split("/");

      const year = setdateFromate[2];
      const month = setdateFromate[1];
      const day = setdateFromate[0];
      const dateff = year + "" + month + "" + day;
      return dateff;
    };

    return (
      <FormProvider {...formMethods}>
        <Grid container spacing={1} marginInlineStart={"8px"}>
          {column?.lib_procedure_department?.column_visibility && (
            <Grid md={6} xs={12} sm={2}>
              <SelectRF
                defaultValue={"0"}
                placeholder="-Select-"
                onChange={() => handleOnDepartmentChange()}
                // disabled={segmentProperties.isDisable}
                // sx={{ fontSize: "13px" }}
                // rules={{ ...vsCheckSelect("Salutation") }}
                rules={fieldValidations("PROCEDURE DEPARTMENT")}
                isRequired={column?.lib_procedure_department?.column_not_null}
                label={column?.lib_procedure_department?.column_display_name_1}
                name="Procedure_department"
              >
                {!isproceduredepLoading &&
                (OtproceduredepList != undefined || OtproceduredepList != null)
                  ? OtproceduredepList?.data?.map((data: any) => (
                      <Option
                        key={data.department_id}
                        value={data.department_id}
                      >
                        {data.department_name}
                      </Option>
                    ))
                  : null}
              </SelectRF>
            </Grid>
          )}
          {column?.lib_procedure_name?.column_visibility && (
            <Grid md={6} xs={12} sm={2}>
              {/* <AutoCompleteRF<OtProcedureType>
                name="auto_complete_procedure_name"
                label={column?.lib_procedure_name?.column_display_name_1}
                optionList={[]}
                apiFn={() => {

                  return `${ApiBaseAddress}${vGlobalAPIPath}/v1/IMS/ims_items/GetOTProcedureName?status=true&org_id=5&installation_id=1&department_id=${vddl_procedure_department}`;
                }}
                getOptionLabel={(option: OtProcedureType) =>
                  `${option.item_name}`
                }
                isOptionEqualToValue={(
                  option: OtProcedureType,
                  value: OtProcedureType
                ) => option.item_name === value.item_name}
                renderOption={(propss: any, option: OtProcedureType) => (
                  <AutocompleteOption {...propss} key={option.item_id}>
                    {option.item_name}
                  </AutocompleteOption>
                )}
                defaultValue={null}
              ></AutoCompleteRF> */}
              <AutoCompleteRF<OtProcedureType>
                name="auto_complete_procedure_name"
                label={column?.lib_procedure_name?.column_display_name_1}
                rules={fieldValidations("PROCEDURE NAME")}
                isRequired={column?.lib_procedure_name?.column_not_null}
                optionList={
                  !isProcedureLoading && procedureList
                    ? procedureList?.data
                    : []
                }
                // apiFn={() => `${ApiBaseAddress}${vGlobalAPIPath}/v1/IMS/ims_items/GetOTProcedureName?status=true&org_id=5&installation_id=1`}
                getOptionLabel={(option: OtProcedureType) =>
                  `${option.item_name}`
                }
                isOptionEqualToValue={(
                  option: OtProcedureType,
                  value: OtProcedureType
                ) => option.item_name === value.item_name}
                renderOption={(propss: any, option: OtProcedureType) => (
                  <AutocompleteOption {...propss} key={option.item_id}>
                    {option.item_name}
                  </AutocompleteOption>
                )}
                defaultValue={null}
              ></AutoCompleteRF>
            </Grid>
          )}
          {column?.lib_performing_method?.column_visibility && (
            <Grid md={6} xs={12} sm={2}>
              <SelectRF
                defaultValue={"1"}
                placeholder="-Select-"
                // disabled={segmentProperties.isDisable}
                rules={fieldValidations("PERFORMING METHOD")}
                isRequired={column?.lib_performing_method?.column_not_null}
                // rules={{ ...vsCheckSelect("Salutation") }}
                label={column?.lib_performing_method?.column_display_name_1}
                name="performing_method"
              >
                {!isOtmethodLoading &&
                (OtmethodList != undefined || OtmethodList != null)
                  ? OtmethodList?.data?.map((data: any) => (
                      <Option
                        key={data.quick_code_value_id}
                        value={data.quick_code_value_id}
                      >
                        {data.value}
                      </Option>
                    ))
                  : null}
              </SelectRF>
            </Grid>
          )}
          {column?.lib_ot_name?.column_visibility && (
            <Grid md={6} xs={12} sm={2}>
              <SelectRF
                defaultValue={"0"}
                placeholder="-Select-"
                // disabled={segmentProperties.isDisable}
                rules={fieldValidations("OT NAME")}
                isRequired={column?.lib_ot_name?.column_not_null}
                label={column?.lib_ot_name?.column_display_name_1}
                name="ot_ddl"
              >
                {!isOtnameLoading &&
                (OtnameList != undefined || OtnameList != null)
                  ? OtnameList?.data?.map((data: any) => (
                      <Option key={data.id} value={data.id}>
                        {data.name}
                      </Option>
                    ))
                  : null}
              </SelectRF>
            </Grid>
          )}
          {column?.lib_scheduel_date?.column_visibility && (
            <Grid md={1.7} xs={12} sm={2}>
              <DatePickerRF
                rules={fieldValidations("SCHEDULED OT  DATE")}
                isRequired={column?.lib_scheduel_date?.column_not_null}
                formControlSx={{ width: "100%" }}
                // sx={{ width: "100%" }}
                label={column?.lib_scheduel_date?.column_display_name_1}
                name="dt_expected_date"
                minDate={new Date()}
                // onClose={() => handeldate()}
              ></DatePickerRF>
            </Grid>
          )}
          {column?.lib_scheduel_time?.column_visibility && (
            <Grid md={1.3} xs={6} sm={6}>
              <FormLabelAT>
                {column?.lib_scheduel_time?.column_display_name_1}
              </FormLabelAT>
              <TimePickerRF
                //control={{}}
                // isRequired={column?.lib_scheduel_time?.column_not_null}
                rules={fieldValidations("START TIME")}
                name="expected_start_time"
                label=""
                //  sx={{ width: "120px" }}
              ></TimePickerRF>
            </Grid>
          )}

          {column?.lib_scheduel_date?.column_visibility && (
            <Grid md={1.7} xs={12} sm={2}>
              <DatePickerRF
                // rules={fieldValidations("")}
                isRequired={column?.lib_scheduel_date?.column_not_null}
                formControlSx={{ width: "100%" }}
                // sx={{ width: "100%" }}
                label={"End Date"}
                name="dt_expected_end"
                minDate={Vdt_expected_date}
                // onClose={() => handeldate()}
              ></DatePickerRF>
            </Grid>
          )}
          {column?.lib_scheduel_end_time?.column_visibility && (
            <Grid md={1.3} xs={6} sm={6}>
              <FormLabelAT>
                {column?.lib_scheduel_end_time?.column_display_name_1}
              </FormLabelAT>
              <TimePickerRF
                name="expected_end_time"
                label=""
                rules={fieldValidations("END TIME")}
                //minDate={Vdt_expected_date}
                // onChange={timevalidation}
                // onAccept={timevalidation}
                // closeOnSelect={(e:any) => handleTimeAccept(ex_endTime)}
                onClose={() => handleTimeAccept(ex_endTime)}
                //onSelectedSectionsChange={timevalidation}
              ></TimePickerRF>
            </Grid>
          )}

          {column?.lib_note?.column_visibility && (
            <Grid md={6} xs={12} sm={1}>
              {/* <Box display={"flex"} justifyItems={"end"}> */}

              <TextAreaRF
                label={`${column?.lib_note?.column_display_name_1}`}
                name="add_point"
                //display={"flex"} justifyItems={"end"}

                sx={{
                  width: "auto",
                  display: "flex",

                  ".MuiTextarea-endDecorator": {
                    justifyContent: "end",
                  },
                }}
                endDecorator={
                  <IconButton
                    onClick={handelonaddclick}
                    size="sm"
                    // style={{display:"flex", justifyContent:"end"}}
                    //aria-label="Add"
                    //variant="solid"
                    // color="primary"
                    sx={
                      {
                        // marginRight: "5px",
                        // display:"flex",
                        // justifySelf:"end",
                        //minHeight: "1vh",
                        //marginTop: "20px",
                        /// maxHeight: "34px",
                        //backgroundColor: "#4338ca ",
                        //color: "white",
                      }
                    }
                  >
                    <SendIcon sx={{ ...iconSize_15px }} />
                  </IconButton>
                }
              ></TextAreaRF>
              {/* </Box> */}

              <Box paddingTop={"10px"}>
                {checkList.map((item, index) => (
                  <Box
                    key={index}
                    //    direction={"row"}
                    //    borderRadius={2}
                    //    boxShadow={2}
                    //    alignItems="center"

                    //  maxWidth={"50px"}
                    display={"flex"}
                    // alignItems={"center"}
                    //maxWidth={"20px"}
                    justifyItems={"center"}
                    //width={"300px"}
                    //  flexDirection={"row"}

                    //overflow={"break-word"}
                    // sx={{wordBreak:"break-all"}}
                  >
                    <Checkbox
                      size="sm"
                      sx={{ marginRight: 1 }}
                      id={`checkbox-${index}`}
                    ></Checkbox>
                    <FormLabelAT htmlFor={`checkbox-${index}`}>
                      {" "}
                      {item.Name ?? ""}
                    </FormLabelAT>
                    {/* <label   > {item.Name ?? ""}</label> */}
                  </Box>
                ))}
              </Box>
            </Grid>
          )}
        </Grid>
      </FormProvider>
    );
  }
);
export default React.memo(Hcs_ot_booking_confirmation_form__Schedule_segment);

Hcs_ot_booking_confirmation_form__Schedule_segment.displayName =
  "Hcs_ot_booking_confirmation_form__Schedule_segment";
