"use client";
import * as React from "react";
import { Box, Grid, Stack } from "@mui/joy";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import PasswordRF from "@acutech_lib/PasswordRF";
import InputRF from "@acutech_lib/InputRF";
import { vsCheckPassword, vsTextFielderequired } from "@acutech_utils/validationSchema";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";

export interface ISymMyProfileAccountData {
    old_password: string;
    new_password: string;
    confirm_password: string;
}

export interface ISymMyProfileAccountTabSegRef {
    getData: () => Promise<{
        isValidated: boolean;
        params: ISymMyProfileAccountData;
    }>;
    clearAll: () => void;
}

interface ISymMyProfileAccountTabSegProps {
    user_name?: string;
    full_name?: string;
    isSubmitting?: boolean;
}

const defaultValues: ISymMyProfileAccountData = {
    old_password: "",
    new_password: "",
    confirm_password: "",
};

const Sym_my_profile_account_tab_seg = React.forwardRef<
    ISymMyProfileAccountTabSegRef,
    ISymMyProfileAccountTabSegProps
>(({ user_name, full_name, isSubmitting }, ref) => {
    const formMethods = useForm<ISymMyProfileAccountData>({
        defaultValues: { ...defaultValues },
        mode: "onChange",
    });

    const {
        watch,
        getValues,
        handleSubmit,
        reset,
        formState: { isSubmitting: isSubmittingFromForm },
    } = formMethods;

    const wNew = watch("new_password");

    React.useImperativeHandle(ref, () => ({
        getData: async () => {
            let isValidated = true;
            let params = getValues();

            await handleSubmit(
                (param1) => {
                    params = { ...param1 };
                },
                (param: FieldErrors<ISymMyProfileAccountData>) => {
                    isValidated = false;
                    const fieldError = Object.keys(param)[0] as unknown as ISymMyProfileAccountData;
                    const eProperty = fieldError as unknown as keyof FieldErrors<ISymMyProfileAccountData>;
                }
            )();

            return { isValidated, params };
        },
        clearAll: () => {
            reset({ ...defaultValues });
        },
    }));

    return (
        <FormProvider {...formMethods}>
            <Box sx={{ p: 0 }}>
                <Grid container sx={{ ...containerSpacing2CSS }} >


                    <Grid xs={12} sm={6} md={4}>
                        <PasswordRF
                            name="old_password"
                            label="Old Password"
                            title="Old Password"
                            type="password"
                            isRequired
                            showPasswordMeter={false}
                            username={""}
                            disabled={isSubmitting ?? isSubmittingFromForm}
                            rules={{ ...vsCheckPassword("Old Password", "", "", "", true) }}
                        />

                    </Grid>

                    <Grid xs={12} sm={6} md={4}>
                        <PasswordRF
                            name="new_password"
                            label="New Password"
                            title="New Password"
                            type="password"
                            isRequired
                            showPasswordMeter={true}
                            username={""}
                            disabled={isSubmitting ?? isSubmittingFromForm}
                            rules={{ ...vsCheckPassword("New Password", "", "", "", true) }}
                        />
                    </Grid>


                    <Grid xs={12} sm={6} md={4}>

                        <InputRF
                            name="confirm_password"
                            label="Confirm Password"
                            title="Confirm Password"
                            type="password"
                            isRequired
                            rules={{
                                ...vsTextFielderequired("Confirm Password", true),
                                validate: (value) => {
                                    return (wNew ?? "") === value || "Passwords do not match";
                                },
                            }}
                            disabled={isSubmitting ?? isSubmittingFromForm}
                        />
                    </Grid>


                </Grid>
            </Box>
        </FormProvider>
    );
});

Sym_my_profile_account_tab_seg.displayName = "Sym_my_profile_account_tab_seg";

export default React.memo(Sym_my_profile_account_tab_seg);
