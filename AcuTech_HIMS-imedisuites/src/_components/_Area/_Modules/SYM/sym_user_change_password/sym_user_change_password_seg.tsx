"use client";

import * as React from "react";
import Box from "@mui/joy/Box";
import Stack from "@mui/joy/Stack";
import Typography from "@mui/joy/Typography";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";

import InputRF from "@acutech_lib/InputRF";
import PasswordRF from "@acutech_lib/PasswordRF";
import { vsCheckPassword, vsTextFielderequired } from "@acutech_utils/validationSchema";
import { toastAT } from "@acutech_lib/ToastAT";
import { IChangePasswordPayload } from "./sym_user_change_password_sec";


export interface Sym_user_change_password_segRef {
    getData: () => Promise<{
        isValidated: boolean;
        params: {
            old_password: string;
            new_password: string;
            confirm_password: string;
        };
    }>;
    clearAll: () => void;
}

interface Sym_user_change_password_segProps {
    user_name?: string;
    full_name?: string;
    isSubmitting?: boolean;
}



const Sym_user_change_password_seg = React.forwardRef<
    Sym_user_change_password_segRef,
    Sym_user_change_password_segProps
>(({ user_name, full_name, isSubmitting: isSubmittingFromProps }, ref) => {
    const formMethods = useForm({
        defaultValues: {
            old_password: "",
            new_password: "",
            confirm_password: "",
        },
        mode: "onChange",
    });

    const {
        watch,
        reset,
        getValues,
        handleSubmit,
        formState: { isSubmitting: isSubmittingFromForm },
    } = formMethods;



    const wNew = watch("new_password");

    React.useImperativeHandle(ref, () => ({
        getData: async () => {
            let isValidated = true;
            let params = getValues();

            await handleSubmit(
                (param1) => {
                    params = {
                        ...param1,
                        old_password: param1.old_password ?? "",
                        new_password: param1.new_password ?? "",
                        confirm_password: param1.confirm_password ?? "",
                    };
                },
                (param: FieldErrors<IChangePasswordPayload>) => {
                    isValidated = false;
                    const fieldError = Object.keys(param)[0] as unknown as IChangePasswordPayload;
                    const eProperty = fieldError as unknown as keyof FieldErrors<IChangePasswordPayload>;
                    toastAT.error(param[eProperty]?.message ?? "Validation error");

                }
            )();

            return { isValidated, params };
        },

        clearAll: () => {
            reset({
                old_password: "",
                new_password: "",
                confirm_password: "",
            });

        },
    }));

    return (
        <FormProvider {...formMethods}>
            <Box sx={{ p: 2 }}>
                <Stack spacing={1.25}>
                    <Stack direction="row" spacing={2} sx={{ flexWrap: "wrap" }}>
                        <Typography level="body-sm" sx={{ color: "text.secondary" }}>
                            User Name: <b>{user_name ?? ""}</b>
                        </Typography>
                        <Typography level="body-sm" sx={{ color: "text.secondary" }}>
                            Full Name: <b>{full_name ?? ""}</b>
                        </Typography>
                    </Stack>

                    <Box>
                        <PasswordRF
                            name="old_password"
                            label="Old Password"
                            title="Old Password"
                            type="password"
                            isRequired
                            showPasswordMeter={false}
                            username={""}
                            disabled={isSubmittingFromProps ?? isSubmittingFromForm}

                            rules={{ ...vsCheckPassword("Old Password", '', '', '', true) }}

                        />
                    </Box>



                    <Box>
                        <PasswordRF
                            name="new_password"
                            label="New Password"
                            title="New Password"
                            type="password"
                            isRequired
                            showPasswordMeter={true}
                            username={""}
                            disabled={isSubmittingFromProps ?? isSubmittingFromForm}
                            rules={{ ...vsCheckPassword("New Password", '', '', '', true) }}


                        />
                    </Box>


                    <Box>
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
                            disabled={isSubmittingFromProps ?? isSubmittingFromForm}

                        />

                    </Box>

                </Stack>
            </Box>
        </FormProvider>
    );
});

Sym_user_change_password_seg.displayName = "sym_user_change_password_seg";

export default React.memo(Sym_user_change_password_seg);