import * as React from "react";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import {
  Avatar,
  Box,
  Grid,
  Input,
  Option,
  Select,
  Stack,
  Typography,
} from "@mui/joy";
import InputRF from "@acutech_lib/InputRF";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import SelectRF from "@acutech_lib/SelectRF";
import DOBDatePickerRF from "@acutech_lib/DOBDatePickerRF";
import {
  vsCheckEmail,
  vsCheckFirstName,
  vsCheckMobile,
  vsCheckSelect,
} from "@acutech_utils/validationSchema";
import AvatarUploader, { IAvatarBox } from "@acutech_lib/AvatarUploader";
import {
  compressImage,
  fileToBase64,
  getImageFormat,
} from "@acutech_utils/appConstants";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import { GetSalutationsEP } from "@acutech_WEP_GLOBAL/SYM/sym_salutatationsWEB/sym_salutatationsWEB";
import { useQuery } from "@tanstack/react-query";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import PhoneInputRF, { IPhoneInput } from "@acutech_lib/PhoneInputRF";
import { GetDepartmentsEP } from "@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/sym_departmentsWEB";
import {
  IEmployee,
  IProviderType,
  IRegistrationFormTabDetails,
} from "./Iems_employee_master_form_rule";
import { v4 as uuidv4 } from "uuid";
import * as allVs from "@acutech_utils/validationSchema";
import { toast } from "react-toastify";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";

import { useEMPSection } from "./ems_employee_master_form_section_store";
import {
  containerSpacing1CSS,
  containerSpacing2CSS,
} from "@acutech_appearance/customStyle";
import { GetProviderTypesEP } from "@acutech_WEP_GLOBAL/EMS/ems_provider_typesWEB/ems_provider_typesWEB";
import ClickAwayListener from "react-click-away-listener";
import UpdateButtonContainer, {
  buttonCodes,
} from "@acutech_CONTAINTER/UpdateButtonContainer";

type AdditionalFieldType =
  | "PROVIDER_TYPES"
  | "SALUTATION"
  | "FIRST_NAME"
  | "MIDDLE_NAME"
  | "LAST_NAME"
  | "GENDER"
  | "MOBILE_NUMBER"
  | "EMAIL";
interface IDefaultValue {
  img_profile_image: string | null;
  txt_emp_code: string;
  ddl_employment_Status_id: number;
  ddl_salutation_id: number;

  txt_first_name: string;
  txt_middle_name: string;
  txt_last_name: string;
  ddl_gender: number;
  dt_date_of_birth: Date | null;
  txt_cell_number: IPhoneInput;
  txt_email: string;
  txt_relation_code: string;
  ddl_provider_type_id: number;
  reference_id: string;
  employee_id: number;
  employee_dependent_id: number;
  ddl_relation_code: string;
  isNew: boolean;
}
interface IProps {
  tab_employee_details: IRegistrationFormTabDetails | undefined;
  vEmployeeData: IDefaultValue;
  VEmployment: string;
  handleOnChangeProvider?: (providerType: IProviderType) => void;
  handleOnchangeGender?: (vGender: string) => void;

  handleOnUpadte: () => Promise<string | undefined>;
  admissionloading?: boolean;
}

const Ems_employee_master_personal_details_segment = ({
  ref,
  handleOnUpadte,
  ...props
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  const employeeSectionStore = useEMPSection();
  const columns = props?.tab_employee_details?.columns;
  const defaultValue: IDefaultValue = {
    img_profile_image: null,
    txt_emp_code: "",
    ddl_employment_Status_id: 0,
    ddl_salutation_id: 0,
    txt_first_name: "",
    txt_middle_name: "",
    txt_last_name: "",
    isNew: false,
    ddl_gender: 0,
    dt_date_of_birth: null,
    txt_cell_number: {
      dialingCode: "+91",
      value: "",
      type: "PHONE",
    },

    txt_email: "",
    ddl_provider_type_id: 0,
    txt_relation_code: "self",
    ddl_relation_code: "self",
    reference_id: "",
    employee_id: 0,
    employee_dependent_id: 0,
  };

  const formMethods = useForm({
    defaultValues: defaultValue,
  });
  const {
    getValues,
    reset,
    handleSubmit,
    watch,
    setValue,
    setFocus,
    control,
    formState: { isValid: fromIsValid },
  } = formMethods;
  const {
    isLoading: isProviderTypeLoading,
    error: providerTypeError,
    data: ProviderTypeList,
    isFetching: iSProviderTypeFetching,
  } = useQuery({
    queryKey: ["ProviderType"],
    refetchOnWindowFocus: false,
    queryFn: async () => await GetProviderTypesEP(true),
  });
  const { isLoading: isSalutationLoading, data: SalutationList } = useQuery({
    queryKey: ["salutation"],
    refetchOnWindowFocus: false,
    queryFn: async () => await GetSalutationsEP("general", true, 5, 1),
  });
  const {
    isLoading: isGenderLoading,
    error: genderError,
    data: genderList,
    isFetching: isGenderFetching,
  } = useQuery({
    queryKey: ["ddl_gender"],
    refetchOnWindowFocus: false,

    queryFn: async () => await GetQuickCodesEP("GENDER", true, 5, 1),
  });

  // const { isLoading: isEmployee_statusLoading, error: Employee_statusError, data: Employee_statusList,
  //     isFetching: isEmployee_statusFetching } = useQuery({
  //         queryKey: ['EMPLOYEE_STATUS'],
  //         refetchOnWindowFocus: false,
  //         queryFn: async () =>
  //             await GetQuickCodesEP('EMS_EMPLOYEE_STATUS', true, 5, 1)

  //     });

  /////////////
  const [updateProperties, setupdateProperties] = React.useState({
    isDisable: false,
    isCancel: false,
    isEditing: false,
    isloading:false
  });
  React.useEffect(() => {
    if (Number(props?.vEmployeeData?.employee_id) > 0) {
      setupdateProperties((prev) => ({
        ...prev,
        isDisable: true,
        isEditing: false,
      }));
    }
    //setFocus("");
  }, [Number(props?.vEmployeeData?.employee_id)]);
  const [shouldFocusError, setShouldFocusError] = React.useState<boolean>();
  const UpdateButtonRef = React.useRef(null);
  const fieldValidations = React.useCallback(
    (Flag: AdditionalFieldType) => {
      const defaultReturn = undefined;
      switch (Flag) {
        case "PROVIDER_TYPES": {
          return columns?.ddl_employee_type_id?.column_visibility &&
            columns?.ddl_Saluation?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_employee_type_id
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_employee_type_id?.column_display_name_1,
                  columns?.ddl_employee_type_id?.column_not_null
                ),
              }
            : defaultReturn;
        }

        case "SALUTATION": {
          return columns?.ddl_Saluation?.column_visibility &&
            columns?.ddl_Saluation?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_Saluation
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_Saluation?.column_display_name_1,
                  columns?.ddl_Saluation?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "FIRST_NAME": {
          return columns?.txt_first_name?.column_visibility &&
            columns?.txt_first_name?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_first_name
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_first_name?.column_display_name_1,
                  columns?.txt_first_name?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "LAST_NAME": {
          return columns?.txt_last_name?.column_visibility &&
            columns?.txt_last_name?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_last_name
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_last_name?.column_display_name_1,
                  columns?.txt_last_name?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "GENDER": {
          return columns?.ddl_gende?.column_visibility &&
            columns?.ddl_gende?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_gende
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_gende?.column_display_name_1,
                  columns?.ddl_gende?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "MOBILE_NUMBER": {
          return columns?.txt_mobile?.column_visibility &&
            columns?.ddl_gende?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_mobile
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_mobile?.column_display_name_1,
                  columns?.txt_mobile?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "EMAIL": {
          return columns?.txt_email?.column_visibility &&
            columns?.txt_email?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_email
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_email?.column_display_name_1,
                  columns?.txt_email?.column_not_null
                ),
              }
            : defaultReturn;
        }
      }
    },
    [columns]
  );
  console.log("ProviderTypeList", ProviderTypeList);

  ///////////////////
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
      const Vreference_id = employeeSectionStore.getreference_id();
      setFocus("ddl_provider_type_id");

      reset({
        img_profile_image: null,
        txt_emp_code: props.vEmployeeData?.txt_emp_code,
        ddl_employment_Status_id: props.vEmployeeData?.ddl_employment_Status_id,
        ddl_salutation_id: props.vEmployeeData?.ddl_salutation_id,
        txt_first_name: props.vEmployeeData?.txt_first_name,
        txt_middle_name: props.vEmployeeData?.txt_middle_name,
        txt_last_name: props.vEmployeeData?.txt_last_name,
        ddl_gender: props.vEmployeeData?.ddl_gender,
        dt_date_of_birth: props.vEmployeeData?.dt_date_of_birth
          ? new Date(props.vEmployeeData?.dt_date_of_birth)
          : null,
        txt_cell_number: {
          dialingCode: props?.vEmployeeData?.txt_cell_number?.dialingCode ?? "+91",
          value: props?.vEmployeeData?.txt_cell_number.value,
          type: props?.vEmployeeData?.txt_cell_number?.type ?? "PHONE",
        },
        txt_email: props.vEmployeeData?.txt_email,
        ddl_provider_type_id: props.vEmployeeData?.ddl_provider_type_id
          ? props.vEmployeeData?.ddl_provider_type_id
          : 0,
        txt_relation_code: "self",
        ddl_relation_code: "self",
        reference_id: Vreference_id.reference_id,
        employee_id: props.vEmployeeData?.employee_id,
        employee_dependent_id: props.vEmployeeData?.employee_dependent_id,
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

  const onClickAway = async () => {
    const vreference_id = employeeSectionStore.getreference_id();

    React.startTransition(() => {
      console.time("setLocationList");

      const vValues = getValues();

      const setValue = {
        ...vValues,
        reference_id: vreference_id.reference_id,
      };
      employeeSectionStore.setPersonalInfo(0, setValue);
      console.log("onClickAway_address");
      console.timeEnd("setLocationList");
    });
  };

  const handleOnImageSelect = React.useCallback(async (data: IAvatarBox) => {
    if (data?.eventType === "SELECT") {
      let comp_img = await compressImage({ quality: 0.9 }, data.file as File);
      const result = await fileToBase64(comp_img as File).catch((e) =>
        Error(e)
      );

      if (result instanceof Error) {
        console.log("Error: ", result.message);
        return;
      }
      setValue("img_profile_image", (result as unknown) as string);
      setValue("isNew", true);
      const Vvalue = getValues();
      employeeSectionStore.setPersonalInfo(0, Vvalue);
      employeeSectionStore.setemp_image(Vvalue.img_profile_image);
    } else {
      setValue("img_profile_image", null);
    }
  }, []);

  React.useImperativeHandle(ref, () => ({
    getData: async () => {
      let isValidated = true;

      let params: IDefaultValue = defaultValue;

      await handleSubmit(
        (param: IDefaultValue) => {
          debugger;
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
      setFocus("ddl_provider_type_id");

      reset({ ...defaultValue });
        setupdateProperties((prev) => ({
        ...prev,
        isDisable: false,
        isEditing: false,
      }));
    
      
    },
  }));
  React.useEffect(() => {
    setFocus("ddl_provider_type_id");
  }, []);
  React.useEffect(() => {
    const Vreference_id = employeeSectionStore.getreference_id();
    setFocus("ddl_provider_type_id");

    reset({
      img_profile_image: "",
      txt_emp_code: props.vEmployeeData?.txt_emp_code,
      ddl_employment_Status_id: props.vEmployeeData?.ddl_employment_Status_id,
      ddl_salutation_id: props.vEmployeeData?.ddl_salutation_id,
      txt_first_name: props.vEmployeeData?.txt_first_name,
      txt_middle_name: props.vEmployeeData?.txt_middle_name,
      txt_last_name: props.vEmployeeData?.txt_last_name,
      ddl_gender: props.vEmployeeData?.ddl_gender,
      dt_date_of_birth: props.vEmployeeData?.dt_date_of_birth
        ? new Date(props.vEmployeeData?.dt_date_of_birth)
        : null,
      txt_cell_number: {
        dialingCode: props?.vEmployeeData?.txt_cell_number?.dialingCode ?? "+91",
        value: props?.vEmployeeData?.txt_cell_number.value,
        type: props?.vEmployeeData?.txt_cell_number?.type ?? "PHONE",
      },
      txt_email: props.vEmployeeData?.txt_email,
      ddl_provider_type_id: props.vEmployeeData?.ddl_provider_type_id
        ? props.vEmployeeData?.ddl_provider_type_id
        : 0,
      txt_relation_code: "self",
      ddl_relation_code: "self",
      reference_id: Vreference_id.reference_id,
      employee_id: props.vEmployeeData?.employee_id,
      employee_dependent_id: props.vEmployeeData?.employee_dependent_id,
    });
    const vvdata = getValues();
    debugger;
    // if(vvdata.employee_id>0){

    // const vdata=getImageFormat('EMP','PRIMARY',vvdata.employee_id ,32,32, '',0 ,'MD',true, 1,'', 0, 0,5,0)
    // }
    handleOnProviderchang();
    // handleOnBlur();
    //    const Vvalue=getValues();
    //    console.log("Vreference_id",Vreference_id,Vvalue)

    //   employeeSectionStore.setPersonalInfo(0,Vvalue)
  }, [props?.vEmployeeData]);
  console.log("vEmployeeData11",props?.vEmployeeData)

  const EMPLOYEED = props?.VEmployment
    ? props?.VEmployment.toUpperCase() ?? "EMPLOYED"
    : "EMPLOYED";
  const employeeId = watch("employee_id");
  console.log("employee_id", employeeId);

  const Vprovider_id = watch("ddl_provider_type_id");

  React.useEffect(() => {
    if (Vprovider_id > 0) {
      const Vprovider = ProviderTypeList?.data?.find(
        (x: any) => x.provider_type_id === Vprovider_id
      );
      handleOnProviderchang();
      const jsonDt: IProviderType = {
        provider_type_name: Vprovider?.provider_type_display_name,
        provider_type_id: Vprovider_id,
      };
      if (props.handleOnChangeProvider) {
        props.handleOnChangeProvider(jsonDt);
      }
    }
  }, [Vprovider_id,ProviderTypeList?.data]);
  const handleOnProviderchang = () => {
    const Vprovider_id = getValues();

    const Vprovider = ProviderTypeList?.data?.find(
      (x: any) => x.provider_type_id === Vprovider_id?.ddl_provider_type_id
    );
    if (Vprovider?.provider_type_code === "DOC") {
      const VSalutation = SalutationList?.data?.find(
        (x: any) => x.salutation_value === "Dr."
      );
      // reset({"ddl_salutation_id":VSalutation?.salutation_id})
      setValue("ddl_salutation_id", VSalutation?.salutation_id);
    }
    //    else{
    //     setValue("ddl_salutation_id",0)

    //    }

    const jsonDt: IProviderType = {
      provider_type_name: Vprovider?.provider_type_display_name,
      provider_type_id: Vprovider_id.ddl_provider_type_id,
    };
    if (props.handleOnChangeProvider) {
      props.handleOnChangeProvider(jsonDt);
    }
  };
  const handleOnchangesGender = () => {
    const VGendr = getValues();
    if (props?.handleOnchangeGender) {
      props?.handleOnchangeGender(VGendr?.ddl_gender?.toString());
    }
  };

  return (
    <FormProvider {...formMethods}>
      <ClickAwayListener onClickAway={onClickAway}>
        <LayoutSet1
          title={props?.tab_employee_details?.tab_display_name_1}
          toolbar={
            <Stack about={"accordionToolbarContainer"}>
              {props?.vEmployeeData?.employee_id > 0 && (
                <UpdateButtonContainer
                  handleOnSubheaderButtonClick={handleOnSubheaderButtonClick}
                  id={Number(employeeId)}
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
          <Grid
            container
            sx={containerSpacing2CSS}
            alignItems={"center"}
            flexDirection={{ xs: "column-reverse", md: "row", lg: "row" }}
          >
            <Grid container md={10.5} sx={containerSpacing2CSS}>
              {columns?.ddl_employee_type_id?.column_visibility && (
                <Grid xs={12} sm={3.5} md={3.5}>
                  <SelectRF
                    placeholder="-Select-"
                    name="ddl_provider_type_id"
                    label={columns?.ddl_employee_type_id?.column_display_name_1}
                    // on={handleOnProviderchang}
                    title={columns?.ddl_employee_type_id?.column_tool_tip}
                    isRequired={columns?.ddl_employee_type_id?.column_not_null}
                    rules={fieldValidations("PROVIDER_TYPES")}
                    disabled={updateProperties?.isDisable}
                  >
                    {!isProviderTypeLoading && ProviderTypeList.data
                      ? ProviderTypeList?.data.map((data: any) => (
                          <Option
                            key={data.provider_type_id}
                            value={data.provider_type_id}
                          >
                            {data.provider_type_display_name}
                          </Option>
                        ))
                      : null}
                  </SelectRF>
                </Grid>
              )}

              {columns?.txt_emp_code?.column_visibility && (
                <Grid
                  xs={6}
                  sm={3}
                  md={3}
                  sx={{ order: columns?.txt_emp_code?.column_sequence_no }}
                >
                  <InputRF
                    label={columns?.txt_emp_code?.column_display_name_1}
                    name="txt_emp_code"
                    disabled
                  ></InputRF>
                </Grid>
              )}
              {columns?.ddl_employment_status?.column_visibility && (
                <Grid
                  xs={6}
                  sm={5}
                  md={5.5}
                  sx={{
                    order: columns?.ddl_employment_status?.column_sequence_no,
                    justifyContent: "flex-end",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-end",
                  }}
                >
                  <FormLabelAT>
                    {columns?.ddl_employment_status?.column_display_name_1}
                  </FormLabelAT>
                  <Typography
                    level="title-sm"
                    color={EMPLOYEED === "EMPLOYED" ? "success" : "danger"}
                  >{`${EMPLOYEED}`}</Typography>
                  {/* <SelectRF   placeholder='-Select-' label={columns?.ddl_employment_status?.column_display_name_1}  name="ddl_employment_Status_id" //rules={{ ...vsCheckSelect("Employment Status") }}
                                >
                                    {
                                        !isEmployee_statusLoading && (Employee_statusList.data) ? Employee_statusList?.data.map((data: any) =>
                                            <Option key={data.value} value={data.value.toString()}>{data.description}</Option>
                                        ) : null
                                    }
                                </SelectRF> */}
                </Grid>
              )}
              {columns?.ddl_Saluation?.column_visibility && (
                <Grid
                  xs={12}
                  sm={1.5}
                  md={1.5}
                  sx={{ order: columns?.ddl_Saluation?.column_sequence_no }}
                >
                  <SelectRF
                    placeholder="-Select-"
                    label={columns?.ddl_Saluation?.column_display_name_1}
                    name="ddl_salutation_id"
                    rules={fieldValidations("SALUTATION")}
                    isRequired={columns?.ddl_Saluation?.column_not_null}
                    disabled={updateProperties?.isDisable}
                  >
                    {!isSalutationLoading && SalutationList.data
                      ? SalutationList?.data.map((data: any) => (
                          <Option
                            key={data.salutation_id}
                            value={data.salutation_id}
                          >
                            {data.salutation_value}
                          </Option>
                        ))
                      : null}
                  </SelectRF>
                </Grid>
              )}

              {columns?.txt_first_name?.column_visibility && (
                <Grid
                  xs={12}
                  sm={3}
                  md={3}
                  sx={{ order: columns?.txt_first_name?.column_sequence_no }}
                >
                  <InputRF
                    label={columns?.txt_first_name?.column_display_name_1}
                    name="txt_first_name"
                    rules={fieldValidations("FIRST_NAME")}
                    isRequired={columns?.txt_first_name?.column_not_null}
                    disabled={updateProperties?.isDisable}
                  ></InputRF>
                </Grid>
              )}
              {columns?.txt_middle_name?.column_visibility && (
                <Grid
                  xs={12}
                  sm={2.3}
                  md={2.2}
                  sx={{ order: columns?.txt_middle_name?.column_sequence_no }}
                >
                  <InputRF
                    label={columns?.txt_middle_name?.column_display_name_1}
                    name="txt_middle_name"
                    rules={fieldValidations("MIDDLE_NAME")}
                    isRequired={columns?.txt_middle_name?.column_not_null}
                    disabled={updateProperties?.isDisable}
                  ></InputRF>
                </Grid>
              )}

              {columns?.txt_last_name?.column_visibility && (
                <Grid
                  xs={12}
                  sm={2.8}
                  md={2.8}
                  sx={{ order: columns?.txt_last_name?.column_sequence_no }}
                >
                  <InputRF
                    label={columns?.txt_last_name?.column_display_name_1}
                    name="txt_last_name"
                    rules={fieldValidations("LAST_NAME")}
                    isRequired={columns?.txt_last_name?.column_not_null}
                    disabled={updateProperties?.isDisable}
                  ></InputRF>
                </Grid>
              )}

              {columns?.ddl_gende?.column_visibility && (
                <Grid
                  xs={12}
                  sm={2.4}
                  md={2.5}
                  sx={{ order: columns?.ddl_gende?.column_sequence_no }}
                >
                  <SelectRF
                    placeholder="-Select-"
                    label={columns?.ddl_gende?.column_display_name_1}
                    name="ddl_gender"
                    onChange={handleOnchangesGender}
                    rules={fieldValidations("GENDER")}
                    isRequired={columns?.ddl_gende?.column_not_null}
                    disabled={updateProperties?.isDisable}
                  >
                    {!isGenderLoading && genderList.data
                      ? genderList?.data.map((data: any) => (
                          <Option key={data.value} value={data.value}>
                            {data.description}
                          </Option>
                        ))
                      : null}
                  </SelectRF>
                </Grid>
              )}
              {columns?.dt_age_dob?.column_visibility && (
                <Grid
                  md={3.9}
                  sm={4.3}
                  xs={12}
                  sx={{ order: columns?.dt_age_dob?.column_sequence_no }}
                >
                  <DOBDatePickerRF
                    name="dt_date_of_birth"
                    label={columns?.dt_age_dob?.column_display_name_1}
                    //rules={fieldValidations('DATE OF BIRTH')}
                    //formControlSx={{ width: "70%" }}
                    isRequired={columns?.dt_age_dob?.column_not_null}
                    rules={{
                      required: "DOB is required",
                    }}
                    disabled={updateProperties?.isDisable}
                  ></DOBDatePickerRF>
                </Grid>
              )}

              {columns?.txt_mobile?.column_visibility && (
                <Grid
                  md={4}
                  sm={4}
                  xs={12}
                  sx={{ order: columns?.txt_mobile?.column_sequence_no }}
                >
                  <PhoneInputRF
                    label={columns?.txt_mobile?.column_display_name_1}
                    isRequired={columns?.txt_mobile?.column_not_null}
                    //dialCodeDefaultValue='+91'
                    // phoneTypeDefaultValue='PHONE'
                    rules={fieldValidations("MOBILE_NUMBER")}
                    name="txt_cell_number" //rules={{ ...vsCheckMobile("Mobile #", true, 10) }}
                    disabled={updateProperties?.isDisable}
                  ></PhoneInputRF>
                </Grid>
              )}
              {columns?.txt_email?.column_visibility && (
                <Grid
                  md={4.1}
                  sm={3.7}
                  xs={12}
                  sx={{ order: columns?.txt_email?.column_sequence_no }}
                >
                  <InputRF
                    sx={{ width: "100%", height: "20px" }}
                    name="txt_email"
                    isRequired={columns?.txt_email?.column_not_null}
                    // rules={{ ...vsCheckEmail("Email") }}
                    rules={fieldValidations("EMAIL")}
                    label={columns?.txt_email?.column_display_name_1}
                    disabled={updateProperties?.isDisable}
                  ></InputRF>
                </Grid>
              )}

              {/* <Grid xs={12} sm={2} md={2.2}>
                            <InputRF label={"Father Name"} name="txt_father_name"></InputRF>
                        </Grid> */}

              {/* <Grid xs={12} sm={2} md={2}>
                            <SelectRF placeholder='-Select-' label={"Marital Status"} name="ddl_marital_status">
                                {
                                    !isMaritalLoading && (MaritalList.data) ? MaritalList?.data.map((data: any) =>
                                        <Option key={data.value} value={data.value.toString()}>{data.description}</Option>
                                    ) : null
                                }

                            </SelectRF>
                        </Grid> */}
            </Grid>
            <Grid
              sx={{
                display: "flex",
                "justify- content": "center",
                "row-gap": "20px",
                alignItems: "center",
              }}
              marginBottom={{ xs: 2, sm: 2, md: 0 }}
              justifyContent="center"
              sm={1.4}
              display={"flex"}
              alignItems={"center"}
            >
              <Box>
                <AvatarUploader
                  uniqueKey={(employeeId as unknown) as string}
                  variant={"circular"}
                  id={"img_profile_image"}
                  isDisabled={updateProperties?.isDisable}
                  avatar={
                    // employeeId > 0 ? getImageFormat("EMP", employeeId) :
                    null
                  }
                  height={"90px"}
                  width={"90px"}
                  handleOnImageSelect={handleOnImageSelect}
                  value={
                    (employeeId > 0
                      ? ((props?.vEmployeeData?.txt_first_name ??
                          ("" as unknown)) as string)
                      : ("" as unknown)) as string
                  }
                  flag="EMP"
                  reference_id={(employeeId as unknown) as string}
                ></AvatarUploader>
              </Box>
            </Grid>
          </Grid>
        </LayoutSet1>
      </ClickAwayListener>
    </FormProvider>
  );
};
export default React.memo(Ems_employee_master_personal_details_segment);
Ems_employee_master_personal_details_segment.displayName =
  "Ems_employee_master_personal_details_segment";
