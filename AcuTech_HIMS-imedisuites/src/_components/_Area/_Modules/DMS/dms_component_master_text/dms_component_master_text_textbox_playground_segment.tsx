import * as React from 'react';
import { FormProvider, useFieldArray, useForm } from 'react-hook-form';
import { Grid } from '@mui/joy';
import { FormLabelAT } from '@acutech_lib/FormLabelAT';
import CKEditorClientRF from '@acutech_lib/CKEditorClientRF';
import InputRF from '@acutech_lib/InputRF';
import TextAreaRF from '@acutech_lib/TextAreaRF';
import { containerSpacing2CSS } from '@acutech_appearance/customStyle';
import { ISpecialIns } from '../dms_component_master/Idms_components_master';
import { IAdditionalFieldCom, ITextTypeTextBoxDefault } from './dms_component_master_text_textbox__segment';
import { ITextDefault } from './dms_component_master_text_segment';
import { ImmutableArray } from '@hookstate/core';
interface IProps {
    vFilter: IMergedvFilter
    showCommonPreview: boolean;
}
// interface IMergedvFilter extends Omit<ISpecialIns, 'tgl_btn_note_type'>, Omit<ITextTypeTextBoxDefault, 'additionalFieldList'>, Omit<ITextDefault, 'ddl_gender_codes'> {
//     tgl_btn_note_type: string | string[] | ReadonlyArray<string> | null;
//     additionalFieldList: IAdditionalFieldCom[] | ImmutableArray<IAdditionalFieldCom>;
//     ddl_gender_codes: string[] | ImmutableArray<string>;
// }
interface IMergedvFilter {
    txt_description_normal: string | undefined;
    special_instruction_seq_num: number | null;
    swt_instruction: boolean;
    txt_special_instruction_label_normal: string | undefined
    tgl_btn_note_type: string | string[] | ReadonlyArray<string> | null;
    additionalFieldList: IAdditionalFieldCom[] | ImmutableArray<IAdditionalFieldCom>;
    ddl_gender_codes: string[] | ImmutableArray<string>;
}
export interface Iadd {
    field_number: number | null,
    code: string,
    additionalFieldList: string,
    label: string,
    seq_num: number | null,
    value: string,
    status: boolean,
}
export interface ITextTypeTextBoxPlayGroundDefault {
    special_instruction_seq_num: number | null
    additionalFieldList: Iadd[];
    special_instruction_editor: string
    txt_description: string,
    txt_remark: string,
    ckEdior_remark: string,
}
export const initValues: ITextTypeTextBoxPlayGroundDefault = {
    additionalFieldList: [],
    special_instruction_editor: "",
    txt_description: "",
    txt_remark: "",
    ckEdior_remark: "",
    special_instruction_seq_num: 1,

};

const Dms_component_master_text_textbox_playground_segment = (props: IProps) => {
    const vFilter = props?.vFilter
    const [specialSeq, setSpecialSeq] = React.useState<number>()
    const formMethods = useForm<ITextTypeTextBoxPlayGroundDefault>({
        defaultValues: initValues
    });
    const { getValues, reset, handleSubmit, watch, clearErrors, setValue, control } = formMethods;
    const { fields: additionalFieldList, append: additionAdd, remove, update: updateProgress } = useFieldArray({
        name: "additionalFieldList",
        control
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
    React.useEffect(() => {
        if (vFilter) {
            if (vFilter?.special_instruction_seq_num) {
                setSpecialSeq(vFilter?.special_instruction_seq_num)
            }
            reset({
                txt_description: vFilter?.txt_description_normal,
                special_instruction_editor: vFilter?.txt_description_normal,
                additionalFieldList: vFilter.additionalFieldList as unknown as ({ field_number?: number; code?: string; value?: string; label?: string; seq_num?: number } | undefined)[]

            });
        }

    }, [props?.showCommonPreview]);

    return (
        <FormProvider {...formMethods}>
            <Grid container sx={{ ...containerSpacing2CSS }}  >
                <Grid container xs={12} sx={{ order: specialSeq ? specialSeq : 1 }}>
                    {showtextbox && (
                        <Grid xs={12} sm={12} md={12}>
                            <InputRF
                                name="txt_description"
                                label={vFilter?.txt_special_instruction_label_normal}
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
                                {vFilter?.txt_special_instruction_label_normal}
                            </FormLabelAT>
                            <CKEditorClientRF
                                name="special_instruction_editor"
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
                            <CKEditorClientRF name="ckEdior_remark" ></CKEditorClientRF>
                        </Grid>
                    )}
                </Grid>
                {additionalFieldList?.map(
                    (field: { code: string, label: string, status: boolean, seq_num: number | null }, index: number) => {
                        if (field?.status === true) {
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
            </Grid>

        </FormProvider>
    )
}

export default React.memo(Dms_component_master_text_textbox_playground_segment);
Dms_component_master_text_textbox_playground_segment.displayName = "Dms_component_master_text_textbox_playground_segment"