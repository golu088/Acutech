import * as React from 'react';
import { Grid } from '@mui/joy';
import { FormProvider, useForm } from 'react-hook-form';
import { FormLabelAT } from '@acutech_lib/FormLabelAT';
import CKEditorClientRF from '@acutech_lib/CKEditorClientRF';
import InputRF from '@acutech_lib/InputRF';
import TextAreaRF from '@acutech_lib/TextAreaRF';
import { IAdditionalFieldCom } from './dms_xray_textbox_component_master_seg';
import { ImmutableArray } from '@hookstate/core';


interface IProps {
    vFilter: IMergedvFilter
    showCommonPreview: boolean,
}
// interface IMergedvFilter extends Omit<ISpecialIns, 'tgl_btn_note_type'>, Omit<IXrayTextBox, 'additionalFieldList'>, Omit<IXray, 'ddl_gender_codes'> {
//     tgl_btn_note_type: string | string[] | ReadonlyArray<string> | null;
//     additionalFieldList?: IAdditionalFieldCom[] | ImmutableArray<IAdditionalFieldCom> | undefined;
//     ddl_gender_codes?: string[] | ImmutableArray<string>;
// }
interface IMergedvFilter {

    ck_free_text?: string | undefined;
    txt_description_normal: string | undefined;
    special_instruction_seq_num?: number | null;
    swt_instruction: boolean;
    txt_special_instruction_label_normal: string | undefined
    tgl_btn_note_type: string | string[] | ReadonlyArray<string> | null;
    additionalFieldList?: IAdditionalFieldCom[] | ImmutableArray<IAdditionalFieldCom>;
    ddl_gender_codes?: string;
}
export interface INumericTextVertical {
    additionalFieldList: Iadd[];
    txt_description: string,
    ckEdior_remark: string,
    ck_special_instruction_editor: string,
    ckEditor_sl: string;
    swt_status: boolean,
    txt_sl: string
    txt_remark: string;
    ck_free_text: string,

}export interface Iadd {
    field_number: number;
    code: string;
    value: string;
    label: string;
    seq_num: number;
    swt_status?: boolean
}

const defaultValue: INumericTextVertical = {
    ck_special_instruction_editor: "",
    ckEdior_remark: "d",
    txt_description: "",
    txt_remark: "",
    additionalFieldList: [],
    txt_sl: "SL",
    swt_status: true,
    ckEditor_sl: "",
    ck_free_text: ""
};
const Dms_xray_free_text_playgrdound_seg = (props: IProps) => {
    const vFilter = props?.vFilter
    console.log("vFilter..", vFilter);

    const showCommonPreview = props?.showCommonPreview
    const formMethods = useForm<INumericTextVertical>({
        defaultValues: defaultValue,
    });
    const {
        getValues,
        reset,
        handleSubmit,
        watch,
        setValue,
        clearErrors,
        control,
    } = formMethods;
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
        reset({
            txt_description: vFilter?.txt_description_normal,
            ck_special_instruction_editor: vFilter?.txt_description_normal,
            ck_free_text: vFilter?.ck_free_text
        });
    }, [showCommonPreview])
    return (
        <FormProvider {...formMethods}>
            <Grid xs={12} container >
                <Grid xs={12}>
                    <CKEditorClientRF name={"ck_free_text"}>

                    </CKEditorClientRF>
                </Grid>
                <Grid container xs={12} >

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
                                    vFilter
                                        ?.txt_special_instruction_label_normal
                                }
                            </FormLabelAT>
                            <CKEditorClientRF
                                name="ck_special_instruction_editor"
                            >

                            </CKEditorClientRF>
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

                            <CKEditorClientRF
                                name="ckEdior_remark"
                            >

                            </CKEditorClientRF>
                        </Grid>
                    )}
                </Grid>

            </Grid>
        </FormProvider>
    )

}

export default React.memo(Dms_xray_free_text_playgrdound_seg)