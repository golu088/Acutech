import { Grid, Stack, Typography } from "@mui/joy";
import * as React from "react";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import TextAreaRF from "@acutech_lib/TextAreaRF";
import InputRF from "@acutech_lib/InputRF";
import { FormProvider, useForm } from "react-hook-form";
import CKEditorClientRF from "@acutech_lib/CKEditorClientRF";
import { useComponentMasterSection } from "../dms_component_master/dms_component_master_store";
import Dms_component_master_ct_scan_text_box_playground_segment from "./dms_component_master_ct_scan_text_box_playground_segment";
import Dms_component_master_ct_scan_playground_slider from "./dms_component_master_ct_scan_playground_slider";
import WarningIcon from "@mui/icons-material/Warning";
import { ICommonPlayground } from "../dms_component_master/Idms_components_master";
import { intervalToDuration } from "date-fns";
interface IProps {
    isPending?: boolean;
    filterGender?: ICommonPlayground
    showCommonPreview: boolean;
}

export interface Iadd {
    field_number: number | null;
    code: string;
    additionalFieldList: string;
    label: string;
    seq_num: number | null;
    value: string;
    status: boolean;
}

export interface ICTScanPlaygroundDefault {
    additionalFieldList: Iadd[];
    ck_free_text?: string;
    special_instruction_editor: string | undefined;
    txt_description: string
    txt_remark: string
    ckEdior_remark: string
}
export const initValues: ICTScanPlaygroundDefault = {
    additionalFieldList: [],
    ck_free_text: "",
    special_instruction_editor: "",
    txt_description: "",
    txt_remark: "",
    ckEdior_remark: ""

};
const Dms_component_master_ct_scan_playground_segment = (props: IProps) => {
    const filter = props?.filterGender;
    const componentMasterStore = useComponentMasterSection();
    const getCTScan = React.useMemo(
        () => componentMasterStore?.getCtScan(),
        [componentMasterStore?.getCtScan]
    );
    const getSpecial = React.useMemo(
        () => componentMasterStore?.getSpecialInstructionDta(),
        [componentMasterStore?.getSpecialInstructionDta]
    );
    const ctscanData = getCTScan.map((x, index) => {
        return { ...x, ...getSpecial[index] };
    });
    const formMethods = useForm<ICTScanPlaygroundDefault>({
        defaultValues: initValues,
    });
    const {
        getValues,
        reset,
        handleSubmit,
        watch,
        clearErrors,
        setValue,
        control,
    } = formMethods;

    // const filteredData = React.useMemo(() => {
    //     if (!ctscanData || !filter) return [];

    //     return ctscanData.filter((item) => {
    //         const genderMatch = item?.ddl_gender_codes?.some((gender: string) =>
    //             filter?.ddl_gender_codes?.includes(gender)
    //         );

    //         const itemAgeFrom = parseInt(item.txt_age_from ?? "");
    //         const itemAgeTo = parseInt(item.txt_age_to ?? "");
    //         const filterAgeFrom = parseInt(filter.txt_age_from);
    //         const filterAgeTo = parseInt(filter.txt_age_to);
    //         const itemAgeFromStream = item.ddl_age_from_stream;
    //         const itemAgeToStream = item.ddl_age_to_stream;
    //         const filterAgeFromStream = filter.ddl_age_from_stream;
    //         const filterAgeToStream = filter.ddl_age_to_stream;

    //         const ageFromStreamMatch = itemAgeFromStream === filterAgeFromStream
    //         const ageToStreamMatch = itemAgeToStream === filterAgeToStream
    //         const isWithinFilterRange = itemAgeFrom >= filterAgeFrom && itemAgeTo === filterAgeTo

    //         return genderMatch && isWithinFilterRange && ageFromStreamMatch && ageToStreamMatch;
    //     });
    // }, [props?.showCommonPreview]);

    const filteredData = React.useMemo(() => {
        let filtToDays = 0;
        let defToDays = 0;
        let filtFromDays = 0;
        let defFromDays = 0;

        if (!ctscanData || !filter) return [];

        return ctscanData.filter((item) => {
            const genderMatch = item?.ddl_gender_codes && item?.ddl_gender_codes.split(",")
                .some((gender: string) => filter.ddl_gender_codes === gender);

            const itemAgeFrom = parseInt(item?.txt_age_from ?? "");
            const itemAgeTo = parseInt(item?.txt_age_to ?? "");
            const filterAgeFrom = parseInt(filter.txt_age_from);
            const filterAgeTo = parseInt(filter.txt_age_to);
            const itemAgeFromStream = item.ddl_age_from_stream;
            const itemAgeToStream = item.ddl_age_to_stream;
            const filterAgeFromStream = filter.ddl_age_from_stream;
            const filterAgeToStream = filter.ddl_age_to_stream;
            function getAge(dateString: string | number | Date) {
                const age = intervalToDuration({
                    start: new Date(),
                    end: new Date(dateString),
                });
                console.log("date", age);
                return age;
            }
            const curAge =
                Number(getAge(filter?.dt_date_of_birth ?? "")?.years) * 365 +
                Number(getAge(filter?.dt_date_of_birth ?? "")?.months) *
                30.416666666666668 +
                Number(getAge(filter?.dt_date_of_birth ?? "")?.days);
            if (item?.ddl_age_from_stream === "Year(s)") {
                defFromDays = 365;
            } else if (item?.ddl_age_from_stream === "Month(s)") {
                defFromDays = 30.416666666666668;
            } else if (item?.ddl_age_from_stream === "Day(s)") {
                defFromDays = 1;
            }
            if (item?.ddl_age_to_stream === "Year(s)") {
                defToDays = 365;
            } else if (item?.ddl_age_to_stream === "Month(s)") {
                defToDays = 30.416666666666668;
            } else if (item?.ddl_age_to_stream === "Day(s)") {
                defToDays = 1;
            }
            const checkData =
                itemAgeFrom * defFromDays <= curAge &&
                curAge <= (itemAgeTo + 1) * defToDays - 1;
            return genderMatch && checkData;
        });
    }, [filter]);
    console.log("filteredData", props?.filterGender);

    const vFilter = filteredData && filteredData[0]
    let showtextbox = false;
    let showtextarea = false;
    let showeditor = false;
    if (
        vFilter?.tgl_btn_note_type === "textbox" &&
        vFilter?.swt_instruction === true
    ) {
        showtextbox = true;
    } else if (
        vFilter?.tgl_btn_note_type === "textarea" &&
        vFilter?.swt_instruction === true
    ) {
        showtextarea = true;
    } else if (
        vFilter?.tgl_btn_note_type === "editor" &&
        vFilter?.swt_instruction === true
    ) {
        showeditor = true;
    }


    React.useEffect(() => {
        if (filteredData) {
            setValue("txt_description", vFilter?.txt_description_normal);
            setValue("special_instruction_editor", vFilter?.txt_description_normal);
            setValue("ck_free_text", vFilter?.ck_free_text)
        }
    }, [props?.showCommonPreview]);
    console.log("filteredData[0]", vFilter);
    return (
        <FormProvider {...formMethods}>
            <></>
            <Grid container>
                {filteredData.length > 0 ? (
                    <>
                        {vFilter?.swt_is_image_upload && (
                            <Dms_component_master_ct_scan_playground_slider />
                        )}
                        {
                            vFilter?.ddl_result_type === "TEXTBOX" && (
                                <Dms_component_master_ct_scan_text_box_playground_segment
                                    showCommonPreview={props?.showCommonPreview}
                                    vFilter={vFilter}
                                />
                            )}

                        {vFilter?.ddl_result_type === "Free Text" && (
                            <Grid container xs={12}>
                                <Grid xs={12}>
                                    <CKEditorClientRF name="ck_free_text"></CKEditorClientRF>
                                </Grid>
                                <Grid container xs={12}>
                                    {showtextbox && (
                                        <Grid xs={12} sm={12} md={12}>
                                            <InputRF
                                                name="txt_description"
                                                label={
                                                    vFilter
                                                        ?.txt_special_instruction_label_normal
                                                }
                                            ></InputRF>
                                        </Grid>
                                    )}
                                    {showtextarea && (
                                        <Grid xs={12} sm={12} md={12}>
                                            <TextAreaRF
                                                name={"txt_description"}
                                                minRows={4}
                                                label={`${vFilter?.txt_special_instruction_label_normal}`}
                                            ></TextAreaRF>
                                        </Grid>
                                    )}
                                    {showeditor && (
                                        <Grid xs={12} sm={12} md={12}>
                                            <FormLabelAT>
                                                {
                                                    vFilter?.txt_special_instruction_label_normal
                                                }
                                            </FormLabelAT>

                                            <CKEditorClientRF name="special_instruction_editor"></CKEditorClientRF>
                                        </Grid>
                                    )}
                                    {showtextbox && (
                                        <Grid xs={12} sm={12} md={12}>
                                            <InputRF name="txt_remark" label={"Remarks"}></InputRF>
                                        </Grid>
                                    )}
                                    {showtextarea && (
                                        <Grid xs={12} sm={12} md={12}>
                                            <TextAreaRF
                                                name={"txt_remark"}
                                                minRows={4}
                                                label={"Remarks"}
                                            ></TextAreaRF>
                                        </Grid>
                                    )}
                                    {showeditor && (
                                        <Grid xs={12} sm={12} md={12}>
                                            <FormLabelAT>{"Remarks"}</FormLabelAT>

                                            <CKEditorClientRF name="ckEdior_remark"></CKEditorClientRF>
                                        </Grid>
                                    )}
                                </Grid>
                            </Grid>
                        )}
                    </>
                ) : (
                    <>
                        <Grid
                            container
                            xs={12}
                            md={12}
                            sm={12}
                            sx={{
                                justifyContent: "center",
                                alignItems: "center",
                                textAlign: "center",
                            }}
                        >
                            <Stack
                                direction="column"
                                spacing={0.5}
                                sx={{
                                    justifyContent: "center",
                                    alignItems: "center",
                                }}
                            >
                                <Typography
                                    sx={{
                                        fontWeight: "bold",
                                        display: "flex",
                                        alignItems: "center",
                                        color: "#808080",
                                    }}
                                >
                                    <WarningIcon sx={{ color: "#cc3300", marginRight: 1 }} />
                                    Unable to generate preview.
                                </Typography>
                                <Typography
                                    sx={{
                                        fontSize: "14px",
                                        display: "flex",
                                        alignItems: "center",
                                        color: "#8a8383",
                                    }}
                                >
                                    Please check data for selected criteria.
                                </Typography>
                            </Stack>
                        </Grid>
                    </>
                )
                }
            </Grid>
        </FormProvider>
    );
}
export default React.memo(Dms_component_master_ct_scan_playground_segment);
Dms_component_master_ct_scan_playground_segment.displayName = "Dms_component_master_ct_scan_playground_segment";
