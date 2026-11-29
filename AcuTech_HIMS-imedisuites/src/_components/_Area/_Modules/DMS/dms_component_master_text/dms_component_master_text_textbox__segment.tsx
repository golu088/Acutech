import { DraggableWrapper } from "@acutech_lib/DraggableWrapper";
import { Grid, Stack } from "@mui/joy";
import * as React from "react";
import { IMetaData } from "@acutech_WEP_GLOBAL/EMR/EMR_MetadataWEB/IEMR_MetadataWEB";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import SwitchRF from "@acutech_lib/SwitchRF";
import { FormProvider, useFieldArray, useForm } from "react-hook-form";
import { IDragSeqList } from "@acutech_WEP_FORMS/HCS/hcs_Edischarge_summaryWEB/Ihcs_Edischarge_summaryWEB";
import CKEditorClientRF from "@acutech_lib/CKEditorClientRF";
import update from "immutability-helper";
import { IInstructionform, IStatusField } from "../dms_component_master/Idms_components_master";
import Dms_component_master_special_instruction_segment from "../dms_component_master/dms_component_master_special_instruction_segment";
import ClickAwayListener from "react-click-away-listener";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import { IMasterTextFormTabDetails } from "./Idms_component_master_text_segment";
import { ITextStore, useComponentMasterSection } from "../dms_component_master/dms_component_master_store";
import InputRF from "@acutech_lib/InputRF";

export interface IDragSeqProperty {
    json_specialInstruction?: number | undefined;
    [key: string]: string | number | undefined;
}
export type ISpecialInstruction = {
    special_instruction_details?: IMetaData[] | null | undefined;
} & IStatusField;


interface IProps {
    tabIndex: number | undefined;
    specialInstruction: React.RefObject<IInstructionform>;
    tab_text: IMasterTextFormTabDetails | undefined;
}

export interface IAdditionalFieldCom {
    field_number: number;
    code: string;
    value: string;
    label: string;
    seq_num: number;
    status?: boolean
}

export interface ITextTypeTextBoxDefault {
    special_instruction_seq_num: number | null
    additionalFieldList: IAdditionalFieldCom[];
}

const defaultValue: ITextTypeTextBoxDefault = {
    additionalFieldList: [{
        code: "Sl",
        field_number: 1,
        label: "Sl",
        seq_num: 2,
        status: true,
        value: ""
    }],
    special_instruction_seq_num: 1,
};
const Dms_component_master_text_textbox__segment = (
    {
        ref,
        ...props
    }: IProps & {
        ref: React.RefObject<unknown>;
    }
) => {
    const componentMasterStore = useComponentMasterSection();
    const getTextByIndex = React.useMemo(
        () => componentMasterStore?.getText()[Number(props?.tabIndex)],
        [componentMasterStore?.getText, props?.tabIndex]
    );

    const formMethods = useForm<ITextTypeTextBoxDefault>({
        defaultValues: defaultValue,
    });

    const {
        getValues,
        reset,
        handleSubmit,
        watch,
        setValue,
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
    const [json_specialInstruction, setJson_specialInstruction] = React.useState<ISpecialInstruction>();
    const TEXT: string = "COMPONENT_MASTER_TEXT";
    const { tab_text } = props;
    const [DragSeqList, setDragSeqList] = React.useState<IDragSeqList[]>([]);

    const [dragSeqProperty, setDragSeqProperty] = React.useState<IDragSeqProperty>({});
    React.useEffect(() => {
        if (getTextByIndex) {
            reset({
                ...getTextByIndex,
                additionalFieldList: getTextByIndex.additionalFieldList as unknown as ({ field_number?: number; code?: string; value?: string; label?: string; seq_num?: number } | undefined)[]

            });
        }
    }, [props?.tabIndex]);

    React.useEffect(() => {
        if (tab_text) {
            React.startTransition(() => {
                let vDragListDefaultSeq = [];
                setJson_specialInstruction({
                    ...json_specialInstruction,
                    special_instruction_details: tab_text?.columns
                        ?.lbl_special_instruction?.result ?? [{}],
                    tab_name: tab_text?.tab_name,
                    internal_tab_id: tab_text?.internal_tab_id,
                    tab_internal_control_id: tab_text?.tab_internal_control_id,
                    tab_column_rule_id: tab_text?.tab_column_rule_id,
                    column_rule_id:
                        tab_text?.columns?.lbl_special_instruction?.column_rule_id,
                    column_internal_label_id:
                        tab_text?.columns?.lbl_special_instruction
                            ?.column_internal_label_id,
                    column_internal_control_id:
                        tab_text?.columns?.lbl_special_instruction
                            ?.column_internal_control_id,
                    column_sequence_no:
                        tab_text?.columns?.lbl_special_instruction
                            ?.column_sequence_no,
                    mode:
                        tab_text?.columns?.lbl_special_instruction?.default_mode,
                    display_name_1:
                        tab_text?.columns?.lbl_special_instruction
                            ?.column_display_name_1,
                    display_name_2:
                        tab_text?.columns?.lbl_special_instruction
                            ?.column_display_name_2,
                    display_name_3:
                        tab_text?.columns?.lbl_special_instruction
                            ?.column_display_name_3,
                    hcs_edischarge_summary_detail_id:
                        tab_text?.columns?.lbl_special_instruction
                            ?.hcs_edischarge_summary_detail_id,
                    column_visibility:
                        tab_text?.columns?.lbl_special_instruction
                            ?.column_visibility,
                });

                vDragListDefaultSeq.push({
                    key: "json_specialInstruction",
                    sequence:
                        tab_text?.columns?.lbl_special_instruction
                            ?.column_sequence_no,
                });
                handleOnSetDragSeqList && handleOnSetDragSeqList(vDragListDefaultSeq);
            });
        }
    }, [tab_text]);


    const handleOnSetDragSeqList = React.useCallback(
        (seqList: IDragSeqList[]) => {
            setDragSeqList((prev) => [...prev, ...seqList]);
        },
        []
    );

    const moveCard = React.useCallback((dragIndex: number, hoverIndex: number, handlerName: string) => {
        console.log("DragSeqList11", dragIndex, hoverIndex, handlerName, dragSeqProperty);

        let aaa = update(DragSeqList, {
            $splice: [
                [dragIndex, 1],
                [hoverIndex, 0, DragSeqList[dragIndex]],
            ],
        });

        aaa = aaa.map((x, ind) => ({ ...x, sequence: ind }));
        console.log("aaa", aaa);

        setDragSeqList(aaa);
        var result = Object.fromEntries(
            aaa.map((item) => [item.key, item.sequence])
        );

        setDragSeqProperty(result);
    },
        [DragSeqList]
    );

    React.useEffect(() => {
        const vGetValue = getValues()

        vGetValue?.additionalFieldList && vGetValue?.additionalFieldList.forEach((field) => {
            if (dragSeqProperty.hasOwnProperty(field.code)) {
                field.seq_num = Number(dragSeqProperty[field.code]) ?? field?.seq_num;
            }
        });
        // alert("true")
        componentMasterStore.updateText
            (Number(props?.tabIndex), {
                ...vGetValue, "special_instruction_seq_num": dragSeqProperty.json_specialInstruction,
                "ddl_result_type": "TEXTBOX",
                "swt_is_save_template": getTextByIndex?.swt_is_save_template,
                "swt_is_image_upload": getTextByIndex?.swt_is_image_upload
            });
    }, [dragSeqProperty])
    console.log("vData>>", dragSeqProperty);
    console.log('Matched Field>>', getValues());
    React.useImperativeHandle(ref, () => ({
        addAdditionField: onHandleAddAdditionalFiled,
    }));

    React.useEffect(() => {
        if (getTextByIndex && getTextByIndex.additionalFieldList) {
            handleOnSetDragSeqList([
                {
                    key: getTextByIndex.additionalFieldList[0]?.code,
                    sequence: getTextByIndex.additionalFieldList[0]?.seq_num,
                },
            ]);
        }

    }, [props?.tabIndex])

    const onHandleAddAdditionalFiled = () => {
        const newFieldNumber = Math.max(
            ...Object.values(getTextByIndex?.additionalFieldList || [])
                .filter((value) => {
                    return typeof value === 'object' && value !== null && 'field_number' in value;
                })
                .map((field) => field.field_number),
            0
        ) + 1;
        const code = `ADDITIONAL_${newFieldNumber - 1}`;
        const label = `Additional ${newFieldNumber - 1}`;
        const maxSequence = (getMaxSeq() ?? 0) + 1;
        handleOnSetDragSeqList([
            {
                key: code,
                sequence: maxSequence,
            },
        ]);

        const field: IAdditionalFieldCom = {
            code: code,
            value: "",
            label: label,
            seq_num: maxSequence,
            field_number: newFieldNumber,
            status: true
        };
        console.log("field>>", field);

        componentMasterStore.add_additional_listText(Number(props?.tabIndex), field)

    };

    const getMaxSeq = () => {
        let maxValue: number = 1;

        if (dragSeqProperty && Object.keys(dragSeqProperty).length > 0) {
            const numericValues = Object.values(dragSeqProperty).filter(value => typeof value === 'number') as number[];
            maxValue = numericValues.length > 0 ? Math.max(...numericValues) : 1;
        } else {
            maxValue =
                DragSeqList && DragSeqList?.length > 0
                    ? Math.max(...DragSeqList?.map((x) => x.sequence ?? 0))
                    : 0;
        }
        return maxValue;
    };

    const onClickAway = async () => {
        const vData = getValues()

        vData.special_instruction_seq_num = getTextByIndex?.special_instruction_seq_num ?? 1;

        React.startTransition(async () => {
            if (vData.additionalFieldList) {
                componentMasterStore.updateText(Number(props?.tabIndex), {
                    ...vData,
                    "ddl_result_type": "TEXTBOX",
                    "swt_is_save_template": getTextByIndex?.swt_is_save_template,
                    "swt_is_image_upload": getTextByIndex?.swt_is_image_upload
                })
            }

        });
    };

    return (
        <FormProvider {...formMethods}>
            <ClickAwayListener onClickAway={() => onClickAway()}>
                <Grid container sx={containerSpacing2CSS}>
                    {getTextByIndex?.additionalFieldList?.map(
                        (field: IAdditionalFieldCom, index: number) => {
                            return (

                                <Grid
                                    key={field?.code}
                                    xs={12}
                                    sx={{
                                        order: field?.seq_num,
                                    }}
                                >
                                    <DraggableWrapper
                                        itemType={TEXT}
                                        handlerName={field?.code}
                                        index={field?.seq_num}
                                        moveCard={moveCard}
                                    >
                                        <Grid container
                                            direction="row"
                                            sx={{ display: "flex", justifyContent: "space-between" }}
                                        >
                                            <Grid xs={8}>
                                                <InputRF
                                                    name={`additionalFieldList[${index}].label`}
                                                    variant={"plain"}
                                                >
                                                </InputRF>
                                            </Grid>

                                            <Grid xs={4}
                                                direction="row"
                                                sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 1 }}
                                            >
                                                <FormLabelAT >Status</FormLabelAT>
                                                <SwitchRF
                                                    size="sm"
                                                    name={`additionalFieldList[${index}].status`}
                                                ></SwitchRF>
                                            </Grid >
                                        </Grid >
                                        <Stack>
                                            <CKEditorClientRF
                                                name={`additionalFieldList[${index}].value`}
                                            ></CKEditorClientRF>
                                        </Stack>
                                    </DraggableWrapper>
                                </Grid>
                            );
                        }
                    )}

                    <Grid xs={12} sm={12} md={12}
                        sx={{
                            order: (getTextByIndex as ITextStore)?.special_instruction_seq_num ??
                                1,
                        }}
                    >
                        <DraggableWrapper
                            handlerName={"json_specialInstruction"}
                            itemType={TEXT}
                            index={Number(
                                dragSeqProperty?.json_specialInstruction ??
                                tab_text?.columns?.lbl_special_instruction
                                    ?.column_sequence_no
                            )}
                            moveCard={moveCard}
                        >
                            <Dms_component_master_special_instruction_segment
                                tabIndex={props?.tabIndex}
                                showNormal={true}
                                showAbnormal={false}
                                ref={props?.specialInstruction}
                            ></Dms_component_master_special_instruction_segment>
                        </DraggableWrapper>
                    </Grid>
                </Grid>
            </ClickAwayListener>
        </FormProvider>
    );
};

export default React.memo(Dms_component_master_text_textbox__segment);
Dms_component_master_text_textbox__segment.displayName = "Dms_component_master_text_textbox__segment";
