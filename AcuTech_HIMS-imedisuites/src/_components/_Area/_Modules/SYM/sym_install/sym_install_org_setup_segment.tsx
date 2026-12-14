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
import TextAreaRF from "@acutech_lib/TextAreaRF";
import SelectRF from "@acutech_lib/SelectRF";

export interface Isym_installation_details {
    txt_company_name: string;
}
const initValues: Isym_installation_details = {
    txt_company_name: "",
};
const Sym_install_org_setup_segment = () => {
    const formMethods = useForm<Isym_installation_details>({
        defaultValues: initValues,
    });

    return (
        <FormProvider {...formMethods}>
            <LayoutSet1
                title="Organization"
                sx={{ height: "auto", minHeight: 0 }}
            >
                <Grid container sx={containerSpacing2CSS} alignItems="center">
                    <Grid xs={12} sm={4} md={3}>
                        <InputRF name="txt_org_code" label="Organization Code" />
                    </Grid>
                    <Grid xs={12} sm={4} md={3}>
                        <InputRF name="txt_org_name" label="Organization Name" />
                    </Grid>
                    <Grid xs={12} sm={4} md={3}>
                        <InputRF name="txt_org_Displayname" label="Organization Display Name" />
                    </Grid>
                    <Grid xs={12} sm={4} md={3}>
                        <InputRF name="txt_remarks" label="Remarks" />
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
                            <FormLabelAT>Primary</FormLabelAT>
                            <SwitchRF
                                size="sm"
                                name="swt_status"
                                startDecorator="Inactive"
                                endDecorator="Active"

                            />
                        </Stack>
                    </Grid>
                    <Grid xs={12} sm={4} md={3}>
                        <TextAreaRF name="txt_description" label="Description" />
                    </Grid>
                    <Grid xs={12} sm={4} md={3}>
                        <SelectRF name="ddl_type" label="Type" />
                    </Grid>
                    <Grid xs={12} sm={4} md={3}>
                        <InputRF name="text_HRF_id" label="HRF ID" />
                    </Grid>
                    <Grid xs={12} sm={4} md={3}>
                        <InputRF name="txt_print_org_code" label="Print Organization Code" />
                    </Grid>
                    <Grid xs={12} sm={4} md={3}>
                        <InputRF name="txt_part_code" label="Participant Code" />
                    </Grid>
                </Grid>
            </LayoutSet1>
        </FormProvider >
    );
}
export default Sym_install_org_setup_segment;