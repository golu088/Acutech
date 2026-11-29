
import { Grid, Stack, Tooltip, Option } from '@mui/joy';
import * as React from 'react'
import Dms_culture_test_headers_segment from '../dms_test_components_culture_form/dms_culture_test_headers_segment';
import { IcultureAntibiotic, ICultureFormTabs, ICultureHeader, IDataCultureLine } from '../dms_test_components_culture_form/IDms_test_components_culture_section';
import { QueryObserverResult, useQuery } from '@tanstack/react-query';
import { ICulture } from '../dms_test_components_culture_form/dms_test_components_culture_preview_segment';
import { GetUserFormRuleEP } from '@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB';
import LayoutSet1 from '../../../../_Layouts/LayoutSet1';
import Dms_culture_test_lines_segment from '../dms_test_components_culture_form/dms_culture_test_lines_segment';
import { containerSpacing1CSS, containerSpacing2CSS } from '@acutech_appearance/customStyle';
import InputRF from '@acutech_lib/InputRF';
import SelectRF from '@acutech_lib/SelectRF';
import { IGenderListType, ITestTypeCommonData } from './Idms_components_master';
import { GetQuickCodesEP } from '@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB';
import { GetUomEP } from '@acutech_WEP_GLOBAL/SYM/SYM_UomWEB/SYM_UomWEB';
import { FieldErrors, FormProvider, useForm } from 'react-hook-form';
import Dms_component_master_special_instruction_segment from './dms_component_master_special_instruction_segment';
import ClickAwayListener from 'react-click-away-listener';
import { useComponentMasterSection } from './dms_component_master_store';
import * as allVs from "@acutech_utils/validationSchema";
import { toast } from 'react-toastify';
import { useCheckAuthentication } from '@acutech_hooks/useAuthentication';
import Loader1 from '../../../../_Layouts/Loader1';
import { Dms_component_age_validation } from './dms_component_age_validation';

type AdditionalFieldType =
    | "CAPTION"
    | "GENDER"
    | "AGEFROM"
    | "AGEFROMSELECT"
    | "AGETO"
    | "AGETOSELECT";
interface IcommonData {
    caption: string;
    ddl_gender: string[];
    txt_age_from: string;
    ddl_age_from_stream: string;
    txt_age_to: string;
    ddl_age_to_stream: string;
}
interface IProps {
    handleTabChange?: (event: React.SyntheticEvent | null, newValue: number | string | null) => Promise<false | undefined>
    tabIndex: number
    commonData: IcommonData,
    test_component_id: number | null | undefined;
}
type IGetDataList = {
    vAntiBioticList?: [], isValidated: boolean,
    filteredData?: JSON,

}
interface ICaltureGetData {
    isheaderValidate: boolean;
    params: ICultureHeader[]
}

type ICultureRef = {
    getData(): ICaltureGetData | undefined,
    clearAll(): boolean;
}
type ICultureLineRef = {
    getData(): IGetDataList
    clearAll(): boolean;
}
type ICultureHeaderRef = {
    getData(): IGetDataList
    clearAll(): boolean;
}



export interface ICultureTest {
    txt_caption: string;
    ddl_gender_codes: string[];
    ddl_age_from_stream: string;
    ddl_age_to_stream: string;
    txt_age_from: string;
    txt_age_to: string;
}
const defaultValue: ICultureTest = {
    txt_caption: "",
    ddl_gender_codes: [],
    ddl_age_from_stream: "",
    ddl_age_to_stream: "",
    txt_age_from: "",
    txt_age_to: "",
};
const Dms_culture_test_component_master_seg = (
    {
        ref,
        tabIndex,
        commonData,
        handleTabChange,
        test_component_id
    }: IProps & {
        ref: React.RefObject<unknown>;
    }
) => {

    const formMethods = useForm<ICultureTest>({
        defaultValues: defaultValue,
    });
    const {
        getValues,
        reset,
        setFocus,
        handleSubmit,
        watch,
        setValue,
        control,
    } = formMethods;
    const { SessionUser, isAuthLoading } = useCheckAuthentication();
    const componentMasterStore = useComponentMasterSection();
    const getCultureTestByIndex = React.useMemo(
        () => componentMasterStore?.getCultureTest()[Number(tabIndex)],
        [componentMasterStore?.getCultureTest, tabIndex]

    );
    const getCultureTestData = React.useMemo(
        () => componentMasterStore?.getCultureTest(),
        [componentMasterStore?.getCultureTest, tabIndex])
    const [cultureInputs, setCultureInputs] = React.useState<ICulture>();
    const cultureRef = React.useRef<ICultureRef>(null);
    const cultureLineRef = React.useRef<ICultureLineRef>(null);
    const cultureHeaderRef = React.useRef<ICultureHeaderRef>(null);
    const [CultureId, setCultureId] = React.useState(0)

    const [cultureAntibioticList, setCultureAntibioticList] = React.useState<IcultureAntibiotic[]>([]);


    const {
        isLoading: isFormLoading,
        error: formError,
        data: formData,
        isFetching: isFormFetching,
        isError: isFormError,
        isRefetching: isFormRefetching,
        refetch,
    } = useQuery({
        queryKey: ["CultureFormKey"],
        refetchOnWindowFocus: false,
        queryFn: async () => {

            let res = await GetUserFormRuleEP("dms_test_components_culture_form");

            if (res) {
                return res.data[0];
            } else {
                return {};
            }
        },
    });
    const segmentColValues: ICultureFormTabs | undefined = React.useMemo(() => {
        const segmentValues: ICultureFormTabs = {};

        if (!isFormError && (formData)) {

            for (const [key, value] of Object.entries(formData)) {

                if (Array.isArray(value)) {

                    for (const f_tabs of value) {

                        segmentValues[f_tabs.tab_internal_control_id as unknown as "tab_culture_test_headers"] = f_tabs;

                        for (const c_tabs of Object.entries(f_tabs)) {

                            var ccl = new Map();
                            if (Array.isArray(c_tabs[1])) {
                                for (const f_ccl of c_tabs[1]) {
                                    ccl.set(f_ccl.column_internal_control_id, f_ccl);
                                }
                                if (segmentValues) {

                                    segmentValues[f_tabs?.tab_internal_control_id as unknown as "tab_culture_test_headers"]!.columns = Object.fromEntries(ccl);
                                }

                            }
                        }
                    }
                }
            }
            return {
                ...segmentValues as ICultureFormTabs,
                column_form_rule_id: formData?.column_form_rule_id as Number,
                form_name: formData?.form_name as string,
                display_name: formData?.display_name as string
            } as ICultureFormTabs;
        }

    }, [formData]);
    let columns = segmentColValues?.tab_culture_test_headers?.columns;
    const fieldValidations = React.useCallback(
        (Flag: AdditionalFieldType) => {
            const defaultReturn = undefined;
            switch (Flag) {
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
                case "AGEFROMSELECT": {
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
                case "AGETOSELECT": {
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
    const { data: ageList } = useQuery({
        queryKey: ["ageGroupTypeKey"],
        queryFn: async () => await GetUomEP("AGE_STREAM"),
    });
    const { data: genderList } = useQuery({
        queryKey: ["genderKey"],
        refetchOnWindowFocus: false,
        queryFn: async () => await GetQuickCodesEP("gender", true, SessionUser?.org_id, SessionUser?.installation_id),
    });

    React.useEffect(() => {

        reset({
            txt_caption: getCultureTestByIndex?.txt_caption,
            txt_age_from: getCultureTestByIndex?.txt_age_from,
            txt_age_to: getCultureTestByIndex?.txt_age_to,
            ddl_gender_codes: getCultureTestByIndex?.ddl_gender_codes?.split(","),
            ddl_age_from_stream: getCultureTestByIndex?.ddl_age_from_stream,
            ddl_age_to_stream: getCultureTestByIndex?.ddl_age_to_stream,

        });

    }, [tabIndex]);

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
              (param: ICultureTest) => {
                  const valid = ageValidation();
                  if (valid === false) {
                    isValidated = true;
                      return false;
                  }
                  const prevData = getCultureTestData?.toSpliced(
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
              (param: FieldErrors<ICultureTest>) => {
                isValidated = true;
                  params = param;
                  const fieldError = (Object.keys(param)[0] as unknown) as ICultureTest;
                  const eProperty = (fieldError as unknown) as keyof FieldErrors<
                  ICultureTest
                  >;
                  toast.error(param[eProperty]?.message);
              }
          )();
          return  {isValidated};
      },
      clearAll: async () => {
                reset({ ...defaultValue });
            },
  }));

    const handleOneClickAway = () => {
        React.startTransition(async () => {
            const vValues = getValues();
            let vValue = {
                txt_caption: vValues.txt_caption,
                ddl_gender_codes: getValues("ddl_gender_codes")?.toString(),
                ddl_age_from_stream: vValues.ddl_age_from_stream,
                ddl_age_to_stream: vValues.ddl_age_to_stream,
                txt_age_from: vValues.txt_age_from,
                txt_age_to: vValues.txt_age_to,
            }
            const culture_test_lines_data = await cultureLineRef.current?.getData();
            const filteredData = culture_test_lines_data?.vAntiBioticList?.filter((row: IDataCultureLine) =>
                (row?.gram_strain_id != null && row?.gram_strain_id !== 0) ||
                (row?.anti_medicine_list_id !== 0 && row?.anti_medicine_list_id != null)
            );
            if (culture_test_lines_data && culture_test_lines_data?.isValidated === false) {
                return;
            }

            componentMasterStore.updateCultureTest(tabIndex as number, {
                ...vValue,
                "json_culture_test_lines": filteredData ?? [],
                test_component_id: 0
            });
        });
    }


    if (isAuthLoading === true || (isFormLoading === true && isFormError === false)) {
        return <Loader1 msg={isFormLoading === true ? "Loading..." : "Checking Authorization"}></Loader1>
    }
    return (
        <LayoutSet1  >
            <ClickAwayListener onClickAway={handleOneClickAway}>
                <FormProvider {...formMethods}>
                    <Grid container sx={containerSpacing1CSS}>
                        {
                            segmentColValues?.tab_culture_test_headers?.tab_visibility && (
                                <Grid container xs={12} sm={12} sx={{ ...containerSpacing2CSS }}>

                                    <Grid xs={12} sm={12}>
                                        <InputRF
                                            name="txt_caption"
                                            label={columns?.txt_caption?.column_display_name_1}
                                            rules={fieldValidations("CAPTION")}
                                            isRequired={columns?.txt_caption?.column_not_null}
                                        />
                                    </Grid>
                                    <Grid xs={12} sm={6} md={6} lg={4}>
                                        <SelectRF
                                            name={"ddl_gender_codes"}
                                            label={columns?.ddl_gender_codes?.column_display_name_1}
                                            multiple
                                            rules={fieldValidations("GENDER")}
                                            isRequired={columns?.ddl_gender_codes?.column_not_null}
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


                                    <Grid xs={12} sm={12} md={6} lg={4}>
                                        <InputRF
                                            name={"txt_age_from"}
                                            label={columns?.txt_age_from?.column_display_name_1}
                                            rules={fieldValidations("AGEFROM")}
                                            isRequired={columns?.txt_age_from?.column_not_null}
                                            type="number"
                                            endDecorator={
                                                <SelectRF

                                                    name={"ddl_age_from_stream"}
                                                    variant="outlined"
                                                    rules={fieldValidations("AGEFROMSELECT")}
                                                    title={
                                                        columns?.ddl_age_from_stream?.column_display_name_1
                                                    }
                                                    isRequired={
                                                        columns?.ddl_age_from_stream?.column_not_null
                                                    }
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
                                        />
                                    </Grid>



                                    <Grid xs={12} sm={12} md={6} lg={4}>
                                        <InputRF
                                            name={"txt_age_to"}
                                            label={columns?.txt_age_to?.column_display_name_1}
                                            type="number"
                                            rules={fieldValidations("AGETO")}
                                            isRequired={columns?.txt_age_to?.column_not_null}
                                            endDecorator={
                                                <SelectRF
                                                    name={"ddl_age_to_stream"}
                                                    variant="outlined"
                                                    title={
                                                        columns?.ddl_age_to_stream?.column_display_name_1
                                                    }
                                                    rules={fieldValidations("AGETOSELECT")}
                                                    isRequired={
                                                        columns?.ddl_age_to_stream?.column_not_null
                                                    }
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
                                        />
                                    </Grid>





                                </Grid>
                            )
                        }


                        <Grid xs={12}>

                            <Dms_culture_test_headers_segment ref={cultureHeaderRef}
                                tabIndex={tabIndex}
                                test_component_id={test_component_id}
                                culture_test_header_id={CultureId}
                                tab_culture_test_headers={segmentColValues?.tab_culture_test_headers?.columns} CultureId={0} />

                        </Grid>
                        {segmentColValues?.tab_culture_test_line?.tab_visibility && (
                            <Grid xs={12} sm={12} md={12}
                                sx={{ ml: 0, order: segmentColValues?.tab_culture_test_line?.tab_sequence_no, }}
                            >
                                <Dms_culture_test_lines_segment
                                    tabIndex={tabIndex}
                                    culture_test_header_id={CultureId}
                                    ref={cultureLineRef}
                                    tab_culture_test_line={segmentColValues?.tab_culture_test_line} />
                            </Grid>
                        )}
                        <Grid xs={12}>
                            <Dms_component_master_special_instruction_segment
                                showNormal={true}
                                showAbnormal={false}
                                tabIndex={tabIndex}
                            ></Dms_component_master_special_instruction_segment>
                        </Grid>


                    </Grid>
                </FormProvider>
            </ClickAwayListener>
        </LayoutSet1>
    )
}

export default React.memo(Dms_culture_test_component_master_seg);
Dms_culture_test_component_master_seg.displayName = "Dms_culture_test_component_master_seg"
