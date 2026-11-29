'use client';
import * as React from "react";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { AutocompleteOption, Grid, Option, Stack } from "@mui/joy";
import SelectRF from "@acutech_lib/SelectRF";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import InputRF from "@acutech_lib/InputRF";
import SwitchRF from "@acutech_lib/SwitchRF";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import { toast } from "react-toastify";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import AutoCompleteRF from "@acutech_lib/AutoCompleteRF";
import { GetSalutationsEP } from "@acutech_WEP_GLOBAL/SYM/sym_salutatationsWEB/sym_salutatationsWEB";
import { useQuery } from "@tanstack/react-query";
import { GetUserTypeEP } from "@acutech_WEP_FORMS/SYM/sym_user_types/sym_user_typesWEB";
import { GetJobProfilesEP } from "@acutech_WEP_FORMS/SYM/sym_job_profiles_master/sym_job_profiles_masterWEB";
import { IJobProfile } from "@acutech_WEP_FORMS/SYM/sym_job_profiles_master/Isym_job_profiles_masterWEB";
import { vsCheckDate, vsCheckFirstName, vsCheckPassword, vsCheckSelect, vsTextFielderequired, vsUserName } from "@acutech_utils/validationSchema";
import { FormatDateTIME } from "@acutech_utils/appConstants";
import PasswordRF from "@acutech_lib/PasswordRF";

interface IProps {
    mUserDetails?: IUser;
    UserId?: Number;
    updateProperties: boolean
}
export interface IUser {
    user_id?: number | null;
    txt_first_name?: string | null;
    txt_last_name?: string | null;
    txt_user_name?: string | null;
    ddl_type_id?: number | null;
    txt_password?: string | null;
    txt_confirm_password?: string | null;
    dt_start_date?: Date | string | null;
    dt_end_date?: Date | string | null;
    swt_status?: boolean;
    act_profile?: IJobProfile[] | null;
    ddl_salutaion_id?: number | null
}
const initValues: IUser = {
    user_id: null,
    txt_first_name: '',
    txt_last_name: '',
    txt_user_name: '',
    ddl_type_id: null,
    txt_password: '',
    dt_start_date: null,
    dt_end_date: null,
    swt_status: true,
    act_profile: [],
    ddl_salutaion_id: null,
    txt_confirm_password: ''
}
const Sym_user_master_segment = (
    {
        ref,
        ...props
    }: IProps & {
        ref: React.RefObject<unknown>;
    }
) => {
    const formMethods = useForm({
        defaultValues: initValues
    });
    const {
        getValues,
        reset,
        handleSubmit,
        watch,
        setValue,
        setFocus,
        formState: { isValid: fromIsValid },
    } = formMethods;
    const { isLoading: isSalutationLoading, data: SalutationList } = useQuery({
        queryKey: ["salutation"],
        refetchOnWindowFocus: false,
        queryFn: async () => await GetSalutationsEP("general", true, 5, 1),
    });
    const wUserId = watch("user_id");

    const [CuserName, setCUserName] = React.useState<string>("");

    const { isLoading: istypeLoading, data: TypeList } = useQuery({
        queryKey: ["type"],
        refetchOnWindowFocus: false,
        queryFn: async () => await GetUserTypeEP("", true, 5, 1),
    });
    const { isLoading: isJobLoading, data: JobProfile } = useQuery({
        queryKey: ["Job"],
        refetchOnWindowFocus: false,
        queryFn: async () => await GetJobProfilesEP("", true, 5, 1),
    });

    React.useEffect(() => {
        if (props?.mUserDetails && JobProfile?.data) {
            const apiProfiles = JobProfile.data;

            const filteredProfiles =
                props.mUserDetails.act_profile?.filter((savedProfile) =>
                    apiProfiles.some(
                        (apiProfile: IJobProfile) =>
                            apiProfile.job_profile_master_id ===
                            savedProfile.job_profile_master_id
                    )
                ) ?? [];

            reset({
                ...props.mUserDetails,
                act_profile: filteredProfiles,
            });
        }
    }, [props?.mUserDetails, JobProfile?.data]);


    React.useImperativeHandle(ref, () => ({
        getData: async () => {
            let isValidated = true;
            var param = initValues;
            await handleSubmit(
                (param1: IUser) => {
                    param = {
                        ...param1,
                        dt_start_date: param1.dt_start_date ? FormatDateTIME(param1.dt_start_date) : null,
                        dt_end_date: param1.dt_end_date ? FormatDateTIME(param1.dt_end_date) : null,
                        txt_confirm_password: param1.txt_confirm_password
                    };
                },
                (param: FieldErrors<IUser>) => {
                    isValidated = false;
                    const fieldError = Object.keys(param)[0] as unknown as IUser;
                    const eProperty = fieldError as unknown as keyof FieldErrors<IUser>;
                    toast.error(param[eProperty]?.message);
                }
            )();
            return { isValidated, param };
        },
        clearAll: async () => {
            setFocus("ddl_salutaion_id")
            reset({ ...initValues });
        }

    }), []);

    const handleOnBlurUserName = async (e: React.FocusEvent<HTMLInputElement>) => {
        setCUserName(e.target.value);

    }
    return (
        <FormProvider {...formMethods}>
            <Grid container sx={{ ...containerSpacing2CSS }}>
                <Grid sm={1.4} xs={12} md={1.4} >
                    <SelectRF name="ddl_salutaion_id"
                        label={"Saluation"}
                        title={"Saluation"}
                        disabled={props?.updateProperties}
                    >
                        <Option value={null}>--Select--</Option>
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

                <Grid sm={3} xs={12} md={3} >
                    <InputRF
                        name="txt_first_name"
                        isRequired
                        label={"First Name"}
                        rules={{ ...vsCheckFirstName("First Name") }}
                        title={"First Name"}
                        disabled={props?.updateProperties}
                        autoComplete="off"
                    ></InputRF>
                </Grid>
                <Grid sm={3} xs={12} md={3} >
                    <InputRF
                        name="txt_last_name"
                        label={"Last Name"}
                        title={" Last Name"}
                        disabled={props?.updateProperties}
                        autoComplete="off"
                    ></InputRF>
                </Grid>

                <Grid sm={2.2} xs={12} md={2.2} >
                    <InputRF
                        name="txt_user_name"
                        label={"User Name"}
                        isRequired
                        title={"User Name"}
                        rules={{ ...vsUserName("User Name") }}
                        onBlur={handleOnBlurUserName}
                        disabled={Number(props?.UserId) > 0 ? true : false}
                        autoComplete="off"
                    ></InputRF>
                </Grid>


                <Grid sm={2.4} xs={12} md={2.4} >
                    <SelectRF name="ddl_type_id"
                        label={"Type"}
                        title={"Type"}
                        isRequired
                        rules={{ ...vsCheckSelect("Type") }}
                        disabled={props?.updateProperties}
                    >
                        <Option value={null} >--Select--</Option>


                        {!istypeLoading && TypeList.data
                            ? TypeList?.data.map((data: any) => (
                                <Option
                                    key={data.user_type_id}
                                    value={data.user_type_id}
                                >
                                    {data.description}
                                </Option>
                            ))
                            : null}
                    </SelectRF>
                </Grid>
                <Grid sm={12} xs={12} md={12} >
                    <AutoCompleteRF<IJobProfile>
                        filterSelectedOptions={true}
                        multiple
                        name="act_profile"
                        label="Profiles"
                        autoComplete="new-password"
                        disabled={props?.updateProperties}
                        apiFn={() => { }}
                        optionList={JobProfile?.data ? JobProfile?.data : []}
                        getOptionLabel={(option: IJobProfile) =>
                            `${option.job_profile_code}`
                        }
                        isOptionEqualToValue={(
                            option: IJobProfile,
                            value: IJobProfile
                        ) => option.job_profile_code === value.job_profile_code}
                        renderOption={(propss: Omit<React.HTMLAttributes<HTMLLIElement>, 'color'>, option: IJobProfile) => (
                            <AutocompleteOption {...propss} key={option.job_profile_master_id}>
                                {option.job_profile_code}
                            </AutocompleteOption>
                        )}
                        defaultValue={null}
                    ></AutoCompleteRF>
                </Grid>
                <Grid sm={2.4} xs={12} md={2.4} >


                    <PasswordRF name="txt_password"
                        label={"Password"}
                        title={"Password"}
                        type="password"
                        username={CuserName}
                        autoComplete="new-password"
                        isRequired={wUserId === 0 ? true : false}

                        showPasswordMeter={true}
                        rules={{ ...vsCheckPassword("Confirm Password", '', '', '', wUserId === 0 ? true : false) }}
                        disabled={props?.updateProperties}
                    ></PasswordRF>
                </Grid>
                <Grid sm={2.4} xs={12} md={2.4} >
                    <InputRF name="txt_confirm_password"
                        label={"Confirm Password"}
                        title={"Confirm Password"}
                        type="password"
                        autoComplete="new-password"
                        isRequired={wUserId === 0 ? true : false}

                        rules={{
                            ...vsTextFielderequired("Confirm Password", wUserId === 0 ? true : false),
                            validate: (value) => {
                                const password = watch("txt_password");
                                return password === value || "Passwords do not match";
                            }
                        }}
                        disabled={props?.updateProperties}
                    ></InputRF>
                </Grid>
                <Grid sm={2.4} xs={12} md={2.4} >
                    <DatePickerRF name="dt_start_date"
                        label={"Start Date"}
                        title={"Start Date"}
                        isRequired
                        rules={{ ...vsCheckDate("Start Date") }}
                        disabled={props?.updateProperties}

                    ></DatePickerRF>
                </Grid>
                <Grid sm={2.4} xs={12} md={2.4} >
                    <DatePickerRF name="dt_end_date"
                        label={"End Date"}
                        title={"End Date"}
                        disabled={props?.updateProperties}
                    ></DatePickerRF>
                </Grid>


                <Grid sm={2.4} xs={12} md={2.4} >
                    <Stack direction={"column"} sx={{ display: "flex" }} >
                        <FormLabelAT>{"Status"}</FormLabelAT>
                        <SwitchRF
                            title={"Status"}
                            sx={{ display: "flex", alignSelf: "start" }}
                            size="sm"
                            name="swt_status"
                            startDecorator="Inactive"
                            endDecorator="Active"
                            disabled={props?.updateProperties}
                        />
                    </Stack>
                </Grid>
            </Grid>

        </FormProvider >

    );
};

export default React.memo(Sym_user_master_segment);
Sym_user_master_segment.displayName = "Sym_user_master_segment"
