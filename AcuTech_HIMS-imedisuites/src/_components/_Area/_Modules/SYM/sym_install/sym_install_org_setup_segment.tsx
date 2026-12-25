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
import AutoCompleteRF from "@acutech_lib/AutoCompleteRF";
import { ISymInstallationTabDetails, ISymOrgDetails } from "./Isym_install_form";
import * as allVs from "@acutech_utils/validationSchema";
import type { ISegmentColumnValue } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";




interface Iprops {
    tab_organization: ISymInstallationTabDetails | undefined;
    onNext: () => void;
    segmentRef: React.RefObject<ISymorgRef | null>;
}


export interface ISymorgRef {
    getData(): Promise<{
        isValidated: boolean;
        params: any;
    }>;
}

type IValidationFlag =
    "TXT_ORG_CODE" |
    "TXT_ORG_NAME" |
    "TXT_ORG_DISPLAYNAME" |
    "TXT_REMARKS" |
    "SWITCH_STATUS_ORG" |
    "TXT_DESCRIPTION" |
    "DDL_TYPE" |
    "TEXT_HRF_ID" |
    "TXT_PRINT_ORG_CODE" |
    "TXT_PART_CODE";



const initValues: ISymOrgDetails = {
    txt_org_code: " ",
    txt_org_name: " ",
    txt_org_Displayname: " ",
    txt_remarks: " ",
    swt_status_org: true,
    txt_description: " ",
    ddl_type: " ",
    txt_HRF_id: " ",
    txt_print_org_code: " ",
    txt_part_code: " ",

};

const Sym_install_org_setup_segment = (props: Iprops) => {
    const columns = props.tab_organization?.columns;
    const formMethods = useForm<ISymOrgDetails>({
        defaultValues: initValues,
    });
    const { reset, getValues, handleSubmit } = formMethods;

    React.useEffect(() => {
        reset({
            ...initValues,
        });
    }, [reset]);

    React.useImperativeHandle(props.segmentRef, () => ({
        getData: async () => {
            let isValidated = true;
            let params = getValues();

            await handleSubmit(
                (validData) => {
                    params = validData;
                },
                () => {
                    isValidated = false;
                }
            )();

            return { isValidated, params };
        },
    }), [getValues, handleSubmit]);

    const fieldValidations = React.useCallback(
        (flag: IValidationFlag) => {
            const defaultReturn = undefined;
            switch (flag) {
                case "TXT_ORG_CODE":
                    return columns?.txt_org_code?.column_visibility &&
                        columns?.txt_org_code?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.txt_org_code
                                    ?.column_validation_schema_name as "vsTextFielderequired"
                            ](
                                columns?.txt_org_code?.column_display_name_1,
                                columns?.txt_org_code?.column_not_null
                            ),
                        }
                        : defaultReturn;

                case "TXT_ORG_NAME":
                    return columns?.txt_org_name?.column_visibility &&
                        columns?.txt_org_name?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.txt_org_name
                                    ?.column_validation_schema_name as "vsTextFielderequired"
                            ](
                                columns?.txt_org_name?.column_display_name_1,
                                columns?.txt_org_name?.column_not_null
                            ),
                        }
                        : defaultReturn;
                case "TXT_ORG_DISPLAYNAME":
                    return columns?.txt_org_Displayname?.column_visibility &&
                        columns?.txt_org_Displayname?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.txt_org_Displayname
                                    ?.column_validation_schema_name as "vsTextFielderequired"
                            ](
                                columns?.txt_org_Displayname?.column_display_name_1,
                                columns?.txt_org_Displayname?.column_not_null
                            ),
                        }
                        : defaultReturn;
                case "TXT_REMARKS":
                    return columns?.txt_remarks?.column_visibility &&
                        columns?.txt_remarks?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.txt_remarks
                                    ?.column_validation_schema_name as "vsTextFielderequired"
                            ](
                                columns?.txt_remarks?.column_display_name_1,
                                columns?.txt_remarks?.column_not_null
                            ),
                        }
                        : defaultReturn;
                case "SWITCH_STATUS_ORG":
                    return columns?.swt_status_org?.column_visibility &&
                        columns?.swt_status_org?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.swt_status_org

                                    ?.column_validation_schema_name as "vsCheckSelect"
                            ](
                                columns?.swt_status_org?.column_display_name_1,
                                columns?.swt_status_org?.column_not_null
                            ),
                        }
                        : defaultReturn;
                case "TXT_DESCRIPTION":
                    return columns?.txt_description?.column_visibility &&
                        columns?.txt_description?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.txt_description
                                    ?.column_validation_schema_name as "vsTextFielderequired"
                            ](
                                columns?.txt_description?.column_display_name_1,
                                columns?.txt_description?.column_not_null
                            ),
                        }
                        : defaultReturn;
                case "DDL_TYPE":
                    return columns?.ddl_type?.column_visibility &&
                        columns?.ddl_type?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.ddl_type
                                    ?.column_validation_schema_name as "vsTextFielderequired"
                            ](
                                columns?.ddl_type?.column_display_name_1,
                                columns?.ddl_type?.column_not_null
                            ),
                        }
                        : defaultReturn;
                case "TEXT_HRF_ID":
                    return columns?.txt_HRF_id?.column_visibility &&
                        columns?.txt_HRF_id?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.txt_HRF_id
                                    ?.column_validation_schema_name as "vsTextFielderequired"
                            ](
                                columns?.txt_HRF_id?.column_display_name_1,
                                columns?.txt_HRF_id?.column_not_null
                            ),
                        }
                        : defaultReturn;
                case "TXT_PRINT_ORG_CODE":
                    return columns?.txt_print_org_code?.column_visibility &&
                        columns?.txt_print_org_code?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.txt_print_org_code
                                    ?.column_validation_schema_name as "vsTextFielderequired"
                            ](
                                columns?.txt_print_org_code?.column_display_name_1,
                                columns?.txt_print_org_code?.column_not_null
                            ),
                        }
                        : defaultReturn;
                case "TXT_PART_CODE":
                    return columns?.txt_part_code?.column_visibility &&
                        columns?.txt_part_code?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.txt_part_code
                                    ?.column_validation_schema_name as "vsTextFielderequired"
                            ](
                                columns?.txt_part_code?.column_display_name_1,
                                columns?.txt_part_code?.column_not_null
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
                title="Organization"
                sx={{ height: "auto", minHeight: 0 }}
            >
                <Grid container sx={containerSpacing2CSS} alignItems="center">
                    <Grid xs={12} sm={4} md={3}>
                        <InputRF name="txt_org_code"
                            label={columns?.txt_org_code?.column_display_name_1 ?? "Organization Code"}
                            isRequired={columns?.txt_org_code?.column_not_null}
                            rules={fieldValidations("TXT_ORG_CODE")}
                            transformType={columns?.txt_org_code?.text_transformation} />
                    </Grid>
                    <Grid xs={12} sm={4} md={3}>
                        <AutoCompleteRF name="txt_org_name"
                            label={columns?.txt_org_name?.column_display_name_1 ?? "Organization Name"}
                            isRequired={columns?.txt_org_name?.column_not_null ?? false}
                            title={columns?.txt_org_name?.column_tool_tip ?? undefined}
                            rules={fieldValidations("TXT_ORG_NAME")}
                            transformType={columns?.txt_org_name?.text_transformation} />
                    </Grid>
                    <Grid xs={12} sm={4} md={3}>
                        <InputRF name="txt_org_Displayname"
                            label={columns?.txt_org_Displayname?.column_display_name_1 ?? "Organization Display Name"}
                            isRequired={columns?.txt_org_Displayname?.column_not_null}
                            title={columns?.txt_org_Displayname?.column_tool_tip ?? undefined}
                            rules={fieldValidations("TXT_ORG_DISPLAYNAME")}
                            transformType={columns?.txt_org_Displayname?.text_transformation} />
                    </Grid>
                    <Grid xs={12} sm={4} md={3}>
                        <InputRF name="txt_remarks"
                            label={columns?.txt_remarks?.column_display_name_1 ?? "Remarks"}
                            isRequired={columns?.txt_remarks?.column_not_null}
                            title={columns?.txt_remarks?.column_tool_tip ?? undefined}
                            rules={fieldValidations("TXT_REMARKS")}
                            transformType={columns?.txt_remarks?.text_transformation} />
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
                                name="swt_status_org"
                                startDecorator="Inactive"
                                endDecorator="Active"

                            />
                        </Stack>
                    </Grid>
                    <Grid xs={12} sm={4} md={3}>
                        <TextAreaRF name="txt_description"
                            label={columns?.txt_description?.column_display_name_1 ?? "Description"}
                            isRequired={columns?.txt_description?.column_not_null}
                            title={columns?.txt_description?.column_tool_tip ?? undefined}
                            rules={fieldValidations("TXT_DESCRIPTION")}
                        // transformType={columns?.txt_description?.text_transformation}
                        />
                    </Grid>
                    <Grid xs={12} sm={4} md={3}>
                        <SelectRF name="ddl_type"
                            label={columns?.ddl_type?.column_display_name_1 ?? "Type"}
                            isRequired={columns?.ddl_type?.column_not_null ?? false}
                            title={columns?.ddl_type?.column_tool_tip ?? undefined}
                            rules={fieldValidations("DDL_TYPE")}
                            transformType={columns?.ddl_type?.text_transformation}
                        />
                    </Grid>
                    <Grid xs={12} sm={4} md={3}>
                        <InputRF name="text_HRF_id"
                            label={columns?.txt_HRF_id?.column_display_name_1 ?? "HRF ID"}
                            isRequired={columns?.txt_HRF_id?.column_not_null}
                            title={columns?.txt_HRF_id?.column_tool_tip ?? undefined}
                            rules={fieldValidations("TEXT_HRF_ID")}
                            transformType={columns?.txt_HRF_id?.text_transformation}
                        />
                    </Grid>
                    <Grid xs={12} sm={4} md={3}>
                        <InputRF name="txt_print_org_code"
                            label={columns?.txt_print_org_code?.column_display_name_1 ?? "Print Organization Code"}
                            isRequired={columns?.txt_print_org_code?.column_not_null}
                            title={columns?.txt_print_org_code?.column_tool_tip ?? undefined}
                            rules={fieldValidations("TXT_PRINT_ORG_CODE")}
                            transformType={columns?.txt_print_org_code?.text_transformation}
                        />
                    </Grid>
                    <Grid xs={12} sm={4} md={3}>
                        <InputRF name="txt_part_code"
                            label={columns?.txt_part_code?.column_display_name_1 ?? "Participant Code"}
                            isRequired={columns?.txt_part_code?.column_not_null}
                            title={columns?.txt_part_code?.column_tool_tip ?? undefined}
                            rules={fieldValidations("TXT_PART_CODE")}
                            transformType={columns?.txt_part_code?.text_transformation}
                        />
                    </Grid>
                    <ButtonContainer
                        P_label={""}
                        P_ButtonSet={{
                            isSaveVisible: true,
                            isSaveLoading: false,
                        }}
                        handleOnSubheaderButtonClick={(flag) => {
                            if (flag === "SAVE") {
                                props.onNext();
                            }
                        }}
                    />
                </Grid>
            </LayoutSet1>
        </FormProvider >
    );
}
export default Sym_install_org_setup_segment;