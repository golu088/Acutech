"use client ";
import * as React from "react";
import { FormProvider } from "react-hook-form";

// import { LayoutSet1 } from "@acutech_components/LayoutSet1";
// import { InputRF } from "@acutech_components/InputRF";
// import { containerSpacing2CSS } from "@acutech_appearance/spacingCSS";
import { useForm } from "react-hook-form";
import InputRF from "@acutech_lib/InputRF";
import { Grid } from "@mui/joy";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import { Height } from "@mui/icons-material";
import SwitchRF from '@acutech_lib/SwitchRF';
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import Stack from "@mui/joy/Stack";
import ButtonContainer from "@acutech_CONTAINTER/ButtonContainer";


export interface Isym_installation_details {
    txt_company_name: string;
}
const initValues: Isym_installation_details = {
    txt_company_name: "",
};
const Sym_install_company_setup_segment = () => {
    const formMethods = useForm<Isym_installation_details>({
        defaultValues: initValues,
    });

    return (
        <FormProvider {...formMethods}>
            <LayoutSet1
                title="Installation"
                sx={{ height: "auto", minHeight: 0 }}
            >
                <Grid container sx={containerSpacing2CSS} alignItems="center">
                    <Grid xs={12} sm={12} md={12}>
                        <InputRF name="txt_company_name" label="Company Name" />
                    </Grid>
                    <Grid xs={12} sm={4} md={3}>
                        <InputRF name="txt_installation_code" label="Installation Code" />
                    </Grid>
                    <Grid
                        xs={12}
                        sm={4}
                        md={3}
                        sx={{
                            display: "flex",
                            justifyContent: "flex-start",
                            alignItems: "flex-start",
                        }}
                    >
                        <Stack direction="column" sx={{ display: "flex" }}>
                            <FormLabelAT>Status</FormLabelAT>
                            <SwitchRF
                                size="sm"
                                name="swt_status"
                                startDecorator="Inactive"
                                endDecorator="Active"

                            />
                        </Stack>
                    </Grid>
                    <ButtonContainer
                        P_label={""}
                        P_ButtonSet={{
                            isSaveVisible: true,
                            isSaveLoading: false,
                        }} />

                </Grid>
            </LayoutSet1>
        </FormProvider >
    );
}
export default Sym_install_company_setup_segment;