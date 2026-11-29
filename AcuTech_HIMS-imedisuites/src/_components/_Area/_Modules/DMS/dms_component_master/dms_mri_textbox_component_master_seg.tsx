import { DraggableWrapper } from "@acutech_lib/DraggableWrapper";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import {
    Grid, Stack
} from "@mui/joy";
import * as React from "react";

import { IMetaData } from "@acutech_WEP_GLOBAL/EMR/EMR_MetadataWEB/IEMR_MetadataWEB";
import {
    containerSpacing2CSS
} from "@acutech_appearance/customStyle";
import SwitchRF from "@acutech_lib/SwitchRF";
import {
    FieldErrors,
    FormProvider,
    useFieldArray,
    useForm,
} from "react-hook-form";
import {
    IDragSeqList
} from "@acutech_WEP_FORMS/HCS/hcs_Edischarge_summaryWEB/Ihcs_Edischarge_summaryWEB";
import CKEditorClientRF from "@acutech_lib/CKEditorClientRF";
import update from "immutability-helper";
import { toast } from "react-toastify";
import { IInstructionform, ISlField, IStatusField } from "../dms_component_master/Idms_components_master";
import Dms_component_master_special_instruction_segment from "../dms_component_master/dms_component_master_special_instruction_segment";
import { useComponentMasterSection } from "./dms_component_master_store";
import ClickAwayListener from "react-click-away-listener";
import { IMasterMRIFormTabDetails } from "./Idms_component_master_mri_segment";
import InputRF from "@acutech_lib/InputRF";
type AdditionalFieldType =
    | "HEADER"
    | "SL"
    | "INVESTIGATION"
    | "UOM"
    | "RESULT"
    | "POSTFIX"
    | "METHOLOGY"
    | "STATUS";

export interface IDragSeqProperty {
    json_specialInstruction?: number | undefined;
    [key: string]: string | number | undefined;
}



export type ISl = {
    sl?: IMetaData[] | null | undefined;
} & ISlField;
export type ISpecialInstruction = {
    special_instruction_details?: IMetaData[] | null | undefined;
} & IStatusField;

interface IProps {

    testType: string,
    tabIndex: number,
    specialInstruction: React.RefObject<IInstructionform>;
    tab_mri: IMasterMRIFormTabDetails | undefined;
    metaDataList: [];
}

export interface IAdditionalFieldCom {
    field_number: number;
    code: string;
    value: string;
    label: string;
    seq_num: number;
    swt_status?: boolean

}

export interface IMRITextBoxDefault {
    additionalFieldList: IAdditionalFieldCom[];
    special_instruction_sequence_no: number,
}

const defaultValue: IMRITextBoxDefault = {
    additionalFieldList: [
        {
            code: "ADDITIONAL_1",
            value: "",
            label: "Additional 1",
            seq_num: 0,
            swt_status: true,
            field_number: 1,
        },


    ],
    special_instruction_sequence_no: 1
};
const Dms_mri_textbox_component_master_seg = (
    {
        ref,
        ...props
    }: IProps & {
        ref: React.RefObject<unknown>;
    }
) => {
    const [shouldFocusErrors, setshouldFocusErrors] = React.useState(true);
    const formMethods = useForm<IMRITextBoxDefault>({
        defaultValues: defaultValue,
        shouldFocusError: shouldFocusErrors,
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

    const componentMasterStore = useComponentMasterSection();
    const getMRI = React.useMemo(
        () => componentMasterStore?.getMRI(),
        [componentMasterStore?.getMRI]
    );
    const getXrayByIndex = React.useMemo(
        () => componentMasterStore?.getMRI()[Number(props?.tabIndex)],
        [componentMasterStore?.getMRI, props?.tabIndex]
    );
    console.log("getXrayByIndex", getXrayByIndex);

    const [json_sl, setJson_sl] = React.useState<ISl>();
    const [json_specialInstruction, setJson_specialInstruction] = React.useState<
        ISpecialInstruction
    >();
    const XRAY: string = "COMPONENT_MASTER_XRAY";

    const { tab_mri } = props;

    const [DragSeqList, setDragSeqList] = React.useState<IDragSeqList[]>([]);
    const [dragSeqProperty, setDragSeqProperty] = React.useState<IDragSeqProperty>({

    });

    const handleOnSetDragSeqList = React.useCallback(
        (seqList: IDragSeqList[]) => {
            setDragSeqList((prev) => [...prev, ...seqList]);
        },
        []
    );

    const moveCard = React.useCallback(
        (dragIndex: number, hoverIndex: number, handlerName: string) => {
            let aaa = update(DragSeqList, {
                $splice: [
                    [dragIndex, 1],
                    [hoverIndex, 0, DragSeqList[dragIndex]],
                ],
            });

            aaa = aaa.map((x, ind) => ({ ...x, sequence: ind }));
            setDragSeqList(aaa);
            var result = Object.fromEntries(
                aaa.map((item) => [item.key, item.sequence])
            );

            setDragSeqProperty(result);
        },
        [DragSeqList]
    );

    React.useEffect(() => {
        if (tab_mri) {
            React.startTransition(() => {
                let vDragListDefaultSeq = [];
                setJson_specialInstruction({
                    ...json_specialInstruction,
                    special_instruction_details: tab_mri?.columns
                        ?.lbl_special_instruction?.result ?? [{}],
                    tab_name: tab_mri?.tab_name,
                    internal_tab_id: tab_mri?.internal_tab_id,
                    tab_internal_control_id: tab_mri?.tab_internal_control_id,
                    tab_column_rule_id: tab_mri?.tab_column_rule_id,
                    column_rule_id:
                        tab_mri?.columns?.lbl_special_instruction?.column_rule_id,
                    column_internal_label_id:
                        tab_mri?.columns?.lbl_special_instruction
                            ?.column_internal_label_id,
                    column_internal_control_id:
                        tab_mri?.columns?.lbl_special_instruction
                            ?.column_internal_control_id,
                    column_sequence_no:
                        tab_mri?.columns?.lbl_special_instruction
                            ?.column_sequence_no,
                    mode:
                        tab_mri?.columns?.lbl_special_instruction?.default_mode,
                    display_name_1:
                        tab_mri?.columns?.lbl_special_instruction
                            ?.column_display_name_1,
                    display_name_2:
                        tab_mri?.columns?.lbl_special_instruction
                            ?.column_display_name_2,
                    display_name_3:
                        tab_mri?.columns?.lbl_special_instruction
                            ?.column_display_name_3,
                    hcs_edischarge_summary_detail_id:
                        tab_mri?.columns?.lbl_special_instruction
                            ?.hcs_edischarge_summary_detail_id,
                    column_visibility:
                        tab_mri?.columns?.lbl_special_instruction
                            ?.column_visibility,
                });

                vDragListDefaultSeq.push({
                    key: "json_specialInstruction",
                    sequence:
                        tab_mri?.columns?.lbl_special_instruction
                            ?.column_sequence_no,
                });
                handleOnSetDragSeqList && handleOnSetDragSeqList(vDragListDefaultSeq);
            });
        }
    }, [tab_mri]);

    const statusOptions = [
        { value: "active", label: "Active" },
        { value: "inactive", label: "Inactive" },
    ];
    const [additionalFieldsByTab, setAdditionalFieldsByTab] = React.useState<{
        additionalData: IAdditionalFieldCom[];
    }>({
        additionalData: [],
    });
    React.useImperativeHandle(ref, () => ({
        getData: async (valid: boolean) => {
            let xrayTextbox
            await handleSubmit(
                (param1: IMRITextBoxDefault) => {
                    let data = {
                        additionalFieldList: param1?.additionalFieldList,
                    };
                    xrayTextbox = data
                },

                (param: FieldErrors<IMRITextBoxDefault>) => {
                    setshouldFocusErrors(valid);
                    if (valid) {
                        const fieldError = (Object.keys(
                            param
                        )[0] as unknown) as IMRITextBoxDefault;
                        const eProperty = (fieldError as unknown) as keyof FieldErrors<
                            IMRITextBoxDefault
                        >;
                        toast.error(param[eProperty]?.message);
                    }
                }
            )();

            let sequence_no = dragSeqProperty;
            return {
                xrayTextbox,
                sequence_no,
            };
        },
        addAdditionField: onHandleAddAdditionalFiled,
    }));

    let columns = tab_mri?.columns;

    //     (Flag: AdditionalFieldType) => {
    //         const defaultReturn = undefined;
    //         switch (Flag) {
    //             case "HEADER": {
    //                 return columns?.swt_header?.column_visibility &&
    //                     columns?.swt_header?.column_validation_schema_name
    //                     ? {
    //                         ...allVs[
    //                             columns?.swt_header
    //                                 ?.column_validation_schema_name as "vsCheckLength"
    //                         ](
    //                             columns?.swt_header?.column_display_name_1,
    //                             columns?.swt_header?.column_not_null
    //                         ),
    //                     }
    //                     : defaultReturn;
    //             }
    //             case "SL": {
    //                 return columns?.swt_sl?.column_visibility &&
    //                     columns?.swt_sl?.column_validation_schema_name
    //                     ? {
    //                         ...allVs[
    //                             columns?.swt_sl
    //                                 ?.column_validation_schema_name as "vsCheckSelect"
    //                         ](
    //                             columns?.swt_sl?.column_display_name_1,
    //                             columns?.swt_sl?.column_not_null
    //                         ),
    //                     }
    //                     : defaultReturn;
    //             }
    //             case "INVESTIGATION": {
    //                 return columns?.swt_investigation?.column_visibility &&
    //                     columns?.swt_investigation?.column_validation_schema_name
    //                     ? {
    //                         ...allVs[
    //                             columns?.swt_investigation
    //                                 ?.column_validation_schema_name as "vsCheckLength"
    //                         ](
    //                             columns?.swt_investigation?.column_display_name_1,
    //                             columns?.swt_investigation?.column_not_null
    //                         ),
    //                     }
    //                     : defaultReturn;
    //             }
    //             case "RESULT": {
    //                 return columns?.swt_result?.column_visibility &&
    //                     columns?.swt_result?.column_validation_schema_name
    //                     ? {
    //                         ...allVs[
    //                             columns?.swt_result
    //                                 ?.column_validation_schema_name as "vsCheckLength"
    //                         ](
    //                             columns?.swt_result?.column_display_name_1,
    //                             columns?.swt_result?.column_not_null
    //                         ),
    //                     }
    //                     : defaultReturn;
    //             }

    //             case "UOM": {
    //                 return columns?.swt_uom?.column_visibility &&
    //                     columns?.swt_uom?.column_validation_schema_name
    //                     ? {
    //                         ...allVs[
    //                             columns?.swt_uom
    //                                 ?.column_validation_schema_name as "vsCheckLength"
    //                         ](
    //                             columns?.swt_uom?.column_display_name_1,
    //                             columns?.swt_uom?.column_not_null
    //                         ),
    //                     }
    //                     : defaultReturn;
    //             }
    //             case "POSTFIX": {
    //                 return columns?.swt_postfix?.column_visibility &&
    //                     columns?.swt_postfix?.column_validation_schema_name
    //                     ? {
    //                         ...allVs[
    //                             columns?.swt_postfix
    //                                 ?.column_validation_schema_name as "vsCheckLength"
    //                         ](
    //                             columns?.swt_postfix?.column_display_name_1,
    //                             columns?.swt_postfix?.column_not_null
    //                         ),
    //                     }
    //                     : defaultReturn;
    //             }
    //             case "METHOLOGY": {
    //                 return columns?.swt_methology?.column_visibility &&
    //                     columns?.swt_methology?.column_validation_schema_name
    //                     ? {
    //                         ...allVs[
    //                             columns?.swt_methology
    //                                 ?.column_validation_schema_name as "vsCheckLength"
    //                         ](
    //                             columns?.swt_methology?.column_display_name_1,
    //                             columns?.swt_methology?.column_not_null
    //                         ),
    //                     }
    //                     : defaultReturn;
    //             }

    //             case "STATUS": {
    //                 return columns?.swt_status?.column_visibility &&
    //                     columns?.swt_status?.column_validation_schema_name
    //                     ? {
    //                         ...allVs[
    //                             columns?.swt_status
    //                                 ?.column_validation_schema_name as "vsCheckLength"
    //                         ](
    //                             columns?.swt_status?.column_display_name_1,
    //                             columns?.swt_status?.column_not_null
    //                         ),
    //                     }
    //                     : defaultReturn;
    //             }
    //         }
    //     },
    //     [columns]
    // );
    React.useEffect(() => {
        handleOnSetDragSeqList([
            {
                key: 'ADDITIONAL_1',
                sequence: 0,
            },
        ]);
    }, [])

    const onHandleAddAdditionalFiled = () => {
        const newFieldNumber = Math.max(...Object.values(getXrayByIndex?.additionalFieldList || []).map((field) => field.field_number), 0) + 1;
        const code = `ADDITIONAL_${newFieldNumber}`;
        const label = `Additional ${newFieldNumber}`;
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
            swt_status: true
        };

        addAdditionalField(field);
        componentMasterStore.add_additional_list_MRI(Number(props?.tabIndex), field)

    };
    const getMaxSeq = () => {
        let maxValue: number = 1;

        if (dragSeqProperty && Object.keys(dragSeqProperty).length > 0) {
            const numericValues = (Object.values(dragSeqProperty).filter(value => typeof value === 'number')) as number[];
            maxValue = numericValues.length > 0 ? Math.max(...numericValues) : 1;
        } else {
            maxValue =
                DragSeqList && DragSeqList?.length > 0
                    ? Math.max(...DragSeqList?.map((x) => x.sequence ?? 0))
                    : 0;
        }
        return maxValue;
    };


    React.useEffect(() => {
        if (getXrayByIndex) {
            reset({
                ...getXrayByIndex,
                additionalFieldList: getXrayByIndex.additionalFieldList as unknown as ({ field_number?: number; code?: string; value?: string; label?: string; seq_num?: number } | undefined)[]

            });
        }
    }, [props?.tabIndex]);

    React.useEffect(() => {
        const vGetValue = getValues()
        vGetValue?.additionalFieldList?.forEach((field) => {
            if (dragSeqProperty.hasOwnProperty(field.code)) {
                field.seq_num = Number(dragSeqProperty[field.code]) ?? field?.seq_num;
            }
        });
        componentMasterStore.updateMRI(Number(props?.tabIndex), { ...vGetValue, "special_instruction_sequence_no": dragSeqProperty?.json_specialInstruction, "swt_is_image_upload": getXrayByIndex?.swt_is_image_upload, "swt_is_save_tamplate": getXrayByIndex?.swt_is_save_tamplate });



    }, [dragSeqProperty])

    const onClickAway = async () => {
        const vData = getValues()
        console.log("vData>>", vData, dragSeqProperty);
        React.startTransition(async () => {
            if (vData.additionalFieldList) {
                componentMasterStore.updateMRI(Number(props?.tabIndex), {
                    ...vData,
                    "special_instruction_sequence_no": dragSeqProperty?.json_specialInstruction, "ddl_result_type": "Text Box", "swt_is_image_upload": getXrayByIndex?.swt_is_image_upload, "swt_is_save_tamplate": getXrayByIndex?.swt_is_save_tamplate
                })
            }

        });

    };

    return (
        <ClickAwayListener onClickAway={() => onClickAway()}>
            <FormProvider {...formMethods}>

                <Grid container sx={containerSpacing2CSS}>
                    {getXrayByIndex?.additionalFieldList?.map(
                        (field: IAdditionalFieldCom, index: number) => {
                            return (
                                <Grid
                                    key={field?.code}
                                    xs={12}
                                    sx={{
                                        order:
                                            dragSeqProperty[field?.code as "json_status"] ??
                                            field?.seq_num,
                                    }}
                                >
                                    <DraggableWrapper
                                        itemType={XRAY}
                                        handlerName={field?.code}
                                        index={
                                            Number(dragSeqProperty[field?.code as "json_status"]) ??
                                            field?.seq_num
                                        }
                                        moveCard={moveCard}
                                    >
                                        <Grid container
                                            direction="row"
                                            sx={{ display: "flex", justifyContent: "space-between" }}
                                        >
                                            <Grid xs={7} sm={8}>
                                                <InputRF
                                                    name={`additionalFieldList[${index}].label`}
                                                    variant="plain"
                                                >
                                                </InputRF>
                                            </Grid>

                                            <Grid xs={5} sm={4}
                                                direction="row"
                                                sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 1 }}
                                            >
                                                <FormLabelAT >Status</FormLabelAT>
                                                <SwitchRF
                                                    size="sm"
                                                    name={`additionalFieldList[${index}].swt_status`}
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

                    {tab_mri?.columns?.lbl_special_instruction
                        ?.column_visibility && (
                            <Grid
                                xs={12}
                                sm={12}
                                md={12}
                                sx={{
                                    order: getXrayByIndex?.special_instruction_sequence_no ?? 1
                                    // dragSeqProperty?.json_specialInstruction ??
                                    // json_specialInstruction?.column_sequence_no,
                                }}
                            >
                                <DraggableWrapper
                                    handlerName={"json_specialInstruction"}
                                    itemType={XRAY}
                                    index={Number(
                                        dragSeqProperty?.json_specialInstruction ??
                                        tab_mri?.columns?.lbl_special_instruction
                                            ?.column_sequence_no
                                    )}
                                    moveCard={moveCard}
                                >
                                    <Dms_component_master_special_instruction_segment
                                        showNormal={true}
                                        showAbnormal={false}
                                        ref={props?.specialInstruction}
                                        tabIndex={props?.tabIndex}
                                        testType={props.testType}
                                    ></Dms_component_master_special_instruction_segment>
                                </DraggableWrapper>
                            </Grid>
                        )}
                </Grid>

            </FormProvider>
        </ClickAwayListener>
    );
};

export default React.memo(Dms_mri_textbox_component_master_seg);
Dms_mri_textbox_component_master_seg.displayName = "Dms_mri_textbox_component_master_seg";
