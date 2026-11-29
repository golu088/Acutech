
import * as React from 'react';
import { FieldErrors, FormProvider, useForm } from 'react-hook-form';
import LayoutSet1 from '../../../../_Layouts/LayoutSet1';
import { Button, Grid, Option, Stack } from '@mui/joy';
import InputRF from '@acutech_lib/InputRF';
import SelectRF from '@acutech_lib/SelectRF';
import { inputStartDecorator1CSS } from '@acutech_appearance/customStyle';
import { SxProps } from '@mui/material';
import ToggleButtonGroupRF from '@acutech_lib/ToggleButtonGroupRF';
import { IAdmissionFormTabDetails } from './Ihcs_patient_admission_form';
import * as allVs from "@acutech_utils/validationSchema";
import { useQuery } from '@tanstack/react-query';
import { GetQuickCodesEP } from '@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB';
import { toast } from 'react-toastify';
import { GetSalutationsEP } from '@acutech_WEP_GLOBAL/SYM/sym_salutatationsWEB/sym_salutatationsWEB';
import UpdateButtonContainer, { buttonCodes } from '@acutech_CONTAINTER/UpdateButtonContainer';

type fieldType = "CASE" | "DEPENDENT_TYPE" | "DEPENDENT_NAME" | "DEPENDENT";
interface IDefaultValue {
    ddl_dependent_relation_type_id?: number | null | undefined;
    tgl_btn_case?: string[] | undefined;
    txt_dependent_name?: string | undefined;
    delivery_case?: string;
    legal_case?: string;
    accidental_case?: string;
    emergency_case?: string;
    ddl_dependant_relation?: string;
    ddl_dependant_saluation_id?: number | null;
    status?: string
}

const defaultValue: IDefaultValue = {
    ddl_dependent_relation_type_id: null,
    tgl_btn_case: [],
    txt_dependent_name: "",
    ddl_dependant_saluation_id: null
};


interface IProps {
    tab_additional_details: IAdmissionFormTabDetails | undefined;
    mAdditionalDetail?: IDefaultValue
    addtionalloading?: boolean
    patient_encounter_id?: number;
    handleOnUpadte: () => Promise<string | undefined>
}

const Hcs_patient_admission_additional_segment = (
    {
        ref,
        tab_additional_details,
        mAdditionalDetail,
        addtionalloading,
        handleOnUpadte,
        patient_encounter_id
    }: IProps & {
        ref?: React.RefObject<unknown>;
    }
) => {

    const columns = tab_additional_details?.columns;
    const UpdateButtonRef = React.useRef(null);

    const [updateProperties, setupdateProperties] = React.useState({
        isDisable: false,
        isCancel: false,
        isEditing: false,
    })
    const [shouldFocusError, setShouldFocusError] = React.useState<boolean>();

    const [validProperties, setValidProperties] = React.useState({
        isAction: "",
        isValid: true,
    })

    const formMethods = useForm<IDefaultValue>({
        mode: "onBlur",
        defaultValues: defaultValue,
        shouldFocusError: shouldFocusError

    });




    const {
        getValues,
        reset,
        handleSubmit,
        watch,
        setValue,
        control,
        register,
        formState: { isValid: fromIsValid },
    } = formMethods;
    const casewatch = watch('tgl_btn_case');
    const { isLoading: isrelationLoading, error: relationGroupError, data: relationGroupList,
        isFetching: relationFetching } = useQuery({
            queryKey: ['RELATIONSHIP'],
            refetchOnWindowFocus: false,
            queryFn: async () =>
                await GetQuickCodesEP('RELATIONSHIP', true, 5, 1)

        });

    const { data: CASE } = useQuery({
        queryKey: ["Case"],
        queryFn: async () => {
            return await GetQuickCodesEP("ADMISSION_CASE", true, 5, 1);
        },
    });

    const { isLoading: isSalutationLoading, data: SalutationList, } = useQuery({
        queryKey: ['salutation'],
        refetchOnWindowFocus: false,
        queryFn: async () =>
            await GetSalutationsEP('general', true, 5, 1)
    });

    React.useEffect(() => {
        if (updateProperties?.isCancel) {
            reset({ ...defaultValue })
        }
    }, [updateProperties?.isCancel])

    React.useEffect(() => {
        if (Number(patient_encounter_id) > 0) {
            setupdateProperties((prev) => ({
                ...prev,
                isDisable: true,
                isEditing: false
            }))

        }
        // setFocus("dt_admission_date_time")
    }, [Number(patient_encounter_id)])

    React.useEffect(() => {

        if (mAdditionalDetail) {
            const vAddtional = mAdditionalDetail as IDefaultValue;
            reset(vAddtional)
        }
    }, [mAdditionalDetail])
    let delivery_case: string;
    let legal_case: string;
    let accidental_case: string;
    let emergency_case: string;

    if (casewatch?.includes("DELIVERY_CASE")) {
        delivery_case = "Y";
    } else {
        delivery_case = "N";
    }
    if (casewatch?.includes("POLICE_CASE")) {
        legal_case = "Y";
    } else {
        legal_case = "N";
    }
    if (casewatch?.includes("ACCIDENTAL_CASE")) {
        accidental_case = "Y";
    } else {
        accidental_case = "N";
    }
    if (casewatch?.includes("EMERGENCY_CASE")) {
        emergency_case = "Y";
    } else {
        emergency_case = "N";
    }

    const segmentDisable = (disabled?: boolean, isCancel?: boolean, isEditing?: boolean) => {
        setupdateProperties((prev) => ({
            ...prev,
            isDisable: disabled ?? false,
            isCancel: isCancel ?? false,
            isEditing: isEditing ?? false
        }))

    }
    const handleOnSubheaderButtonClick = (flag: buttonCodes, value: string) => {
        if (flag === "UPDATE") {
            handleOnUpdateClick()
        }
    };

    const handleOnUpdateClick = async () => {
        let valid = true
        await handleSubmit(
            (param1: IDefaultValue) => {
                valid = true
            },
            (param: FieldErrors<IDefaultValue>) => {
                setShouldFocusError(true)
                valid = false
                const fieldError = Object.keys(param)[0] as unknown as IDefaultValue;
                const eProperty = fieldError as unknown as keyof FieldErrors<IDefaultValue>;
                toast.error(param[eProperty]?.message);
            }
        )();
        if (valid) {
            let action = handleOnUpadte();
            setValidProperties((x) => ({
                ...x,
                isValid: true,
                isAction: (action)?.toString() ?? ""
            }))

        }
        else {
            setValidProperties((x) => ({
                ...x,
                isValid: false,
                isAction: ""
            }))
        }

    };


    React.useImperativeHandle(ref, () => ({
        getData: async () => {
            let isValidated = true;
            let params: IDefaultValue = defaultValue;
            await handleSubmit(
                (param: IDefaultValue) => {
                    // params = param
                    params = { ...param, emergency_case: emergency_case, accidental_case: accidental_case, legal_case: legal_case, delivery_case: delivery_case };
                },
                (param: FieldErrors<IDefaultValue>) => {
                    isValidated = false;
                    const fieldError = Object.keys(param)[0] as unknown as IDefaultValue;
                    const eProperty = fieldError as unknown as keyof FieldErrors<IDefaultValue>;
                    toast.error(param[eProperty]?.message);
                }
            )();
            return { isValidated, params };
        },
        clearAll: async () => {
            reset({ ...defaultValue });
            setupdateProperties({
                isDisable: false,
                isCancel: false,
                isEditing: false,
            })
        }
    }));

    const fieldValidations = React.useCallback((flag: fieldType) => {
        const defaultReturn = undefined;

        switch (flag) {
            case 'CASE': {
                return columns?.tgl_btn_case?.column_visibility &&
                    columns?.tgl_btn_case?.column_validation_schema_name ?
                    {
                        ...allVs[columns?.tgl_btn_case?.column_validation_schema_name as 'vsCheckLength']
                            (columns?.tgl_btn_case?.column_display_name_1,
                                columns?.tgl_btn_case?.column_not_null)
                    }
                    : defaultReturn;
            }

            case 'DEPENDENT_TYPE': {
                return columns?.ddl_dependent_relation_type_id?.column_visibility &&
                    columns?.ddl_dependent_relation_type_id?.column_validation_schema_name ?
                    {
                        ...allVs[columns?.ddl_dependent_relation_type_id?.column_validation_schema_name as 'vsCheckLength']
                            (columns?.ddl_dependent_relation_type_id?.column_display_name_1,
                                columns?.ddl_dependent_relation_type_id?.column_not_null)
                    }
                    : defaultReturn;
            }

            case 'DEPENDENT_NAME': {
                return columns?.txt_dependent_name?.column_visibility &&
                    columns?.txt_dependent_name?.column_validation_schema_name ?
                    {
                        ...allVs[columns?.txt_dependent_name?.column_validation_schema_name as 'vsCheckLength']
                            (columns?.txt_dependent_name?.column_display_name_1,
                                columns?.txt_dependent_name?.column_not_null)
                    }
                    : defaultReturn;
            }
            case 'DEPENDENT': {
                return columns?.ddl_dependant_saluation_id?.column_visibility &&
                    columns?.ddl_dependant_saluation_id?.column_validation_schema_name ?
                    {
                        ...allVs[columns?.ddl_dependant_saluation_id?.column_validation_schema_name as 'vsCheckLength']
                            (columns?.ddl_dependant_saluation_id?.column_display_name_1,
                                columns?.ddl_dependant_saluation_id?.column_not_null)
                    }
                    : defaultReturn;
            }
            default: { defaultReturn; }
        }

    }, [columns]);



    return (
        <React.Fragment>
            {tab_additional_details?.tab_visibility && (
                <FormProvider {...formMethods}>
                    <LayoutSet1 sx={{ margin: 'unset', }} title={tab_additional_details?.tab_display_name_1}
                        toolbar={
                            <Stack about={"accordionToolbarContainer"}>
                                {(mAdditionalDetail?.status !== "Cancelled" && mAdditionalDetail?.status !== "Released") && (
                                    <UpdateButtonContainer
                                        handleOnSubheaderButtonClick={handleOnSubheaderButtonClick}
                                        id={Number(patient_encounter_id)}
                                        P_ButtonSet={{
                                            isUpdateVisible: true,
                                            isEditVisible: true,
                                            isCancelVisible: true,


                                            isUpdateLoading: addtionalloading,
                                            // isEditLoading: false,
                                            // isCancelLoading: false,
                                        }}
                                        is_Disable={segmentDisable}
                                        is_Valid={{
                                            valid: validProperties?.isValid,
                                            action: validProperties?.isAction
                                        }}
                                        ref={UpdateButtonRef}
                                    >

                                    </UpdateButtonContainer>)}
                            </Stack>
                        }>

                        <Grid container spacing={0.3}>

                            {columns?.tgl_btn_case && (
                                <Grid xs={12} sm={6} md={6} lg={6} >
                                    <ToggleButtonGroupRF
                                        color="primary"
                                        variant="outlined"
                                        name={"tgl_btn_case"}
                                        label={columns?.tgl_btn_case?.column_display_name_1}
                                        title={columns?.tgl_btn_case.column_tool_tip ?? undefined}
                                        rules={fieldValidations("CASE")}
                                        // isRequired={columns?.tgl_btn_case?.column_not_null}
                                        togglesx={{
                                            // display: "flex",
                                            // whiteSpace: "nowrap",
                                            // flex: "1 1 auto",
                                            "& .MuiButton-root": {
                                                flexGrow: 0.3,
                                                paddingInline: "0.3rem",
                                            },
                                        }}

                                        disabled={updateProperties?.isDisable}

                                    >{
                                            CASE?.data.map((x: { value: string, code: string, description: string }) => (
                                                <Button
                                                    title={x?.value}
                                                    size="sm"
                                                    key={x?.value}
                                                    value={x?.code}
                                                    sx={{
                                                        flexGrow: 1,
                                                    }}
                                                >
                                                    {x?.description}
                                                </Button>
                                            ))}
                                    </ToggleButtonGroupRF>

                                </Grid>
                            )}

                            {columns?.txt_dependent_name?.column_visibility && (
                                <Grid xs={12} sm={3} md={3} lg={3}
                                // sx={{ order: columns?.txt_dependent_name?.column_sequence_no }}
                                >
                                    <InputRF
                                        label={columns?.txt_dependent_name?.column_display_name_1}
                                        title={columns?.txt_dependent_name?.column_tool_tip ?? undefined}
                                        placeholder={columns?.txt_dependent_name?.column_place_holder ?? undefined}
                                        name="txt_dependent_name"
                                        rules={fieldValidations("DEPENDENT_NAME")}
                                        isRequired={columns?.txt_dependent_name?.column_not_null}
                                        autoComplete="off"
                                        disabled={updateProperties?.isDisable}
                                        startDecorator={
                                            <React.Fragment>
                                                {columns?.ddl_dependant_saluation_id?.column_visibility && (
                                                    <SelectRF
                                                        name="ddl_dependant_saluation_id"
                                                        variant="soft"
                                                        sx={{ ...inputStartDecorator1CSS }}
                                                        size="sm"
                                                        title={"Salutation"}
                                                        rules={fieldValidations("DEPENDENT")}
                                                        isRequired={columns?.ddl_dependant_saluation_id?.column_not_null}
                                                        // rules={fieldValidations("DEPENDENT_TYPE")}
                                                        placeholder={"dependant"}>
                                                        {!isSalutationLoading ? SalutationList?.data?.map((data: { salutation_id: number, salutation_value: string }) =>
                                                            <Option key={data.salutation_id} value={data.salutation_id}>{data.salutation_value}</Option>
                                                        ) : null}
                                                    </SelectRF>)}

                                            </React.Fragment>
                                        }
                                    ></InputRF>
                                </Grid>
                            )}
                            {columns?.ddl_dependent_relation_type_id?.column_visibility && (
                                <Grid xs={12} sm={3} md={3} lg={3}>
                                    <SelectRF
                                        label="Relation"
                                        name="ddl_dependent_relation_type_id"
                                        // variant="soft"
                                        disabled={updateProperties?.isDisable}
                                        sx={{ ...inputStartDecorator1CSS }}
                                        size="sm"
                                        title={columns?.ddl_dependent_relation_type_id?.column_tool_tip ?? undefined}
                                        rules={fieldValidations("DEPENDENT_TYPE")}
                                        isRequired={columns?.ddl_dependant_saluation_id?.column_not_null}
                                        placeholder={columns?.ddl_dependent_relation_type_id?.column_place_holder ?? undefined}>
                                        {
                                            !isrelationLoading && (relationGroupList.data) ? relationGroupList?.data.map((data: { value: String, description: String, quick_code_value_id: number }) =>
                                                <Option key={data.quick_code_value_id} value={data.value.toString()}>{data.description}</Option>
                                            ) : null
                                        }
                                    </SelectRF>

                                </Grid>
                            )}
                        </Grid>

                    </LayoutSet1>
                </FormProvider>
            )}
        </React.Fragment>
    );
};

export default React.memo(Hcs_patient_admission_additional_segment);
Hcs_patient_admission_additional_segment.displayName = "Hcs_patient_admission_additional_segment";