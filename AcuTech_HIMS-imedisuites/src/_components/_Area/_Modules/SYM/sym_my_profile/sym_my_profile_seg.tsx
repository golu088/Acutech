"use client";
import * as React from "react";
import { Grid, Stack, Tooltip } from "@mui/joy";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import InputRF from "@acutech_lib/InputRF";
import SwitchRF from "@acutech_lib/SwitchRF";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import { vsTextFielderequired } from "@acutech_utils/validationSchema";

export interface ISymMyProfileData {
    user_name: string;
    full_name: string;
    email: string;
    mobile: string;
    swt_show_master_in_menu: boolean;
}

export interface ISymMyProfileSegRef {
    getData: () => Promise<{
        isValidated: boolean;
        params: ISymMyProfileData;
    }>;
    clearAll: () => void;
}

interface ISymMyProfileSegProps {
    user_name?: string;
    full_name?: string;
    email?: string;
    mobile?: string;
}

const defaultValues: ISymMyProfileData = {
    user_name: "",
    full_name: "",
    email: "",
    mobile: "",
    swt_show_master_in_menu: false,
};

const Sym_my_profile_seg = React.forwardRef<
    ISymMyProfileSegRef,
    ISymMyProfileSegProps
>(({ user_name, full_name }, ref) => {
    console.log("Sym_my_profile_seg", user_name, full_name);
    const formMethods = useForm<ISymMyProfileData>({
        defaultValues: {
            ...defaultValues,
            user_name: user_name ?? "",
            full_name: full_name ?? "",

        },
        mode: "onChange",
    });

    const {
        getValues,
        handleSubmit,
        reset,
    } = formMethods;
    React.useEffect(() => {
        reset({
            ...defaultValues,
            user_name: user_name ?? "",
            full_name: full_name ?? "",

        });
    }, [user_name]);
    React.useImperativeHandle(ref, () => ({
        getData: async () => {
            let isValidated = true;
            let params = getValues();

            await handleSubmit(
                (param1) => {
                    params = { ...param1 };
                },
                (param: FieldErrors<ISymMyProfileData>) => {
                    isValidated = false;
                    const fieldError = Object.keys(param)[0] as unknown as ISymMyProfileData;
                    const eProperty = fieldError as unknown as keyof FieldErrors<ISymMyProfileData>;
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
            <Grid container sx={{ ...containerSpacing2CSS }} spacing={2}>
                <Grid xs={12} sm={6} md={4}>
                    <InputRF
                        disabled
                        name="user_name"
                        label="User Name"
                        isRequired
                        rules={{ ...vsTextFielderequired("User Name", true) }}
                        autoComplete="off"
                    />
                </Grid>
                <Grid xs={12} sm={6} md={4}>
                    <InputRF disabled
                        name="full_name"
                        label="Full Name"
                        isRequired
                        rules={{ ...vsTextFielderequired("Full Name", true) }}
                        autoComplete="off"
                    />
                </Grid>


            </Grid>
        </FormProvider>
    );
});

Sym_my_profile_seg.displayName = "Sym_my_profile_seg";

export default React.memo(Sym_my_profile_seg);
