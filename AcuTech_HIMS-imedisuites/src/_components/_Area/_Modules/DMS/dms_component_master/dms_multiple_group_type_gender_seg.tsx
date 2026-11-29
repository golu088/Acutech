import { containerSpacing2CSS } from '@acutech_appearance/customStyle';
import InputRF from '@acutech_lib/InputRF';
import { Grid, Option } from '@mui/joy';
import * as React from 'react';
import * as allVs from "@acutech_utils/validationSchema";
import { IGroupTypeFormColumnDetails, IGroupTypeFormTabs } from './IGroup_type';
import SelectRF from '@acutech_lib/SelectRF';
import { IGenderListType } from './Idms_components_master';
import { useQuery } from '@tanstack/react-query';
import { GetQuickCodesEP } from '@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB';
import { GetUomEP } from '@acutech_WEP_GLOBAL/SYM/SYM_UomWEB/SYM_UomWEB';
import ClickAwayListener from 'react-click-away-listener';
import { FieldErrors, FormProvider, useForm } from 'react-hook-form';
import { useComponentMasterSection } from './dms_component_master_store';
import { toast } from 'react-toastify';
import { GetUserFormRuleEP } from '@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB';
import fds_patient_registration_details_segment1 from '@acutech_modules/FDS/fds_templates/fds_patient_registration_details_segment1';
import { Dms_component_age_validation } from './dms_component_age_validation';
type AdditionalFieldType =
  | "AGEFROMSTREAM"
  | "AGETOSTREAM"
  | "GENDER"
  | "CAPTION"
  | "AGEFROM"
  | "AGETO"
interface IProps {
  handleOnTab: (event: React.SyntheticEvent | null, newIndex: number) => Promise<false | undefined>
  tabIndex: number
}
interface IGender {
  txt_caption: string ;
  ddl_gender_codes: string[];
  txt_age_from: string;
  ddl_age_from_stream: string;
  txt_age_to: string;
  ddl_age_to_stream: string;
}
const defaultValue: IGender = {
  txt_caption: "",
  ddl_gender_codes: [],
  txt_age_from: "",
  ddl_age_from_stream: "",
  txt_age_to: "",
  ddl_age_to_stream: "",
}
const Dms_multiple_group_type_gender_seg = (
  {
    ref,
    tabIndex,
    handleOnTab
  }: IProps & {
    ref: React.RefObject<unknown>;
  }
) => {
  const componentMasterStore = useComponentMasterSection();
  const getMultipleGroupTypeData = React.useMemo(
    () => componentMasterStore.getMultipleGroupTypeDataListByIndex(tabIndex),
    [componentMasterStore.getGroupTypeData]
  );
  const getMultipleGroup = React.useMemo(
    () => componentMasterStore.getMultipleGroupTypeData(),
    [componentMasterStore.getMultipleGroupTypeData]
  );
  const formMethods = useForm<IGender>({
    defaultValues: defaultValue,
  });
  const {
    getValues,
    reset,
    handleSubmit,
    watch,
    setValue,
    setFocus,
  } = formMethods;
     const {
        isLoading: isFormLoading,
        error: formError,
        data: formData,
        isFetching: isFormFetching,
        isError: isFormError,
        isRefetching: isFormRefetching,
      } = useQuery({
        queryKey: ["groupTypeListFormKey"],
        refetchOnWindowFocus: false,
        queryFn: async () => {
          let res = await GetUserFormRuleEP("group_list_type");
  
          if (res) {
            return res.data[0];
          } else {
            return {};
          }
        },
      });
  
      const segmentColValues:
        | IGroupTypeFormTabs
        | undefined = React.useMemo(() => {
          const segmentValues: IGroupTypeFormTabs = {};
  
          if (!isFormError && formData) {
            for (const [key, value] of Object.entries(formData)) {
              if (Array.isArray(value)) {
                for (const f_tabs of value) {
                  segmentValues[
                    (f_tabs.tab_internal_control_id as unknown) as "tab_gender"
                  ] = f_tabs;
  
                  for (const c_tabs of Object.entries(f_tabs)) {
                    var ccl = new Map();
                    if (Array.isArray(c_tabs[1])) {
                      for (const f_ccl of c_tabs[1]) {
                        ccl.set(f_ccl.column_internal_control_id, f_ccl);
                      }
                      if (segmentValues) {
                        segmentValues[
                          (f_tabs?.tab_internal_control_id as unknown) as "tab_gender"
                        ]!.columns = Object.fromEntries(ccl);
                      }
                    }
                  }
                }
              }
            }
            return {
              ...(segmentValues as IGroupTypeFormTabs),
              column_form_rule_id: formData?.column_form_rule_id as Number,
              form_name: formData?.form_name as string,
              display_name: formData?.display_name as string,
            } as IGroupTypeFormTabs;
          }
        }, [formData]);
        
  
        let columns=segmentColValues?.tab_gender?.columns
  const {
    isLoading: isGenderLoading,
    error: GenderError,
    data: genderList,
    isFetching: isGenderFetching,
  } = useQuery({
    queryKey: ["genderKey"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      return await GetQuickCodesEP("gender", true, 5, 1);
    },
  });
  const { data: ageList } = useQuery({
    queryKey: ["ageGroupTypeKey"],
    queryFn: async () => {
      return await GetUomEP("AGE_STREAM");
    },
  });
  const fieldValidations = React.useCallback(
    (Flag: AdditionalFieldType) => {
      const defaultReturn = undefined;
      
      switch (Flag) {
        case "GENDER": {
          return columns?.ddl_gender_codes?.column_visibility &&
            columns?.ddl_gender_codes?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.ddl_gender_codes
                  ?.column_validation_schema_name as "vsCheckSelect"
              ](
                columns?.ddl_gender_codes?.column_display_name_1,
                columns?.ddl_gender_codes?.column_not_null
              ),
            }
            : defaultReturn;
        }
        case "CAPTION": {
          return columns?.txt_caption?.column_visibility &&
            columns?.txt_caption?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.txt_caption
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.txt_caption?.column_display_name_1,
                columns?.txt_caption?.column_not_null
              ),
            }
            : defaultReturn;
        }
        case "AGEFROM": {
          return columns?.txt_age_from?.column_visibility &&
            columns?.txt_age_from?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.txt_age_from
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.txt_age_from?.column_display_name_1,
                columns?.txt_age_from?.column_not_null
              ),
            }
            : defaultReturn;
        }
        case "AGEFROMSTREAM": {
          return columns?.ddl_age_from_stream?.column_visibility &&
            columns?.ddl_age_from_stream?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.ddl_age_from_stream
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.ddl_age_from_stream?.column_display_name_1,
                columns?.ddl_age_from_stream?.column_not_null
              ),
            }
            : defaultReturn;
        }

        case "AGETO": {
          return columns?.txt_age_to?.column_visibility &&
            columns?.txt_age_to?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.txt_age_to
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.txt_age_to?.column_display_name_1,
                columns?.txt_age_to?.column_not_null
              ),
            }
            : defaultReturn;
        }
        case "AGETOSTREAM": {
          return columns?.ddl_age_to_stream?.column_visibility &&
            columns?.ddl_age_to_stream?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.ddl_age_to_stream
                  ?.column_validation_schema_name as "vsCheckLength"
              ](
                columns?.ddl_age_to_stream?.column_display_name_1,
                columns?.ddl_age_to_stream?.column_not_null
              ),
            }
            : defaultReturn;
        }
      }
    },
    [columns]
  );
  
  const ageValidation = () => {
    let vv = true;
    const ageTo = getValues("txt_age_to");
    let ageToStream = getValues("ddl_age_to_stream");
    const ageFrom = getValues("txt_age_from");
    let ageFromStream = getValues("ddl_age_from_stream");
    if (ageToStream === "Day(s)") {
      ageToStream = "1";
    } else if (ageToStream === "Month(s)") {
      ageToStream = "30";
    } else if (ageToStream === "Year(s)") {
      ageToStream = "365";
    }
    if (ageFromStream === "Day(s)") {
      ageFromStream = "1";
    } else if (ageFromStream === "Month(s)") {
      ageFromStream = "30";
    } else if (ageFromStream === "Year(s)") {
      ageFromStream = "365";
    }
    // if (Number(ageTo) === 0 || Number(ageFrom) === 0) {
    //   vv;
    //   toast.error("invalid number in Age From/Age To");
    //   setFocus("txt_age_from");
    //   return false;
    // } else
    if (
      Number(ageFromStream) <= Number(ageToStream) &&
      Number(ageTo) * Number(ageToStream) >
      Number(ageFrom) * Number(ageFromStream)
    ) {
      vv = false;
      return true;
    } else if (
      Number(ageFromStream) >= Number(ageToStream) &&
      Number(ageTo) * Number(ageToStream) >
      Number(ageFrom) * Number(ageFromStream)
    ) {
      vv = false;
      return true;
    } else if (
      Number(ageFromStream) === Number(ageToStream) &&
      Number(ageTo) * Number(ageToStream) >=
      Number(ageFrom) * Number(ageFromStream)
    ) {
      vv = false;
      return true;
    } else {
      vv;
      toast.error("Age From can't be greater then Age to");
      setFocus("txt_age_from");
      return false;
    }
  };
  const convertToYears = (age: number, stream: string) => {
    if (stream === "Year(s)") return age;
    if (stream === "Month(s)") return age / 12;
    if (stream === "Days(s)") return age / 365;
    return 0;
  };

  React.useImperativeHandle(ref, () => ({
    getData: async () => {
        let params;
        let isValidated = false;
        const newGenders = getValues("ddl_gender_codes");
        const newAgeFrom = parseInt(getValues("txt_age_from") ?? null);
        const newAgeTo = parseInt(getValues("txt_age_to") ?? null);
        const newAgeFromStream = getValues("ddl_age_from_stream");
        const newAgeToStream = getValues("ddl_age_to_stream");
        const newAgeFromInYears = convertToYears(newAgeFrom, newAgeFromStream);
        const newAgeToInYears = convertToYears(newAgeTo, newAgeToStream);
        await handleSubmit(
            (param: IGender) => {
                const valid = ageValidation();
                if (valid === false) {
                  isValidated = true;
                    return false;
                }
                const prevData = getMultipleGroup?.toSpliced(
                    Number(tabIndex),
                    1
                );
                const isOverlapping = prevData.some((data) => {
                    const existingGender = data.ddl_gender_codes;
                    const existingAgeFrom = parseInt(data.txt_age_from ?? "");
                    const existingAgeTo = parseInt(data.txt_age_to ?? "");
                    const existingAgeFromStream = data.ddl_age_from_stream ?? "";
                    const existingAgeToStream = data.ddl_age_to_stream ?? "";

                    const existingAgeFromInYears = convertToYears(
                        existingAgeFrom,
                        existingAgeFromStream
                    );
                    const existingAgeToInYears = convertToYears(
                        existingAgeTo,
                        existingAgeToStream
                    );

                    return (
                        newGenders.some((gender) => existingGender === gender) &&
                        newAgeFromInYears <= existingAgeToInYears &&
                        newAgeToInYears >= existingAgeFromInYears
                    );
                });
                if (isOverlapping) {
                  isValidated = true;
                    toast.error("Same Gender and Age Group Existing!");
                    setFocus("ddl_gender_codes");

                    return;
                }
            },
            (param: FieldErrors<IGender>) => {
              isValidated = true;
                params = param;
                const fieldError = (Object.keys(param)[0] as unknown) as IGender;
                const eProperty = (fieldError as unknown) as keyof FieldErrors<
                IGender
                >;
                toast.error(param[eProperty]?.message);
            }
        )();
        return  isValidated;
    },
}));
 
  React.useEffect(() => {
    if (getMultipleGroupTypeData) {
     

      reset({
        txt_caption: getMultipleGroupTypeData?.txt_caption,
        ddl_gender_codes: getMultipleGroupTypeData?.ddl_gender_codes?.split(","),
        txt_age_from: getMultipleGroupTypeData?.txt_age_from,
        ddl_age_from_stream: getMultipleGroupTypeData?.ddl_age_from_stream,
        txt_age_to: getMultipleGroupTypeData?.txt_age_to,
        ddl_age_to_stream: getMultipleGroupTypeData?.ddl_age_to_stream,
      });
    }
  }, [tabIndex]);
  
  console.log("setLocationList", columns?.ddl_age_to_stream?.column_not_null);
  const onClickAway = async () => {
    React.startTransition(() => {
      const vValues = getValues();
      componentMasterStore.updateMultipleGroupType(tabIndex, {
        txt_caption: getValues("txt_caption"),
        ddl_gender_codes: (getValues("ddl_gender_codes"))?.toString(),
        txt_age_from: getValues("txt_age_from"),
        ddl_age_from_stream: getValues("ddl_age_from_stream"),
        txt_age_to: getValues("txt_age_to"),
        ddl_age_to_stream: getValues("ddl_age_to_stream"),
      });
    });
  };

  return (
    <ClickAwayListener onClickAway={onClickAway}>
      <FormProvider {...formMethods}>
        <Grid container xs={12} sm={12} sx={{ ...containerSpacing2CSS }}>
          {columns?.txt_caption?.column_visibility && (
            <Grid xs={12} sm={12} md={12}>
              <InputRF
                name="txt_caption"
                // onChange={() => handleOnChange()}
                label={columns?.txt_caption?.column_display_name_1}
                //  rules={fieldValidations("CAPTION")}
                rules={fieldValidations("CAPTION")}
               
                isRequired={columns?.txt_caption?.column_not_null}
              ></InputRF>
            </Grid>
          )}
          {columns?.ddl_gender_codes?.column_visibility && (
            <Grid xs={12} sm={12} md={6} lg={4}>
              <SelectRF
                name={"ddl_gender_codes"}
                // onChange={() => handleOnChange()}
                rules={fieldValidations("GENDER")}
                isRequired={columns?.ddl_gender_codes?.column_not_null}
                label={columns?.ddl_gender_codes?.column_display_name_1}
                multiple
              >
                {genderList?.data?.map((data: IGenderListType) => (
                  <Option
                    key={data.quick_code_value_id}
                    value={data?.code}
                  >
                    {data?.description}
                  </Option>
                ))}
              </SelectRF>
            </Grid>
          )}

          {columns?.txt_age_from?.column_visibility && (
            <Grid xs={12} sm={12} md={6} lg={4}>
              <InputRF
                // onChange={() => handleOnChange()}
                rules={fieldValidations("AGEFROM")}
                isRequired={columns?.txt_age_from?.column_not_null}
                name={"txt_age_from"}
                label={columns?.txt_age_from?.column_display_name_1}
                placeholder={
                  columns?.txt_age_from?.column_place_holder !== null
                    ? columns?.txt_age_from?.column_place_holder
                    : ""
                }
                title={"Age From"}
                type="number"
                endDecorator={
                  <SelectRF
                    rules={fieldValidations("AGEFROMSTREAM")}
                    isRequired={
                      columns?.ddl_age_from_stream?.column_not_null
                    }
                    name={"ddl_age_from_stream"}
                    variant="outlined"
                    alignSelf="center"
                    title={columns?.ddl_age_from_stream?.column_tool_tip}
                  >
                    {ageList?.data?.map(
                      (ageitem: {
                        uom_id: number | string | null | undefined;
                        uom_desc: string | undefined;
                        uom_code: string;
                      }) => (
                        <Option
                          key={ageitem.uom_id}
                          value={ageitem.uom_code}
                        >
                          {ageitem.uom_desc}
                        </Option>
                      )
                    )}
                  </SelectRF>
                }
              ></InputRF>
            </Grid>
          )}
          {columns?.txt_age_to?.column_visibility && (
            <Grid xs={12} sm={12} md={6} lg={4}>
              <InputRF
                // onChange={() => handleOnChange()}
                rules={fieldValidations("AGETO")}
                isRequired={columns?.txt_age_to?.column_not_null}
                name={"txt_age_to"}
                label={columns?.txt_age_to?.column_display_name_1}
                title={"Age To"}
                type="number"
                endDecorator={
                  <SelectRF
                    rules={fieldValidations("AGETOSTREAM")}
                    isRequired={columns?.ddl_age_to_stream?.column_not_null}
                    name={"ddl_age_to_stream"}
                    variant="outlined"
                    alignSelf="center"
                    title={columns?.ddl_age_to_stream?.column_tool_tip}
                  >
                    {ageList?.data?.map(
                      (ageitem: {
                        uom_id: number | string | null | undefined;
                        uom_desc: string | undefined;
                        uom_code: string;
                      }) => (
                        <Option
                          key={ageitem.uom_id}
                          value={ageitem.uom_code}
                        >
                          {ageitem.uom_desc}
                        </Option>
                      )
                    )}
                  </SelectRF>
                }
              ></InputRF>
            </Grid>
          )}
        </Grid>
      </FormProvider>
    </ClickAwayListener>
  )
}
export default React.memo(Dms_multiple_group_type_gender_seg);
Dms_multiple_group_type_gender_seg.displayName = "Dms_multiple_group_type_gender_seg"