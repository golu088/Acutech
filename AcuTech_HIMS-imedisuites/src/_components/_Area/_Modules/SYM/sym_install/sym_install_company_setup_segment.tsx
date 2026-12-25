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
import AvatarUploader, {
    IAvatarBox,
} from "@acutech_lib/AvatarUploader";
import type { ISymInstallationFormTabs, ISymInstallationTabDetails } from "./Isym_install_form";
import * as allVs from "@acutech_utils/validationSchema";
import type { ISegmentColumnValue } from
    "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";
import type { ISymInstallationDetails } from "./Isym_install_form";

interface Iprops {
    tab_installation: ISymInstallationTabDetails | undefined;
    segmentRef: React.RefObject<ISymInstallationRef | null>;
    onNext: () => void;
}

export interface ISymInstallationRef {
    getData(): Promise<{
        isValidated: boolean;
        params: any;
    }>;
}

const initValues: ISymInstallationDetails = {
    txt_company_name: "",
    txt_installation_code: "",
    swt_status: true,
    img_company_logo: null,
    img_company_alternate_logo: null,
};

type IValidationFlag =
    "TXT_COMPANY_NAME" |
    "TXT_INSTALLATION_CODE" |
    "SWITCH_STATUS" |
    "IMG_COMPANY_LOGO" |
    "IMG_COMPANY_ALTERNATE_LOGO";



const Sym_install_company_setup_segment = (props: Iprops) => {
    const columns = props?.tab_installation?.columns;

    const formMethods = useForm<ISymInstallationDetails>({
        defaultValues: initValues,
    });
    const handleLogoSelect = (_data: IAvatarBox) => { };
    const handleAltLogoSelect = (_data: IAvatarBox) => { };

    const { reset, handleSubmit, getValues } = formMethods;

    React.useEffect(() => {
        if (!columns) return;

        const statusDefault = columns.swt_status?.column_default_value;

        reset({
            txt_company_name:
                columns.txt_company_name?.column_default_value ?? "",
            txt_installation_code:
                columns.txt_installation_code?.column_default_value ?? "",
            swt_status:
                statusDefault == null ? true : statusDefault.toLowerCase() === "true",
            img_company_logo: null,
            img_company_alternate_logo: null,
        });
    }, [columns, reset]);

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
                case "TXT_COMPANY_NAME":
                    return columns?.txt_company_name?.column_visibility &&
                        columns?.txt_company_name?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.txt_company_name
                                    ?.column_validation_schema_name as "vsTextFielderequired"
                            ](
                                columns?.txt_company_name?.column_display_name_1,
                                columns?.txt_company_name?.column_not_null
                            ),
                        }
                        : defaultReturn;

                case "TXT_INSTALLATION_CODE":
                    return columns?.txt_installation_code?.column_visibility &&
                        columns?.txt_installation_code?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.txt_installation_code
                                    ?.column_validation_schema_name as "vsTextFielderequired"
                            ](
                                columns?.txt_installation_code?.column_display_name_1,
                                columns?.txt_installation_code?.column_not_null
                            ),
                        }
                        : defaultReturn;

                case "SWITCH_STATUS":
                    return columns?.swt_status?.column_visibility &&
                        columns?.swt_status?.column_validation_schema_name
                        ? {
                            ...allVs[
                                columns?.swt_status
                                    ?.column_validation_schema_name as "vsCheckSelect"
                            ](
                                columns?.swt_status?.column_display_name_1,
                                columns?.swt_status?.column_not_null
                            ),
                        }
                        : defaultReturn;
                default:
                    return defaultReturn;
            }
        },
        [columns]
    );

    return (
        <FormProvider {...formMethods}>
            <LayoutSet1
                title="Installation"
                sx={{ height: "auto", minHeight: 0 }}
            >
                <Grid container sx={containerSpacing2CSS} alignItems="center">
                    {(columns?.txt_company_name?.column_visibility ?? true) && (
                        <Grid xs={12} sm={12} md={12}>
                            <InputRF
                                name="txt_company_name"
                                label={columns?.txt_company_name?.column_display_name_1}
                                isRequired={columns?.txt_company_name?.column_not_null}
                                title={columns?.txt_company_name?.column_tool_tip ?? undefined}
                                rules={fieldValidations("TXT_COMPANY_NAME")}
                                transformType={columns?.txt_company_name?.text_transformation} />
                        </Grid>
                    )}

                    {(columns?.txt_installation_code?.column_visibility ?? true) && (
                        <Grid xs={12} sm={4} md={3}>
                            <InputRF name="txt_installation_code"
                                label={columns?.txt_installation_code?.column_display_name_1 ?? "Installation Code"}
                                isRequired={columns?.txt_installation_code?.column_not_null ?? true}
                                title={columns?.txt_installation_code?.column_tool_tip ?? undefined}
                                rules={fieldValidations("TXT_INSTALLATION_CODE")}
                                transformType={columns?.txt_installation_code?.text_transformation} />
                        </Grid>
                    )}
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
                            <FormLabelAT>{columns?.swt_status?.column_display_name_1 ?? "Status"}</FormLabelAT>
                            <SwitchRF
                                size="sm"
                                name="swt_status"

                                startDecorator="Inactive"
                                endDecorator="Active"

                            />
                        </Stack>
                    </Grid>
                    <Grid xs={12} sm={6} md={3}>
                        <Stack direction="column" spacing={1}>
                            <FormLabelAT>Logo</FormLabelAT>
                            <AvatarUploader
                                id="img_company_logo"
                                variant="square"
                                height="50px"
                                width="50px"
                                handleOnImageSelect={handleLogoSelect}
                            />
                        </Stack>
                    </Grid>

                    <Grid xs={12} sm={6} md={3}>
                        <Stack direction="column" spacing={1}>
                            <FormLabelAT>Alternate Logo</FormLabelAT>
                            <AvatarUploader
                                id="img_company_alternate_logo"
                                variant="square"
                                height="50px"
                                width="50px"
                                handleOnImageSelect={handleAltLogoSelect}
                            />
                        </Stack>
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
export default Sym_install_company_setup_segment;  