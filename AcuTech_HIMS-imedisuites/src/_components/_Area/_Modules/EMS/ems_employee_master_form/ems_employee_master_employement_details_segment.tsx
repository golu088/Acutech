import { Grid, Option, Stack } from "@mui/joy";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import SelectRF from "@acutech_lib/SelectRF";
import * as React from "react";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import { useQuery } from "@tanstack/react-query";
import { GetDepartmentsEP } from "@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/sym_departmentsWEB";
import { IRegistrationFormTabDetails } from "./Iems_employee_master_form_rule";
import { GetCommonValuesEP } from "@acutech_WEP_GLOBAL/EMS/ems_commonsWEB/ems_commonsWEB";
import { GetEmploymentTypesEP } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/ems_employeesWEB";
import * as allVs from "@acutech_utils/validationSchema";
import { toast } from "react-toastify";
import { useEMPSection } from "./ems_employee_master_form_section_store";
import ClickAwayListener from "react-click-away-listener";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import UpdateButtonContainer, {
  buttonCodes,
} from "@acutech_CONTAINTER/UpdateButtonContainer";

type AdditionalFieldType =
  | "JOINING_DATE"
  | "EmployMent_Type"
  | "Department"
  | "Designation";
interface IDefaultValue {
  ddl_designation_id: number;
  ddl_department_id: number;
  ddl_employee_type_id: number;
  dt_date_of_joining: Date | null;
}
interface IProps {
  tab_employment_details: IRegistrationFormTabDetails | undefined;
  // pindex:number;
  ddl_designation_id: number;
  ddl_department_id: number;
  ddl_employee_type_id: number;
  dt_date_of_joining: string;
  employeeId: number;
  handleOnUpadte: () => Promise<string | undefined>;
  admissionloading?: boolean;
}
const Ems_employee_master_employement_details_segment = ({
  ref,
  handleOnUpadte,
  ...props
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
    const columns = props?.tab_employment_details?.columns;

    const [shouldFocusErrors, setshouldFocusErrors] = React.useState(true);

    const defaultValue: IDefaultValue = {
      ddl_designation_id: 0,
      ddl_department_id: 0,
      ddl_employee_type_id: 0,
      dt_date_of_joining: null,
    };

    const formMethods = useForm({
      defaultValues: defaultValue,
      shouldFocusError: shouldFocusErrors,
    });
    const {
      getValues,
      reset,
      handleSubmit,
      setFocus,

      watch,
      setValue,
      control,
      formState: { isValid: fromIsValid },
    } = formMethods;
    const {
      isLoading: isdepartmentLoading,
      error: departmentError,
      data: departmentList,
      isFetching: isdepartmentFetching,
    } = useQuery({
      queryKey: ["department"],

      queryFn: async () => {
        return await GetDepartmentsEP(0, 1, true, 5, 1);
      },
    });

    const {
      isLoading: isdesignationsLoading,
      error: designationsError,
      data: designationsList,
      isFetching: isdesignationsFetching,
    } = useQuery({
      queryKey: ["DESIGNATIONS"],

      queryFn: async () => {
        return await GetCommonValuesEP("DESIGNATIONS", true, "");
      },
    });

    const {
      isLoading: isemploymentLoading,
      error: employmentError,
      data: employmentList,
      isFetching: employmentFetching,
    } = useQuery({
      queryKey: ["Employment"],

      queryFn: async () => {
        return await GetEmploymentTypesEP(true);
      },
    });
    // const {
    //     isLoading: isEmpLoading,
    //     error: designationsError,
    //     data: designationsList,
    //     isFetching: isdesignationsFetching,
    // } = useQuery({
    //     queryKey: ["DESIGNATIONS"],

    //     queryFn: async () => {
    //         return await GetCommonValueEP("DESIGNATIONS", true);
    //     },
    // });

    React.useEffect(() => {
      reset({
        ddl_designation_id: props?.ddl_designation_id,
        ddl_department_id: props?.ddl_department_id,
        ddl_employee_type_id: props?.ddl_employee_type_id,
        dt_date_of_joining: props?.dt_date_of_joining
          ? new Date(Date.parse(props?.dt_date_of_joining))
          : null,
      });
      handleOnBlur();
    }, [
      props?.ddl_department_id,
      props?.ddl_designation_id,
      props?.ddl_employee_type_id,
      props.dt_date_of_joining,
    ]);
    const employeeSectionStore = useEMPSection();

    const handleOnBlur = React.useCallback(() => {
      //     const prev=employeeSectionStore.getPersonalInfo();
      //     const Vvalue=getValues();
      //    employeeSectionStore.setPersonalInfo(0,Vvalue)
      //    console.log("storeData",employeeSectionStore.getPersonalInfo())
    }, []);

    const onClickAway = async () => {
      React.startTransition(() => {
        console.time("setLocationList");
        const vValues = getValues();
        employeeSectionStore.setPersonalInfo(0, vValues);
        console.log("onClickAway_address");
        console.timeEnd("setLocationList");
      });
    };

    ///

    const [updateProperties, setupdateProperties] = React.useState({
      isDisable: false,
      isCancel: false,
      isEditing: false,
      isloading:false
    });
    const [shouldFocusError, setShouldFocusError] = React.useState<boolean>();
    const UpdateButtonRef = React.useRef(null);

    React.useEffect(() => {
      if (Number(props?.employeeId) > 0) {
        setupdateProperties((prev) => ({
          ...prev,
          isDisable: true,
          isEditing: false,
        }));
      }
      setFocus("dt_date_of_joining");
    }, [Number(props?.employeeId)]);
    const segmentDisable = (
      disabled?: boolean,
      isCancel?: boolean,
      isEditing?: boolean
    ) => {
      setupdateProperties((prev) => ({
        ...prev,
        isDisable: disabled ?? false,
        isCancel: isCancel ?? false,
        isEditing: isEditing ?? false,
      }));
    };
    const [validProperties, setValidProperties] = React.useState({
      isAction: "",
      isValid: true,
    });

    const handleOnSubheaderButtonClick = (flag: buttonCodes, value: string) => {
      if (flag === "UPDATE") {
        handleOnUpdateClick();
      }
      if (flag === "CANCEL") {
        reset({
          ddl_designation_id: props?.ddl_designation_id,
          ddl_department_id: props?.ddl_department_id,
          ddl_employee_type_id: props?.ddl_employee_type_id,
          dt_date_of_joining: props?.dt_date_of_joining
            ? new Date(Date.parse(props?.dt_date_of_joining))
            : null,
        });
      }
    };

   const handleOnUpdateClick = async () => {
    let valid = true;
     setupdateProperties((prev) => ({
        ...prev,
        
        isloading: true,
      }));
    await handleSubmit(
      (param1: IDefaultValue) => {
        valid = true;
      },
      (param: FieldErrors<IDefaultValue>) => {
        setShouldFocusError(true);
        valid = false;
        const fieldError = (Object.keys(param)[0] as unknown) as IDefaultValue;
        const eProperty = (fieldError as unknown) as keyof FieldErrors<
          IDefaultValue
        >;
        toast.error(param[eProperty]?.message);
      },
    )();
    if (valid) {
      let action = await handleOnUpadte();
      setupdateProperties((prev) => ({
        ...prev,
        isDisable: true,
        isEditing: false,
      }));
      setValidProperties((x) => ({
        ...x,
        isValid: true,
        isAction: action === "success" ? "success" : "",
        // isAction: (action)?.toString() ?? ""
      }));
    } else {
      setValidProperties((x) => ({
        ...x,
        isValid: false,
        isAction: "",
      }));
    }
     setupdateProperties((prev) => ({
        ...prev,
        
        isloading: false,
      }));
  };

    React.useImperativeHandle(ref, () => ({
      getData: async (value: boolean) => {
        // const vvdata=value
        let isValidated = true;

        let params: IDefaultValue = defaultValue;

        await handleSubmit(
          (param: IDefaultValue) => {
            params = param;
          },
          (param: FieldErrors<IDefaultValue>) => {
            setshouldFocusErrors(value);
            if (value) {
              isValidated = false;
              const fieldError = (Object.keys(
                param
              )[0] as unknown) as IDefaultValue;
              const eProperty = (fieldError as unknown) as keyof FieldErrors<
                IDefaultValue
              >;

              toast.error(param[eProperty]?.message);
            }
          }
        )();
        return { isValidated, params };
      },
      clearAll: async () => {
        reset({ ...defaultValue });
           setupdateProperties((prev) => ({
        ...prev,
        isDisable: false,
        isEditing: false,
      }));
    
      },
      
    }));
    const fieldValidations = React.useCallback(
      (Flag: AdditionalFieldType) => {
        const defaultReturn = undefined;
        switch (Flag) {
          case "JOINING_DATE": {
            return columns?.dt_joining_date?.column_visibility &&
              columns?.dt_joining_date?.column_validation_schema_name
              ? {
                  ...allVs[
                    columns?.dt_joining_date
                      ?.column_validation_schema_name as "vsCheckDate"
                  ](
                    columns?.dt_joining_date?.column_display_name_1,
                    columns?.dt_joining_date?.column_not_null
                  ),
                }
              : defaultReturn;
          }
          case "EmployMent_Type": {
            return columns?.ddl_employment_type?.column_visibility &&
              columns?.ddl_employment_type?.column_validation_schema_name
              ? {
                  ...allVs[
                    columns?.ddl_employment_type
                      ?.column_validation_schema_name as "vsCheckLength"
                  ](
                    columns?.ddl_employment_type?.column_display_name_1,
                    columns?.ddl_employment_type?.column_not_null
                  ),
                }
              : defaultReturn;
          }
          case "Department": {
            return columns?.ddl_department?.column_visibility &&
              columns?.ddl_department?.column_validation_schema_name
              ? {
                  ...allVs[
                    columns?.ddl_department
                      ?.column_validation_schema_name as "vsCheckLength"
                  ](
                    columns?.ddl_department?.column_display_name_1,
                    columns?.ddl_department?.column_not_null
                  ),
                }
              : defaultReturn;
          }
          case "Designation": {
            return columns?.ddl_designation_name?.column_visibility &&
              columns?.ddl_designation_name?.column_validation_schema_name
              ? {
                  ...allVs[
                    columns?.ddl_designation_name
                      ?.column_validation_schema_name as "vsCheckLength"
                  ](
                    columns?.ddl_designation_name?.column_display_name_1,
                    columns?.ddl_designation_name?.column_not_null
                  ),
                }
              : defaultReturn;
          }
        }
      },
      [columns]
    );
    return (
      <FormProvider {...formMethods}>
        <ClickAwayListener onClickAway={onClickAway}>
          <LayoutSet1
            title={props?.tab_employment_details?.tab_display_name_1}
            toolbar={
              <Stack about={"accordionToolbarContainer"}>
                {props?.employeeId > 0 && (
                  <UpdateButtonContainer
                    handleOnSubheaderButtonClick={handleOnSubheaderButtonClick}
                    id={Number(props?.employeeId)}
                    P_ButtonSet={{
                      isUpdateVisible: true,
                      isEditVisible: true,
                      isCancelVisible: true,

                      isUpdateLoading: updateProperties?.isloading,
                      // isEditLoading: false,
                      // isCancelLoading: false,
                    }}
                    is_Disable={segmentDisable}
                    is_Valid={{
                      valid: validProperties?.isValid,
                      action: validProperties?.isAction,
                    }}
                    ref={UpdateButtonRef}
                  ></UpdateButtonContainer>
                )}
              </Stack>
            }
          >
            <Grid container sx={containerSpacing2CSS}>
              {columns?.dt_joining_date?.column_visibility && (
                <Grid
                  xs={12}
                  sm={2.5}
                  md={2}
                  sx={{ order: columns?.dt_joining_date?.column_sequence_no }}
                >
                  <DatePickerRF
                    label={columns?.dt_joining_date?.column_display_name_1}
                    disabled={updateProperties?.isDisable}
                    name="dt_date_of_joining"
                    formControlSx={{ width: "100%" }}
                    rules={fieldValidations("JOINING_DATE")}
                    isRequired={columns?.dt_joining_date?.column_not_null}
                  ></DatePickerRF>
                </Grid>
              )}
              {/* <Grid xs={6} sm={2} md={2.5}>
                        <SelectRF placeholder='-Select-' label={"Employment Status"} name="ddl_Status"></SelectRF>
                    </Grid> */}
              {columns?.ddl_employment_type?.column_visibility && (
                <Grid
                  xs={12}
                  sm={3}
                  md={3}
                  sx={{
                    order: columns?.ddl_employment_type?.column_sequence_no,
                  }}
                >
                  <SelectRF
                    placeholder="-Select-"
                    label={columns?.ddl_employment_type?.column_display_name_1}
                    name="ddl_employee_type_id"
                    rules={fieldValidations("EmployMent_Type")}
                    isRequired={columns?.ddl_employment_type?.column_not_null}
                    disabled={updateProperties?.isDisable}
                  >
                    {!isemploymentLoading &&
                    (employmentList != undefined || employmentList != null)
                      ? employmentList?.data?.map((data: any) => (
                          <Option
                            key={data.employee_type_id}
                            value={data.employee_type_id}
                          >
                            {data.emp_type_desc}
                          </Option>
                        ))
                      : null}
                  </SelectRF>
                </Grid>
              )}
              {columns?.ddl_department?.column_visibility && (
                <Grid
                  xs={12}
                  sm={3}
                  md={3.5}
                  sx={{ order: columns?.ddl_department?.column_sequence_no }}
                >
                  <SelectRF
                    placeholder="-Select-"
                    label={columns?.ddl_department?.column_display_name_1}
                    name="ddl_department_id"
                    rules={fieldValidations("Department")}
                    isRequired={columns?.ddl_department?.column_not_null}
                    disabled={updateProperties?.isDisable}
                  >
                    {!isdepartmentLoading &&
                    (departmentList != undefined || departmentList != null)
                      ? departmentList?.data?.map((data: any) => (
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

              {columns?.ddl_designation_name?.column_visibility && (
                <Grid
                  xs={12}
                  sm={3.5}
                  md={3.5}
                  sx={{
                    order: columns?.ddl_designation_name?.column_sequence_no,
                  }}
                >
                  <SelectRF
                    placeholder="-Select-"
                    label={columns?.ddl_designation_name?.column_display_name_1}
                    name="ddl_designation_id"
                    rules={fieldValidations("Designation")}
                    isRequired={columns?.ddl_designation_name?.column_not_null}
                    disabled={updateProperties?.isDisable}
                  >
                    {!isdesignationsLoading &&
                    (designationsList != undefined || designationsList != null)
                      ? designationsList?.data?.map((data: any) => (
                          <Option
                            key={data.Designation_id}
                            value={data.Designation_id}
                          >
                            {data.Designation_name}
                          </Option>
                        ))
                      : null}
                  </SelectRF>
                </Grid>
              )}
            </Grid>
          </LayoutSet1>
        </ClickAwayListener>
      </FormProvider>
    );
  }

export default React.memo(Ems_employee_master_employement_details_segment);
Ems_employee_master_employement_details_segment.displayName =
  "Ems_employee_master_employement_details_segment";
