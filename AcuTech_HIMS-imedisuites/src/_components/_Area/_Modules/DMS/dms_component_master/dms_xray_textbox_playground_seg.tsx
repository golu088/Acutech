import * as React from 'react';
import { Grid } from '@mui/joy';
import { FormProvider, useFieldArray, useForm } from 'react-hook-form';
import { FormLabelAT } from '@acutech_lib/FormLabelAT';
import CKEditorClientRF from '@acutech_lib/CKEditorClientRF';
import InputRF from '@acutech_lib/InputRF';
import TextAreaRF from '@acutech_lib/TextAreaRF';
import { IAdditionalFieldCom } from './dms_xray_textbox_component_master_seg';
import { ImmutableArray } from '@hookstate/core';


interface IProps {
    vFilter?: IMergedvFilter
    showCommonPreview: boolean,
}
// interface IMergedvFilter extends Omit<ISpecialIns, 'tgl_btn_note_type'>, Omit<IXrayTextBox, 'additionalFieldList'>, Omit<IXray, 'ddl_gender_codes'> {
//     tgl_btn_note_type: string | string[] | ReadonlyArray<string> | null;
//     additionalFieldList?: IAdditionalFieldCom[] | ImmutableArray<IAdditionalFieldCom> | undefined;
//     ddl_gender_codes?: string[] | ImmutableArray<string>;
// }
interface IMergedvFilter {
    
    txt_description_normal: string | undefined;
    swt_instruction: boolean;
    special_instruction_seq_num?: number | null
    txt_special_instruction_label_normal: string | undefined
    tgl_btn_note_type: string | string[] | ReadonlyArray<string> | null;
    additionalFieldList?: IAdditionalFieldCom[] | ImmutableArray<IAdditionalFieldCom> | undefined;
    ddl_gender_codes?: string ;
}
export interface IXrayPlayground {
    additionalFieldList: Iadd[];
    txt_description: string,
    ckEdior_remark: string,
    ck_special_instruction_editor: string,
    ckEditor_sl: string;
    swt_status: boolean,
    txt_sl: string
    txt_remark: string;

}export interface Iadd {
    field_number: number | null,
    code: string,
    additionalFieldList: string,
    label: string,
    seq_num: number | null,
    value: string,
    swt_status: boolean,

}

const defaultValue: IXrayPlayground = {
    ck_special_instruction_editor: "",
    ckEdior_remark: "d",
    txt_description: "",
    txt_remark: "",
    additionalFieldList: [],
    txt_sl: "SL",
    swt_status: true,
    ckEditor_sl: "",
};
const Dms_xray_textbox_playground_seg = (props: IProps) => {
    const vFilter = props?.vFilter
    const showCommonPreview = props?.showCommonPreview
    const formMethods = useForm<IXrayPlayground>({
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

    const {
        fields: additionalFieldList,
        append: addAdditionalField,
        remove: removeAdditionalField,
        update: updateAdditionalField,
    } = useFieldArray({
        control,
        name: "additionalFieldList",
    });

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
    const [special_instruction_sequence, setSpecial_instruction_sequence] = React.useState<number>()
    console.log("additionalFieldList", additionalFieldList);

    React.useEffect(() => {
        reset({
            txt_description: vFilter?.txt_description_normal,
            ck_special_instruction_editor: vFilter?.txt_description_normal,
            additionalFieldList: vFilter?.additionalFieldList as unknown as ({ field_number?: number; code?: string; value?: string; label?: string; seq_num?: number } | undefined)[]
        });
        setSpecial_instruction_sequence(Number(vFilter?.special_instruction_seq_num))
    }, [showCommonPreview])
    return (
        <FormProvider {...formMethods}>
            <Grid container>
                {additionalFieldList?.map(
                    (field, index: number) => {
                        if (field?.swt_status === true) {
                            return (
                                <Grid
                                    key={field?.code} xs={12} sm={12} md={12} sx={{ order: field?.seq_num }}
                                >
                                    <FormLabelAT>{field?.label}</FormLabelAT>
                                    <CKEditorClientRF
                                        name={`additionalFieldList.${index}.value`}
                                    ></CKEditorClientRF>
                                </Grid>
                            );
                        }

                    }
                )}
                <Grid container xs={12} order={special_instruction_sequence ? special_instruction_sequence : 1}>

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

export default React.memo(Dms_xray_textbox_playground_seg)