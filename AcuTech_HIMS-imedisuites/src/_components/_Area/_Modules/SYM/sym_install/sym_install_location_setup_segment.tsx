"use client ";
import * as React from "react";
import { FormProvider } from "react-hook-form";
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
import type { ISymInstallationFormTabs, ISymInstallationTabDetails } from "./Isym_install_form";
import type { ISymLocationDetails } from "./Isym_install_form";
import * as allVs from "@acutech_utils/validationSchema";


interface Iprops {
    tab_location: ISymInstallationTabDetails | undefined;
}

type IValidationFlag =
    "TXT_LOCATION_NAME" |
    "TXT_LOCATION_CODE" |
    "TXT_LOC_DES" |
    "TXT_ADDRESS_1" |
    "TXT_ADDRESS_2" |
    "TXT_ADDRESS_3" |
    "TXT_ADDRESS_4" |
    "TXT_COUNTRY" |
    "TXT_STATE" |
    "TXT_DISTRICT" |
    "TXT_CITY" |
    "TXT_PINCODE" |
    "TXT_WEBURL" |
    "TXT_EMAIL" |
    "TXT_PHONE_NO" |
    "TXT_GST" |
    "TXT_DL_NO" |
    "TXT_CIN_NO" |
    "TXT_ROHINI_ID" |
    "TXT_LONG" |
    "TXT_LATI" |
    "TXT_COUNTRY_CODE" |
    "TXT_AREA_CODE" |
    "TXT_TIME_ZONE" |
    "TXT_REPORT_FOOTER_CONTENT" |
    "TXT_PATHOLOGY_FOOTER" |
    "TXT_X_RAY_FOOTER" |
    "TXT_ULTRA_SOUND_FOOTER" |
    "TXT_ECHO_FOOTER" |
    "TXT_CT_SCAN_FOOTER" |
    "TXT_MRI_FOOTER" |
    "TXT_DISCHARGE_FOOTER" |
    "TXT_SERVICE_AREA_NO";



const initValues: ISymLocationDetails = {
    txt_location_name: "",
    txt_location_code: "",
    txt_loc_Des: " ",
    txt_address_1: " ",
    txt_address_2: " ",
    txt_address_3: " ",
    txt_address_4: " ",
    txt_country: " ",
    txt_state: " ",
    txt_district: " ",
    txt_city: " ",
    txt_pincode: " ",
    txt_weburl: " ",
    txt_email: " ",
    txt_phone_no: " ",
    txt_gst: " ",
    txt_dl_no: "  ",
    txt_cin_no: " ",
    txt_rohini_id: " ",
    txt_long: " ",
    txt_lati: " ",
    txt_country_code: " ",
    txt_area_code: " ",
    txt_time_zone: " ",
    txt_report_footer_content: " ",
    txt_pathology_footer: " ",
    txt_x_ray_footer: " ",
    txt_ultra_sound_footer: " ",
    txt_echo_footer: " ",
    txt_ct_scan_footer: " ",
    txt_mri_footer: " ",
    txt_discharge_footer: " ",
    txt_service_area_no: " "
};

const Sym_install_location_setup_segment = (props: Iprops) => {
    const columns = props?.tab_location?.columns;
    const formMethods = useForm<ISymLocationDetails>({
        defaultValues: initValues,
    });
    const { reset } = formMethods;
    React.useEffect(() => {
        reset({
            ...initValues,
        });
    }, [reset]);

    const fieldValidations = React.useCallback(
        (flag: IValidationFlag) => {
            const defaultReturn = undefined;
            switch (flag) {
                case "TXT_LOCATION_CODE":
                    return columns?.txt_location_code?.column_visibility &&
                        columns?.txt_location_code?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.txt_location_code
                                    ?.column_validation_schema_name as "vsTextFielderequired"
                            ](
                                columns?.txt_location_code?.column_display_name_1,
                                columns?.txt_location_code?.column_not_null
                            ),
                        }
                        : defaultReturn;

                case "TXT_LOCATION_NAME":
                    return columns?.txt_location_name?.column_visibility &&
                        columns?.txt_location_name?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.txt_location_name
                                    ?.column_validation_schema_name as "vsTextFielderequired"
                            ](
                                columns?.txt_location_name?.column_display_name_1,
                                columns?.txt_location_name?.column_not_null
                            ),
                        }
                        : defaultReturn;


                case "TXT_LOC_DES":
                    return columns?.txt_loc_Des?.column_visibility &&
                        columns?.txt_loc_Des?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.txt_loc_Des
                                    ?.column_validation_schema_name as "vsTextFielderequired"
                            ](
                                columns?.txt_loc_Des?.column_display_name_1,
                                columns?.txt_loc_Des?.column_not_null
                            ),
                        }
                        : defaultReturn;

                case "TXT_ADDRESS_1":
                    return columns?.txt_address_1?.column_visibility &&
                        columns?.txt_address_1?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.txt_address_1
                                    ?.column_validation_schema_name as "vsTextFielderequired"
                            ](
                                columns?.txt_address_1?.column_display_name_1,
                                columns?.txt_address_1?.column_not_null
                            ),
                        }
                        : defaultReturn;
                case "TXT_ADDRESS_2":
                    return columns?.txt_address_2?.column_visibility &&
                        columns?.txt_address_2?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.txt_address_2
                                    ?.column_validation_schema_name as "vsTextFielderequired"
                            ](
                                columns?.txt_address_2?.column_display_name_1,
                                columns?.txt_address_2?.column_not_null
                            ),
                        }
                        : defaultReturn;
                case "TXT_ADDRESS_3":
                    return columns?.txt_address_3?.column_visibility &&
                        columns?.txt_address_3?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.txt_address_3
                                    ?.column_validation_schema_name as "vsTextFielderequired"
                            ](
                                columns?.txt_address_3?.column_display_name_1,
                                columns?.txt_address_3?.column_not_null
                            ),
                        }
                        : defaultReturn;

                case "TXT_ADDRESS_4":
                    return columns?.txt_address_4?.column_visibility &&
                        columns?.txt_address_4?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.txt_address_4
                                    ?.column_validation_schema_name as "vsTextFielderequired"
                            ](
                                columns?.txt_address_4?.column_display_name_1,
                                columns?.txt_address_4?.column_not_null
                            ),
                        }
                        : defaultReturn;
                case "TXT_COUNTRY":
                    return columns?.txt_country?.column_visibility &&
                        columns?.txt_country?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.txt_country
                                    ?.column_validation_schema_name as "vsTextFielderequired"
                            ](
                                columns?.txt_country?.column_display_name_1,
                                columns?.txt_country?.column_not_null
                            ),
                        }
                        : defaultReturn;
                case "TXT_STATE":
                    return columns?.txt_state?.column_visibility &&
                        columns?.txt_state?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.txt_state
                                    ?.column_validation_schema_name as "vsTextFielderequired"
                            ](
                                columns?.txt_state?.column_display_name_1,
                                columns?.txt_state?.column_not_null
                            ),
                        }
                        : defaultReturn;
                case "TXT_DISTRICT":
                    return columns?.txt_district?.column_visibility &&
                        columns?.txt_district?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.txt_district
                                    ?.column_validation_schema_name as "vsTextFielderequired"
                            ](
                                columns?.txt_district?.column_display_name_1,
                                columns?.txt_district?.column_not_null
                            ),
                        }
                        : defaultReturn;
                case "TXT_CITY":
                    return columns?.txt_city?.column_visibility &&
                        columns?.txt_city?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.txt_city
                                    ?.column_validation_schema_name as "vsTextFielderequired"
                            ](
                                columns?.txt_city?.column_display_name_1,
                                columns?.txt_city?.column_not_null
                            ),
                        }
                        : defaultReturn;
                case "TXT_PINCODE":
                    return columns?.txt_pincode?.column_visibility &&
                        columns?.txt_pincode?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.txt_pincode
                                    ?.column_validation_schema_name as "vsTextFielderequired"
                            ](
                                columns?.txt_pincode?.column_display_name_1,
                                columns?.txt_pincode?.column_not_null
                            ),
                        }
                        : defaultReturn;
                case "TXT_WEBURL":
                    return columns?.txt_weburl?.column_visibility &&
                        columns?.txt_weburl?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.txt_weburl
                                    ?.column_validation_schema_name as "vsTextFielderequired"
                            ](
                                columns?.txt_weburl?.column_display_name_1,
                                columns?.txt_weburl?.column_not_null
                            ),
                        }
                        : defaultReturn;
                case "TXT_EMAIL":
                    return columns?.txt_email?.column_visibility &&
                        columns?.txt_email?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.txt_email
                                    ?.column_validation_schema_name as "vsTextFielderequired"
                            ](
                                columns?.txt_email?.column_display_name_1,
                                columns?.txt_email?.column_not_null
                            ),
                        }
                        : defaultReturn;
                case "TXT_PHONE_NO":
                    return columns?.txt_phone_no?.column_visibility &&
                        columns?.txt_phone_no?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.txt_phone_no
                                    ?.column_validation_schema_name as "vsTextFielderequired"
                            ](
                                columns?.txt_phone_no?.column_display_name_1,
                                columns?.txt_phone_no?.column_not_null
                            ),
                        }
                        : defaultReturn;
                case "TXT_GST":
                    return columns?.txt_gst?.column_visibility &&
                        columns?.txt_gst?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.txt_gst
                                    ?.column_validation_schema_name as "vsTextFielderequired"
                            ](
                                columns?.txt_gst?.column_display_name_1,
                                columns?.txt_gst?.column_not_null
                            ),
                        }
                        : defaultReturn;
                case "TXT_DL_NO":
                    return columns?.txt_dl_no?.column_visibility &&
                        columns?.txt_dl_no?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.txt_dl_no
                                    ?.column_validation_schema_name as "vsTextFielderequired"
                            ](
                                columns?.txt_dl_no?.column_display_name_1,
                                columns?.txt_dl_no?.column_not_null
                            ),
                        }
                        : defaultReturn;
                case "TXT_CIN_NO":
                    return columns?.txt_cin_no?.column_visibility &&
                        columns?.txt_cin_no?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.txt_cin_no
                                    ?.column_validation_schema_name as "vsTextFielderequired"
                            ](
                                columns?.txt_cin_no?.column_display_name_1,
                                columns?.txt_cin_no?.column_not_null
                            ),
                        }
                        : defaultReturn;
                case "TXT_ROHINI_ID":
                    return columns?.txt_rohini_id?.column_visibility &&
                        columns?.txt_rohini_id?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.txt_rohini_id
                                    ?.column_validation_schema_name as "vsTextFielderequired"
                            ](
                                columns?.txt_rohini_id?.column_display_name_1,
                                columns?.txt_rohini_id?.column_not_null
                            ),
                        }
                        : defaultReturn;
                case "TXT_LONG":
                    return columns?.txt_long?.column_visibility &&
                        columns?.txt_long?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.txt_long
                                    ?.column_validation_schema_name as "vsTextFielderequired"
                            ](
                                columns?.txt_long?.column_display_name_1,
                                columns?.txt_long?.column_not_null
                            ),
                        }
                        : defaultReturn;
                case "TXT_LATI":
                    return columns?.txt_lati?.column_visibility &&
                        columns?.txt_lati?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.txt_lati
                                    ?.column_validation_schema_name as "vsTextFielderequired"
                            ](
                                columns?.txt_lati?.column_display_name_1,
                                columns?.txt_lati?.column_not_null
                            ),
                        }
                        : defaultReturn;


                default:
                    return defaultReturn;
            }
        }, [columns]);


    return (
        <FormProvider {...formMethods}>
            <LayoutSet1
                title="Location"
                sx={{ height: "auto", minHeight: 0 }}
            >
                <Grid container sx={containerSpacing2CSS} alignItems="center">
                    <Grid xs={12} sm={4} md={3}>
                        <InputRF name="txt_location_code"
                            label={columns?.txt_location_code?.column_display_name_1 ?? "Location Code"}
                            isRequired={columns?.txt_location_code?.column_not_null}
                            title={columns?.txt_location_code?.column_tool_tip ?? undefined}
                            rules={fieldValidations("TXT_LOCATION_CODE")}
                            transformType={columns?.txt_location_code?.text_transformation} />
                    </Grid>
                    <Grid xs={12} sm={4} md={3}>
                        <InputRF name="txt_location_name"
                            label={columns?.txt_location_name?.column_display_name_1 ?? "Location Name"}
                            isRequired={columns?.txt_location_name?.column_not_null}
                            title={columns?.txt_location_name?.column_tool_tip ?? undefined}
                            rules={fieldValidations("TXT_LOCATION_NAME")}
                            transformType={columns?.txt_location_name?.text_transformation} />
                    </Grid>
                    <Grid xs={12} sm={4} md={3}>
                        <TextAreaRF name="txt_loc_Des"
                            label={columns?.txt_loc_Des?.column_display_name_1 ?? "Location Description"}
                            isRequired={columns?.txt_loc_Des?.column_not_null}
                            title={columns?.txt_loc_Des?.column_tool_tip ?? undefined}
                            rules={fieldValidations("TXT_LOC_DES")}
                        // transformType={columns?.txt_loc_Des?.text_transformation}
                        />
                    </Grid>
                    <Grid xs={12} sm={4} md={3}>
                        <InputRF name="txt_address_1"
                            label={columns?.txt_address_1?.column_display_name_1 ?? "Address 1"}
                            isRequired={columns?.txt_address_1?.column_not_null}
                            title={columns?.txt_address_1?.column_tool_tip ?? undefined}
                            rules={fieldValidations("TXT_ADDRESS_1")}
                            transformType={columns?.txt_address_1?.text_transformation} />
                    </Grid>
                    <Grid xs={12} sm={4} md={3}>
                        <InputRF name="txt_address_2"
                            label={columns?.txt_address_2?.column_display_name_1 ?? "Address 2"}
                            isRequired={columns?.txt_address_2?.column_not_null}
                            title={columns?.txt_address_2?.column_tool_tip ?? undefined}
                            rules={fieldValidations("TXT_ADDRESS_2")}
                            transformType={columns?.txt_address_2?.text_transformation} />
                    </Grid><Grid xs={12} sm={4} md={3}>
                        <InputRF name="txt_address_3"
                            label={columns?.txt_address_3?.column_display_name_1 ?? "Address 3"}
                            isRequired={columns?.txt_address_3?.column_not_null}
                            title={columns?.txt_address_3?.column_tool_tip ?? undefined}
                            rules={fieldValidations("TXT_ADDRESS_3")}
                            transformType={columns?.txt_address_3?.text_transformation} />
                    </Grid><Grid xs={12} sm={4} md={3}>
                        <InputRF name="txt_address_4"
                            label={columns?.txt_address_4?.column_display_name_1 ?? "Address 4"}
                            isRequired={columns?.txt_address_4?.column_not_null}
                            title={columns?.txt_address_4?.column_tool_tip ?? undefined}
                            rules={fieldValidations("TXT_ADDRESS_4")}
                            transformType={columns?.txt_address_4?.text_transformation} />
                    </Grid>
                    <Grid xs={12} sm={4} md={3}>
                        <SelectRF name="txt_country"
                            label={columns?.txt_country?.column_display_name_1 ?? "Country"}
                            isRequired={columns?.txt_country?.column_not_null}
                            title={columns?.txt_country?.column_tool_tip ?? undefined}
                            rules={fieldValidations("TXT_COUNTRY")}
                            transformType={columns?.txt_country?.text_transformation} />
                    </Grid>
                    <Grid xs={12} sm={4} md={3}>
                        <SelectRF name="txt_state" label={columns?.txt_state?.column_display_name_1 ?? "State"}
                            isRequired={columns?.txt_state?.column_not_null}
                            title={columns?.txt_state?.column_tool_tip ?? undefined}
                            rules={fieldValidations("TXT_STATE")}
                            transformType={columns?.txt_state?.text_transformation} />
                    </Grid>
                    <Grid xs={12} sm={4} md={3}>
                        <SelectRF name="txt_district" label={columns?.txt_district?.column_display_name_1 ?? "District"}
                            isRequired={columns?.txt_district?.column_not_null}
                            title={columns?.txt_district?.column_tool_tip ?? undefined}
                            rules={fieldValidations("TXT_DISTRICT")}
                            transformType={columns?.txt_district?.text_transformation} />
                    </Grid>
                    <Grid xs={12} sm={4} md={3}>
                        <SelectRF name="txt_city" label={columns?.txt_city?.column_display_name_1 ?? "City"}
                            isRequired={columns?.txt_city?.column_not_null}
                            title={columns?.txt_city?.column_tool_tip ?? undefined}
                            rules={fieldValidations("TXT_CITY")}
                            transformType={columns?.txt_city?.text_transformation} />
                    </Grid>
                    <Grid xs={12} sm={4} md={3}>
                        <InputRF name="txt_pincode"
                            label={columns?.txt_pincode?.column_display_name_1 ?? "Pincode"}
                            isRequired={columns?.txt_pincode?.column_not_null}
                            title={columns?.txt_pincode?.column_tool_tip ?? undefined}
                            rules={fieldValidations("TXT_PINCODE")}
                            transformType={columns?.txt_pincode?.text_transformation}
                        />
                    </Grid>
                    <Grid xs={12} sm={4} md={3}>
                        <InputRF name="txt_weburl"
                            label={columns?.txt_weburl?.column_display_name_1 ?? "Website URL"}
                            isRequired={columns?.txt_weburl?.column_not_null}
                            title={columns?.txt_weburl?.column_tool_tip ?? undefined}
                            rules={fieldValidations("TXT_WEBURL")}
                            transformType={columns?.txt_weburl?.text_transformation} />
                    </Grid>
                    <Grid xs={12} sm={4} md={3}>
                        <InputRF name="txt_email"
                            label={columns?.txt_email?.column_display_name_1 ?? "Email"}
                            isRequired={columns?.txt_email?.column_not_null}
                            title={columns?.txt_email?.column_tool_tip ?? undefined}
                            rules={fieldValidations("TXT_EMAIL")}
                            transformType={columns?.txt_email?.text_transformation} />
                    </Grid>
                    <Grid xs={12} sm={4} md={3}>
                        <InputRF name="txt_phone_no"
                            label={columns?.txt_phone_no?.column_display_name_1 ?? "Phone Number"}
                            isRequired={columns?.txt_phone_no?.column_not_null}
                            title={columns?.txt_phone_no?.column_tool_tip ?? undefined}
                            rules={fieldValidations("TXT_PHONE_NO")}
                            transformType={columns?.txt_phone_no?.text_transformation} />
                    </Grid>
                    <Grid xs={12} sm={4} md={3}>
                        <InputRF name="txt_gst"
                            label={columns?.txt_gst?.column_display_name_1 ?? "GST NO"}
                            isRequired={columns?.txt_gst?.column_not_null}
                            title={columns?.txt_gst?.column_tool_tip ?? undefined}
                            rules={fieldValidations("TXT_GST")}
                            transformType={columns?.txt_gst?.text_transformation} />
                    </Grid>
                    <Grid xs={12} sm={4} md={3}>
                        <InputRF name="txt_dl_no"
                            label={columns?.txt_dl_no?.column_display_name_1 ?? "Driving License Number"}
                            isRequired={columns?.txt_dl_no?.column_not_null}
                            title={columns?.txt_dl_no?.column_tool_tip ?? undefined}
                            rules={fieldValidations("TXT_DL_NO")}
                            transformType={columns?.txt_dl_no?.text_transformation} />
                    </Grid>
                    <Grid xs={12} sm={4} md={3}>
                        <InputRF name="txt_cin_no"
                            label={columns?.txt_cin_no?.column_display_name_1 ?? "CIN Number"}
                            isRequired={columns?.txt_cin_no?.column_not_null}
                            title={columns?.txt_cin_no?.column_tool_tip ?? undefined}
                            rules={fieldValidations("TXT_CIN_NO")}
                            transformType={columns?.txt_cin_no?.text_transformation} />
                    </Grid>
                    <Grid xs={12} sm={4} md={3}>
                        <InputRF name="txt_rohini_id"
                            label={columns?.txt_rohini_id?.column_display_name_1 ?? "Rohini ID"}
                            isRequired={columns?.txt_rohini_id?.column_not_null}
                            title={columns?.txt_rohini_id?.column_tool_tip ?? undefined}
                            rules={fieldValidations("TXT_ROHINI_ID")}
                            transformType={columns?.txt_rohini_id?.text_transformation} />
                    </Grid>
                    <Grid xs={12} sm={4} md={3}>
                        <InputRF name="txt_long"
                            label={columns?.txt_long?.column_display_name_1 ?? "Longitude"}
                            isRequired={columns?.txt_long?.column_not_null}
                            title={columns?.txt_long?.column_tool_tip ?? undefined}
                            rules={fieldValidations("TXT_LONG")}
                            transformType={columns?.txt_long?.text_transformation} />
                    </Grid>
                    <Grid xs={12} sm={4} md={3}>
                        <InputRF name="txt_lati"
                            label={columns?.txt_lati?.column_display_name_1 ?? "Latitude"}
                            isRequired={columns?.txt_lati?.column_not_null}
                            title={columns?.txt_lati?.column_tool_tip ?? undefined}
                            rules={fieldValidations("TXT_LATI")}
                            transformType={columns?.txt_lati?.text_transformation} />
                    </Grid>
                    <Grid xs={12} sm={4} md={3}>
                        <TextAreaRF name="txt_service_area_no"
                            label={columns?.txt_service_area_no?.column_display_name_1 ?? "Service Area Number"}
                            isRequired={columns?.txt_service_area_no?.column_not_null}
                            title={columns?.txt_service_area_no?.column_tool_tip ?? undefined}
                            rules={fieldValidations("TXT_SERVICE_AREA_NO")}
                        // transformType={columns?.txt_service_area_no?.text_transformation}
                        />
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
                        <InputRF name="txt_country_code"
                            label={columns?.txt_country_code?.column_display_name_1 ?? "country code"}
                            isRequired={columns?.txt_country_code?.column_not_null}
                            title={columns?.txt_country_code?.column_tool_tip ?? undefined}
                            rules={fieldValidations("TXT_COUNTRY_CODE")}
                            transformType={columns?.txt_country_code?.text_transformation} />
                    </Grid>
                    <Grid xs={12} sm={4} md={3}>
                        <InputRF name="txt_area_code"
                            label={columns?.txt_area_code?.column_display_name_1 ?? "Area_code"}
                            isRequired={columns?.txt_area_code?.column_not_null}
                            title={columns?.txt_area_code?.column_tool_tip ?? undefined}
                            rules={fieldValidations("TXT_AREA_CODE")}
                            transformType={columns?.txt_area_code?.text_transformation} />
                    </Grid>

                    <Grid xs={12} sm={4} md={3}>
                        <SelectRF name="txt_time_zone"
                            label={columns?.txt_time_zone?.column_display_name_1 ?? "Time Zone"}
                            isRequired={columns?.txt_time_zone?.column_not_null}
                            title={columns?.txt_time_zone?.column_tool_tip ?? undefined}
                            rules={fieldValidations("TXT_TIME_ZONE")}
                            transformType={columns?.txt_time_zone?.text_transformation} />
                    </Grid>
                    <Grid xs={12} sm={4} md={3}>
                        <TextAreaRF name="txt_report_footer_content"
                            label={columns?.txt_report_footer_content?.column_display_name_1 ?? "Report Footer Content"}
                            isRequired={columns?.txt_report_footer_content?.column_not_null}
                            title={columns?.txt_report_footer_content?.column_tool_tip ?? undefined}
                            rules={fieldValidations("TXT_REPORT_FOOTER_CONTENT")}
                        // transformType={columns?.txt_report_footer_content?.text_transformation} 
                        />
                    </Grid>
                    <Grid xs={12} sm={4} md={3}>
                        <TextAreaRF name="txt_pathology_footer"
                            label={columns?.txt_pathology_footer?.column_display_name_1 ?? "Pathology Footer"}
                            isRequired={columns?.txt_pathology_footer?.column_not_null}
                            title={columns?.txt_pathology_footer?.column_tool_tip ?? undefined}
                            rules={fieldValidations("TXT_PATHOLOGY_FOOTER")}
                        // transformType={columns?.txt_pathology_footer?.text_transformation}
                        />
                    </Grid>
                    <Grid xs={12} sm={4} md={3}>
                        <TextAreaRF name="txt_x_ray_footer"
                            label={columns?.txt_x_ray_footer?.column_display_name_1 ?? "X-Ray Footer"}
                            isRequired={columns?.txt_x_ray_footer?.column_not_null}
                            title={columns?.txt_x_ray_footer?.column_tool_tip ?? undefined}
                            rules={fieldValidations("TXT_X_RAY_FOOTER")}
                        // transformType={columns?.txt_x_ray_footer?.text_transformation} 
                        />
                    </Grid>
                    <Grid xs={12} sm={4} md={3}>
                        <TextAreaRF name="txt_ultra_sound_footer"
                            label={columns?.txt_ultra_sound_footer?.column_display_name_1 ?? "Ultra Sound Footer"}
                            isRequired={columns?.txt_ultra_sound_footer?.column_not_null}
                            title={columns?.txt_ultra_sound_footer?.column_tool_tip ?? undefined}
                            rules={fieldValidations("TXT_ULTRA_SOUND_FOOTER")}
                        // transformType={columns?.txt_ultra_sound_footer?.text_transformation} 
                        />
                    </Grid>
                    <Grid xs={12} sm={4} md={3}>
                        <TextAreaRF name="txt_echo_footer"
                            label={columns?.txt_echo_footer?.column_display_name_1 ?? "Echo Footer"}
                            isRequired={columns?.txt_echo_footer?.column_not_null}
                            title={columns?.txt_echo_footer?.column_tool_tip ?? undefined}
                            rules={fieldValidations("TXT_ECHO_FOOTER")}
                        // transformType={columns?.txt_echo_footer?.text_transformation}
                        />
                    </Grid>
                    <Grid xs={12} sm={4} md={3}>
                        <TextAreaRF name="txt_ct_scan_footer"
                            label={columns?.txt_ct_scan_footer?.column_display_name_1 ?? "CT Scan Footer"}
                            isRequired={columns?.txt_ct_scan_footer?.column_not_null}
                            title={columns?.txt_ct_scan_footer?.column_tool_tip ?? undefined}
                            rules={fieldValidations("TXT_CT_SCAN_FOOTER")}
                        // transformType={columns?.txt_ct_scan_footer?.text_transformation} 
                        />
                    </Grid>
                    <Grid xs={12} sm={4} md={3}>
                        <TextAreaRF name="txt_mri_footer"
                            label={columns?.txt_mri_footer?.column_display_name_1 ?? "MRI Footer"}
                            isRequired={columns?.txt_mri_footer?.column_not_null}
                            title={columns?.txt_mri_footer?.column_tool_tip ?? undefined}
                            rules={fieldValidations("TXT_MRI_FOOTER")}
                        // transformType={columns?.txt_mri_footer?.text_transformation}
                        />
                    </Grid>
                    <Grid xs={12} sm={4} md={3}>
                        <TextAreaRF name="txt_discharge_footer"
                            label={columns?.txt_discharge_footer?.column_display_name_1 ?? "Discharge summary report Footer"}
                            isRequired={columns?.txt_discharge_footer?.column_not_null}
                            title={columns?.txt_discharge_footer?.column_tool_tip ?? undefined}
                            rules={fieldValidations("TXT_DISCHARGE_FOOTER")}
                        // transformType={columns?.txt_discharge_footer?.text_transformation}
                        />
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