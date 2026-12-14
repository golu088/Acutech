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
const Sym_install_location_setup_segment = () => {
    const formMethods = useForm<Isym_installation_details>({
        defaultValues: initValues,
    });

    return (
        <FormProvider {...formMethods}>
            <LayoutSet1
                title="Location"
                sx={{ height: "auto", minHeight: 0 }}
            >
                <Grid container sx={containerSpacing2CSS} alignItems="center">
                    <Grid xs={12} sm={4} md={3}>
                        <InputRF name="txt_Location_code" label="Location Code" />
                    </Grid>
                    <Grid xs={12} sm={4} md={3}>
                        <InputRF name="txt_location_name" label="Location Name" />
                    </Grid>
                    <Grid xs={12} sm={4} md={3}>
                        <InputRF name="txt_loc_Des" label="Location Description" />
                    </Grid>
                    <Grid xs={12} sm={4} md={3}>
                        <InputRF name="txt_address_1" label="Address 1" />
                    </Grid>
                    <Grid xs={12} sm={4} md={3}>
                        <InputRF name="txt_address_2" label="Address 2" />
                    </Grid><Grid xs={12} sm={4} md={3}>
                        <InputRF name="txt_address_3" label="Address 3" />
                    </Grid><Grid xs={12} sm={4} md={3}>
                        <InputRF name="txt_address_4" label="Address 4" />
                    </Grid>
                    <Grid xs={12} sm={4} md={3}>
                        <InputRF name="txt_country" label="Country" />
                    </Grid>
                    <Grid xs={12} sm={4} md={3}>
                        <InputRF name="txt_state" label="State" />
                    </Grid>
                    <Grid xs={12} sm={4} md={3}>
                        <InputRF name="txt_district" label="District" />
                    </Grid>
                    <Grid xs={12} sm={4} md={3}>
                        <InputRF name="txt_city" label="City" />
                    </Grid>
                    <Grid xs={12} sm={4} md={3}>
                        <InputRF name="txt_pincode" label="Pincode" />
                    </Grid>
                    <Grid xs={12} sm={4} md={3}>
                        <InputRF name="txt_weburl" label="Website URL" />
                    </Grid>
                    <Grid xs={12} sm={4} md={3}>
                        <InputRF name="txt_email" label="Email" />
                    </Grid>
                    <Grid xs={12} sm={4} md={3}>
                        <InputRF name="txt_phone_no" label="Phone Number" />
                    </Grid>
                    <Grid xs={12} sm={4} md={3}>
                        <InputRF name="txt_gst" label="GST NO" />
                    </Grid>
                    <Grid xs={12} sm={4} md={3}>
                        <InputRF name="txt_dl_no" label="Driving License Number" />
                    </Grid>
                    <Grid xs={12} sm={4} md={3}>
                        <InputRF name="txt_cin_no" label="CIN Number" />
                    </Grid>
                    <Grid xs={12} sm={4} md={3}>
                        <InputRF name="txt_rohini_id" label="Rohini ID" />
                    </Grid>
                    <Grid xs={12} sm={4} md={3}>
                        <InputRF name="txt_long" label="Longitude" />
                    </Grid>
                    <Grid xs={12} sm={4} md={3}>
                        <InputRF name="txt_lati" label="Latitude" />
                    </Grid>
                    <Grid xs={12} sm={4} md={3}>
                        <InputRF name="txt_service_area_no" label="Service Area Number" />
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
                            <FormLabelAT>status</FormLabelAT>
                            <SwitchRF
                                size="sm"
                                name="swt_status"
                                startDecorator="Inactive"
                                endDecorator="Active"

                            />
                        </Stack>
                    </Grid>
                    <Grid xs={12} sm={4} md={3}>
                        <TextAreaRF name="txt_country_code" label="country code" />
                    </Grid>
                    <Grid xs={12} sm={4} md={3}>
                        <SelectRF name="area_code" label="Area_code" />
                    </Grid>

                    <Grid xs={12} sm={4} md={3}>
                        <InputRF name="text_time_zone" label="Time Zone" />
                    </Grid>
                    <Grid xs={12} sm={4} md={3}>
                        <InputRF name="txt_report_footer_content" label="Report Footer Content" />
                    </Grid>
                    <Grid xs={12} sm={4} md={3}>
                        <InputRF name="txt_pathology_footer" label="Pathology Footer" />
                    </Grid>
                    <Grid xs={12} sm={4} md={3}>
                        <InputRF name="txt_x_ray_footer" label="X-Ray Footer" />
                    </Grid>
                    <Grid xs={12} sm={4} md={3}>
                        <InputRF name="txt_ultra_sound_footer" label="Ultra Sound Footer" />
                    </Grid>
                    <Grid xs={12} sm={4} md={3}>
                        <InputRF name="txt_echo_footer" label="Echo Footer" />
                    </Grid>
                    <Grid xs={12} sm={4} md={3}>
                        <InputRF name="txt_ct_scan_footer" label="CT Scan Footer" />
                    </Grid>
                    <Grid xs={12} sm={4} md={3}>
                        <InputRF name="txt_mri_footer" label="MRI Footer" />
                    </Grid>
                    <Grid xs={12} sm={4} md={3}>
                        <InputRF name="txt_discharge_footer" label="Discharge summary report Footer" />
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
                            <FormLabelAT>primary</FormLabelAT>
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
                            isPrintVisible: true,
                            isPrintLoading: false,
                        }} />

                </Grid>
            </LayoutSet1>
        </FormProvider >
    );
}
export default Sym_install_location_setup_segment;