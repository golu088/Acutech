"use client";
import * as React from "react";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";
import SwitchRF from "@acutech_lib/SwitchRF";
import TextAreaRF from "@acutech_lib/TextAreaRF";
import * as allVs from "@acutech_utils/validationSchema";
import { Grid, Option, Stack, Tooltip } from "@mui/joy";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import { useQuery } from "@tanstack/react-query";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { GetMedicineCompaniesEP } from "@acutech_WEP_GLOBAL/HCS/hcs_commonsWEB/hcs_medicine_companyWEB";
import {
  IAntibioticFormColumnTabDetails,
  IAntibioticList,
  IDefaultValue,
} from "./Idms_antibiotics_form_section";
import { toast } from "react-toastify";
import { InsertUpdateAntibioticMedicineListEP } from "@acutech_WEP_MASTER/DMS/dms_antibiotic_medicine_listWEB/dms_antibiotic_medicine_listWEB";
import { format } from "date-fns";
import { isParseISODate } from "@acutech_utils/appConstants";
import { v4 as uuidv4 } from "uuid";
import VaccinesIcon from "@mui/icons-material/Vaccines";
import { IMedicine } from "@acutech_WEP_GLOBAL/HCS/hcs_commonsWEB/Ihcs_commonsWEB";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";

const defaultValue: IDefaultValue = {
  reference_id: uuidv4(),
  anti_medi_list_id: 0,
  txt_anti_medicine_list_code: "",
  txt_anti_medicine_list_name: "",
  ddl_company: "",
  dt_launchdate: null,
  txt_sequenceno: "",
  ddl_classification: "",
  swt_status: true,
  txt_description: "",
};
export interface IData {
  reference_id?: string;
  anti_medicine_list_id?: number | null;
  anti_medicine_list_code?: number | string | undefined;
  anti_medicine_list_name?: string | undefined;
  company_id?: number | string | undefined;
  launch_date?: Date | null | undefined;
  sequence_no?: number | string | undefined;
  classification?: number | string | undefined;
  status?: boolean;
  Description?: number | string | undefined;
}
type AddtionalFieldType =
  | "CODE"
  | "NAME"
  | "COMPANY"
  | "LAUNCHDATE"
  | "SEQUENCENO"
  | "CLASSIFICATION"
  | "STATUS"
  | "DESCRIPTION";
interface IProps {
  anti_medicine_list_id?: number | null;
  tab_antibiotic_form?: IAntibioticFormColumnTabDetails | undefined;
  // navigatorRefetch: () => Promise<void>
  AntibioticsData?: IData[];
}
const DMS_antibiotics_form_segment = ({
  ref,
  ...props
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  const tab_antibiotic_form = props?.tab_antibiotic_form;
  const columns = props?.tab_antibiotic_form?.columns;
  const panti_medicine_list_id = props.anti_medicine_list_id;
  const AntibioticsData = props?.AntibioticsData;
  console.log("AntibioticsData", AntibioticsData);

  const formMethods = useForm<IDefaultValue>({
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

  const enteredAntibioticMedicineListId = watch("anti_medi_list_id");

  const {
    isLoading: isAntibioticLoading,
    error: AntibioticError,
    data: AntibioticList,
    isFetching: isAntibioticFetching,
  } = useQuery({
    queryKey: ["Antibiotic"],
    queryFn: async () => {
      return await GetQuickCodesEP("ANTIBIOTIC_CLASSIFICATION", true, 5, 1);
    },
  });

  React.useEffect(() => {
    setValue("anti_medi_list_id", panti_medicine_list_id);
  }, [panti_medicine_list_id]);

  React.useEffect(() => {
    if (AntibioticsData && AntibioticsData[0]) {
      let launch_date = null;
      if (AntibioticsData[0]?.launch_date) {
        launch_date = isParseISODate(AntibioticsData[0]?.launch_date);
      }
      reset({
        txt_anti_medicine_list_code:
          AntibioticsData[0]?.anti_medicine_list_code ?? "",
        txt_anti_medicine_list_name:
          AntibioticsData[0]?.anti_medicine_list_name ?? "",
        ddl_company: AntibioticsData[0]?.company_id,
        txt_sequenceno: AntibioticsData[0]?.sequence_no ?? "",
        ddl_classification: AntibioticsData[0]?.classification,
        swt_status: AntibioticsData[0]?.status,
        txt_description: AntibioticsData[0]?.Description ?? "",
        dt_launchdate: launch_date as Date,
        anti_medi_list_id: AntibioticsData[0]?.anti_medicine_list_id,
      });
    }
  }, [AntibioticsData]);

  // const saveUpdateAntibiotic = async (fData: IDefaultValue) => {
  //     try {

  //         let jsonObj = {
  //             "json_anti_medicine": `[{ "anti_medicine_list_id": ${enteredAntibioticMedicineListId},
  //             "txt_anti_medicine_list_code": '${fData.txt_anti_medicine_list_code}',
  //              "txt_anti_medicine_list_name": '${fData.txt_anti_medicine_list_name}',
  //               "txt_Description": '${fData.txt_description}',
  //               "swt_status": ${fData.swt_status},
  //               "txt_company":'',
  //               "ddl_company_id":'${fData.ddl_company}',
  //               "txt_sequence_no":'${fData.txt_sequenceno}',
  //             "dt_launchdate":'${format(fData.dt_launchdate as Date, 'yyyy-MM-dd')}',
  //               "txt_classification":'${fData.ddl_classification}',
  //               "reference_id":'${uuidv4()}',}]`,
  //             "status": true,
  //             "user_id": 0,
  //             "session_id": "",
  //             "language_id": 0,
  //             "location_id": 0,
  //             "installation_id": 0,
  //             "org_id": 0,
  //             "json_filter": ""
  //         }
  //         const result = await InsertUpdateAntibioticMedicineListEP(jsonObj);
  //         const action = result.action;
  //         if (action === "success") {
  //             props?.navigatorRefetch();
  //             if (fData) {
  //                 if (result?.data && result?.data[0]) {
  //                     const antimedicineId = result?.data[0].anti_medicine_list_id;
  //                     setValue("anti_medi_list_id", antimedicineId);
  //                 }
  //             }
  //         }
  //         toast[action as "success"](result.title);
  //     } catch (ex) {
  //         toast.error("Something went wrong.Please try Again.");
  //     }
  //     return fromIsValid;
  // }

  // React.useImperativeHandle(ref, () => ({
  //     submitData: async () => {
  //         let params: IDefaultValue = {};
  //         await handleSubmit(
  //             async (param: IDefaultValue) => {
  //                 await saveUpdateAntibiotic(param);
  //             },
  //             (param: FieldErrors<IDefaultValue>) => {
  //                 const fieldError = Object.keys(param)[0] as unknown as IDefaultValue;
  //                 const eProperty = fieldError as unknown as keyof FieldErrors<IDefaultValue>;
  //                 toast.error(param[eProperty]?.message);

  //             }
  //         )();
  //         return params;
  //     },
  //     clearAll: async () => {
  //         setFocus("txt_anti_medicine_list_code")
  //         reset({ ...defaultValue });
  //     }

  // }), [saveUpdateAntibiotic, enteredAntibioticMedicineListId]
  // );

  React.useImperativeHandle(ref, () => ({
    getData: async () => {
      let isValidated = true;
      let params: IDefaultValue = defaultValue;
      await handleSubmit(
        (param: IDefaultValue) => {
          params = param;
        },
        (param: FieldErrors<IDefaultValue>) => {
          isValidated = false;
          const fieldError = (Object.keys(
            param
          )[0] as unknown) as IDefaultValue;
          const eProperty = (fieldError as unknown) as keyof FieldErrors<
            IDefaultValue
          >;
          toast.error(param[eProperty]?.message);
        }
      )();
      return { isValidated, params };
    },
    clearAll: async () => {
      setFocus("txt_anti_medicine_list_code");
      reset({ ...defaultValue });
    },
  }));
  const {
    isLoading: isCompanyLoading,
    error: CompanyError,
    data: CompanyList,
    isFetching: isCompanyFetching,
  } = useQuery({
    queryKey: ["Company"],
    queryFn: async () => {
      return await GetMedicineCompaniesEP(true, 5);
    },
  });
  console.log("CompanyList", CompanyList);

  const fieldValidations = React.useCallback(
    (flag: AddtionalFieldType) => {
      const defaultReturn = undefined;
      switch (flag) {
        case "CODE": {
          return columns?.txt_anti_medicine_list_code?.column_visibility &&
            columns?.txt_anti_medicine_list_code?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_anti_medicine_list_code
                    .column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_anti_medicine_list_code?.column_display_name_1,
                  columns?.txt_anti_medicine_list_code?.column_not_null
                ),
              }
            : defaultReturn;
        }

        case "NAME": {
          return columns?.txt_anti_medicine_list_name?.column_visibility &&
            columns?.txt_anti_medicine_list_name?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_anti_medicine_list_name
                    .column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_anti_medicine_list_name?.column_display_name_1,
                  columns?.txt_anti_medicine_list_name?.column_not_null
                ),
              }
            : defaultReturn;
        }

        case "COMPANY": {
          return columns?.ddl_company?.column_visibility &&
            columns?.ddl_company?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_company
                    .column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_company?.column_display_name_1,
                  columns?.ddl_company?.column_not_null
                ),
              }
            : defaultReturn;
        }

        case "STATUS": {
          return columns?.swt_status?.column_visibility &&
            columns?.swt_status?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.swt_status
                    .column_validation_schema_name as "vsCheckLength"
                ],
              }
            : defaultReturn;
        }

        case "CLASSIFICATION": {
          return columns?.ddl_classification?.column_visibility &&
            columns?.ddl_classification?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_classification
                    .column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_classification?.column_display_name_1,
                  columns?.ddl_classification?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "LAUNCHDATE": {
          return columns?.dt_launchdate?.column_visibility &&
            columns?.dt_launchdate?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.dt_launchdate
                    .column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.dt_launchdate?.column_display_name_1,
                  columns?.dt_launchdate?.column_not_null
                ),
              }
            : defaultReturn;
        }

        case "SEQUENCENO": {
          return columns?.txt_sequenceno?.column_visibility &&
            columns?.txt_sequenceno?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_sequenceno
                    .column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_sequenceno?.column_display_name_1,
                  columns?.txt_sequenceno?.column_not_null
                ),
              }
            : defaultReturn;
        }

        case "DESCRIPTION": {
          return columns?.txt_description?.column_visibility &&
            columns?.txt_description?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_description
                    .column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_description?.column_display_name_1,
                  columns?.txt_description?.column_not_null
                ),
              }
            : defaultReturn;
        }
        default: {
          defaultReturn;
        }
      }
    },
    [columns]
  );

  //  throw new Error('Oh no! Something went wrong.', {
  //       cause: "www",

  //   })
  //throw new CustomPageLoadError("SAN", "Oh no! Something went wrong.")
  return (
    <LayoutSet1
      widgetIcon={<VaccinesIcon sx={{ color: "#007475" }}></VaccinesIcon>}
      title={tab_antibiotic_form?.tab_display_name_1}
      subtitle={tab_antibiotic_form?.tab_display_name_2}
    >
      <FormProvider {...formMethods}>
        <Grid container sx={containerSpacing2CSS}>
          {columns?.txt_anti_medicine_list_code?.column_visibility && (
            <Tooltip
              arrow
              title={columns?.txt_anti_medicine_list_code.column_tool_tip ?? ""}
            >
              <Grid
                sm={12}
                md={4}
                xs={12}
                sx={{
                  order:
                    columns?.txt_anti_medicine_list_code?.column_sequence_no,
                }}
              >
                <InputRF
                  label={
                    columns?.txt_anti_medicine_list_code?.column_display_name_1
                  }
                  placeholder={
                    columns?.txt_anti_medicine_list_code?.column_place_holder ??
                    ""
                  }
                  name="txt_anti_medicine_list_code"
                  type="text"
                  rules={fieldValidations("CODE")}
                  variant="outlined"
                  autoComplete="off"
                  isRequired={
                    columns?.txt_anti_medicine_list_code?.column_not_null
                  }
                />
              </Grid>
            </Tooltip>
          )}

          {columns?.txt_anti_medicine_list_name?.column_visibility && (
            <Tooltip
              arrow
              title={columns?.txt_anti_medicine_list_name.column_tool_tip ?? ""}
            >
              <Grid
                sm={12}
                md={4}
                xs={12}
                sx={{
                  order:
                    columns?.txt_anti_medicine_list_name?.column_sequence_no,
                }}
              >
                <InputRF
                  placeholder={
                    columns?.txt_anti_medicine_list_name?.column_place_holder ??
                    ""
                  }
                  name="txt_anti_medicine_list_name"
                  label={
                    columns?.txt_anti_medicine_list_name?.column_display_name_1
                  }
                  type="text"
                  rules={fieldValidations("NAME")}
                  variant="outlined"
                  autoComplete="off"
                  isRequired={
                    columns?.txt_anti_medicine_list_name?.column_not_null
                  }
                />
              </Grid>
            </Tooltip>
          )}

          {columns?.ddl_company?.column_visibility && (
            <Tooltip arrow title={columns?.ddl_company.column_tool_tip ?? ""}>
              <Grid
                sm={12}
                md={4}
                xs={12}
                sx={{ order: columns?.ddl_company?.column_sequence_no }}
              >
                <SelectRF
                  name="ddl_company"
                  label={columns?.ddl_company?.column_display_name_1}
                  placeholder={columns?.ddl_company?.column_place_holder ?? ""}
                  rules={fieldValidations("COMPANY")}
                >
                  {!isCompanyLoading &&
                  (CompanyList != undefined || CompanyList != null)
                    ? CompanyList?.data?.map((data: IMedicine) => (
                        <Option key={data.company_id} value={data.company_id}>
                          {data.company_name}
                        </Option>
                      ))
                    : null}
                </SelectRF>
              </Grid>
            </Tooltip>
          )}

          {columns?.dt_launchdate?.column_visibility && (
            <Tooltip arrow title={columns?.dt_launchdate.column_tool_tip ?? ""}>
              <Grid
                sm={12}
                md={3}
                xs={12}
                sx={{ order: columns?.dt_launchdate?.column_sequence_no }}
              >
                <DatePickerRF
                  name="dt_launchdate"
                  label={columns?.dt_launchdate?.column_display_name_1}
                  rules={fieldValidations("LAUNCHDATE")}
                  variant="outlined"
                ></DatePickerRF>
              </Grid>
            </Tooltip>
          )}

          {columns?.txt_sequenceno?.column_visibility && (
            <Tooltip
              arrow
              title={columns?.txt_sequenceno.column_tool_tip ?? ""}
            >
              <Grid
                sm={12}
                md={3}
                xs={12}
                sx={{ order: columns?.txt_sequenceno?.column_sequence_no }}
              >
                <InputRF
                  placeholder={
                    columns?.txt_sequenceno?.column_place_holder ?? ""
                  }
                  name="txt_sequenceno"
                  label={columns?.txt_sequenceno?.column_display_name_1}
                  rules={fieldValidations("SEQUENCENO")}
                  type="number"
                  variant="outlined"
                  isRequired={columns?.txt_sequenceno?.column_not_null}
                />
              </Grid>
            </Tooltip>
          )}

          {columns?.ddl_classification?.column_visibility && (
            <Tooltip
              arrow
              title={columns?.ddl_classification.column_tool_tip ?? ""}
            >
              <Grid
                sm={12}
                md={2}
                xs={12}
                sx={{ order: columns?.ddl_classification?.column_sequence_no }}
              >
                <SelectRF
                  name="ddl_classification"
                  label={columns?.ddl_classification?.column_display_name_1}
                  placeholder={
                    columns?.ddl_classification?.column_place_holder ?? ""
                  }
                  rules={fieldValidations("CLASSIFICATION")}
                  isRequired={columns?.ddl_classification?.column_not_null}
                >
                  {!isAntibioticLoading &&
                  (AntibioticList != undefined || AntibioticList != null)
                    ? AntibioticList?.data?.map((data: IAntibioticList) => (
                        <Option
                          key={data.quick_code_value_id}
                          value={data.value}
                        >
                          {data.value}
                        </Option>
                      ))
                    : null}
                </SelectRF>
              </Grid>
            </Tooltip>
          )}

          {columns?.swt_status?.column_visibility && (
            <Grid
              sm={12}
              md={2}
              xs={12}
              sx={{ order: columns?.swt_status?.column_sequence_no }}
            >
              <Stack direction={"column"} display={"flex"}>
                <FormLabelAT>
                  {columns?.swt_status?.column_display_name_1}
                </FormLabelAT>
                <SwitchRF
                  sx={{ display: "flex", alignSelf: "start" }}
                  size="sm"
                  name="swt_status"
                  endDecorator={columns?.swt_status?.column_display_name_2}
                  startDecorator={columns?.swt_status?.column_display_name_3}
                ></SwitchRF>
              </Stack>
            </Grid>
          )}

          {columns?.txt_description?.column_visibility && (
            <Tooltip
              arrow
              title={columns?.txt_description.column_tool_tip ?? ""}
            >
              <Grid
                sm={12}
                md={12}
                xs={12}
                sx={{ order: columns?.txt_description?.column_sequence_no }}
              >
                <TextAreaRF
                  placeholder={
                    columns?.txt_description?.column_place_holder ?? ""
                  }
                  name="txt_description"
                  label={columns?.txt_description?.column_display_name_1}
                  rules={fieldValidations("DESCRIPTION")}
                  isRequired={columns?.txt_description?.column_not_null}
                ></TextAreaRF>
              </Grid>
            </Tooltip>
          )}
        </Grid>
      </FormProvider>
    </LayoutSet1>
  );
};
export default React.memo(DMS_antibiotics_form_segment);
DMS_antibiotics_form_segment.displayName = "DMS_antibiotics_form_segment";
