/*
 * @Author: Pradum Kumar
 * @Date: 2026-08-29 00:00:00
 * @Last Modified by: Pradum Kumar
 * @Last Modified time: 2026-08-29 00:00:00
 */
import * as React from "react";
import { IEDishchargeTabDetails } from "@acutech_WEP_FORMS/HCS/hcs_Edischarge_summaryWEB/Ihcs_EdischargeFormRulesWEB";
import { Box, Button, Divider, Grid } from "@mui/joy";
import { DraggableWrapper } from "@acutech_lib/DraggableWrapper";
import {
    IAddState,
    IDefaultValue,
    IDischargeAdvice,
    IDragSeqList,
    IDragSeqProperty,
} from "@acutech_WEP_FORMS/HCS/hcs_Edischarge_summaryWEB/Ihcs_Edischarge_summaryWEB";
import { IUserInputMethod } from "../../../../Interface/IAutoCompleteInputBoxt";
import {
    Loader,
    getBoxData,
    isAutoCompleteInputBoxNull,
    lengthCheck,
} from "./hcs_patient_edischarge_summary_section";
import { IEDishchargeAdditionalField } from "@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/ISYM_FormsRulesWEB";
import { FieldArrayWithId } from "react-hook-form";
import { toast } from "react-toastify";
import dynamic from "next/dynamic";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import { containerSpacing1CSS } from "@acutech_appearance/customStyle";
import AddIcon from "@mui/icons-material/Add";
import { iconSize_13px } from "@acutech_appearance/iconSize";

const AutoCompleteInputBox = dynamic(
    () => import("@acutech_lib/AutoCompleteInputBox"),
    {
        loading: () => <Loader></Loader>,
        ssr: false,
    }
);

interface IProps {
    tba_advice: IEDishchargeTabDetails | undefined;
    metaDataList: [];
    additionalFieldList: FieldArrayWithId<IDefaultValue,
        "additionalFieldList",
        "id"
    >[];
    onEPrescriptionInputBoxChange: (arg0: JSON) => void;
    addState: IAddState;
    moveCard: (
        dragIndex: number,
        hoverIndex: number,
        handlerName: string
    ) => void;
    dragSeqProperty: IDragSeqProperty;
    DragSeqList: IDragSeqList[];
    handleOnSetDragSeqList: (seqList: IDragSeqList[]) => void;
    handleOnUpdateAdditionalList: (
        column_visibility: boolean,
        tab_name: string
    ) => void;
    isDisabled: boolean;
    refreshKey: string | undefined;
}

interface IAdviceSegmentResponse {
    json_discharge_advice?: any;
    [key: string]: any;
}

interface IAdviceSegmentRef {
    getData(): IAdviceSegmentResponse | undefined;
    clearAll: () => void;
}

const Hcs_patient_edischarge_advice_segment = (
    {
        ref,
        isDisabled,
        refreshKey,
        ...props
    }: IProps & {
        ref: React.RefObject<unknown>;
    }
) => {
    const EDISHCHARGE_SUMMERY_ADVICE_SEGMENT: string =
        "EDISHCHARGE_SUMMERY_ADVICE_SEGMENT";

    const {
        json_additional_1,
        json_additional_2,
        json_additional_3,
        json_additional_4,
        json_additional_5,
        json_additional_6,
        json_additional_7,
        json_additional_8,
        json_additional_9,
        json_additional_10,
    } = props?.addState;

    const {
        dragSeqProperty,
        DragSeqList,
        moveCard,
        handleOnSetDragSeqList,
        tba_advice,
        handleOnUpdateAdditionalList,
    } = props;

    const [json_discharge_advice, setJson_discharge_advice] = React.useState<IDischargeAdvice> ();

    React.useEffect(() => {
        if (tba_advice) {
            React.startTransition(() => {
                let vDragListDefaultSeq = [];

                setJson_discharge_advice({
                    ...json_discharge_advice,
                    discharge_advice:
                        tba_advice?.columns?.lib_discharge_advice?.result ?? [{}],
                    tab_name: tba_advice?.tab_name,
                    internal_tab_id: tba_advice?.internal_tab_id,
                    tab_internal_control_id: tba_advice?.tab_internal_control_id,
                    tab_column_rule_id: tba_advice?.tab_column_rule_id,
                    column_rule_id: null,
                    column_internal_label_id:
                        tba_advice?.columns?.lib_discharge_advice
                            ?.column_internal_label_id,
                    column_internal_control_id:
                        tba_advice?.columns?.lib_discharge_advice
                            ?.column_internal_control_id,
                    column_sequence_no:
                        tba_advice?.columns?.lib_discharge_advice?.column_sequence_no,
                    mode: tba_advice?.columns?.lib_discharge_advice?.default_mode,
                    display_name_1:
                        tba_advice?.columns?.lib_discharge_advice?.column_display_name_1,
                    display_name_2:
                        tba_advice?.columns?.lib_discharge_advice?.column_display_name_2,
                    display_name_3:
                        tba_advice?.columns?.lib_discharge_advice?.column_display_name_3,
                    hcs_edischarge_summary_detail_id:
                        tba_advice?.columns?.lib_discharge_advice
                            ?.hcs_edischarge_summary_detail_id,
                    column_visibility:
                        tba_advice?.columns?.lib_discharge_advice?.column_visibility,
                    rule_code:
                        tba_advice?.columns?.lib_discharge_advice?.column_rule_code,
                });

                vDragListDefaultSeq.push({
                    key: "json_discharge_advice",
                    sequence:
                        tba_advice?.columns?.lib_discharge_advice?.column_sequence_no,
                });

                handleOnSetDragSeqList(vDragListDefaultSeq);
            });
        }
    }, [tba_advice, refreshKey]);

    const onEPrescriptionInputBoxChange = React.useCallback(
        (data: any) => {
            if (data.For === "json_discharge_advice") {
                setJson_discharge_advice({
                    ...json_discharge_advice,
                    discharge_advice: getBoxData(data),
                    ...columnData(data),
                });
            }
        },
        [json_discharge_advice]
    );

    React.useImperativeHandle(
        ref,
        () => ({
            getData: () => {
                const isValid = validateInputBox();

                if (!isValid) return undefined;

                return getData();
            },
            clearAll: () => {
                clearAll();
            },
        }),
        [
            json_discharge_advice,
            tba_advice,
            json_additional_1,
            json_additional_2,
            json_additional_3,
            json_additional_4,
            json_additional_5,
            json_additional_6,
            json_additional_7,
            json_additional_8,
            json_additional_9,
            json_additional_10,
            DragSeqList,
        ]
    );

    const getData = () => {
        return {
            json_discharge_advice: JSON.stringify([
                {
                    ...json_discharge_advice,
                    column_sequence_no:
                        dragSeqProperty?.json_discharge_advice ??
                        tba_advice?.columns?.lib_discharge_advice?.column_sequence_no,
                },
            ]),
        };
    };

    const validateInputBox = () => {
        let isValid: boolean = true;

        if (
            tba_advice?.columns?.lib_discharge_advice?.column_visibility &&
            tba_advice?.columns?.lib_discharge_advice?.column_not_null &&
            isAutoCompleteInputBoxNull(json_discharge_advice?.discharge_advice)
        ) {
            showInfoToast(
                tba_advice?.columns?.lib_discharge_advice?.column_display_name_1
            );
            isValid = false;
            return isValid;
        }

        if (
            !lengthCheck(
                json_discharge_advice?.display_name_1 ?? "",
                json_discharge_advice?.discharge_advice,
                tba_advice?.columns?.lib_discharge_advice?.column_length_max_size
            )
        ) {
            isValid = false;
            return isValid;
        }

        return isValid;
    };

    const showInfoToast = (label: string | null | undefined) => {
        toast.warning(`Please fill ${label ?? ""} Box.`);
    };

    const clearAll = () => {
        setJson_discharge_advice({
            ...json_discharge_advice,
            discharge_advice: [{}],
        });
    };

    const columnData = (data: any) => {
        return {
            mode: data?.mode,
            display_name_1: data?.labelName,
            display_name_2: "",
            display_name_3: "",
        };
    };

    return (
        <LayoutSet2
            title={tba_advice?.tab_display_name_1}
            expanded={true}
            unmountOnExit={false}
        >
            <Grid container sx={containerSpacing1CSS}>
                {tba_advice?.columns?.lib_discharge_advice?.column_visibility && (
                    <Grid
                        xs={12}
                        sx={{
                            order:
                                dragSeqProperty?.json_discharge_advice ??
                                tba_advice?.columns?.lib_discharge_advice?.column_sequence_no,
                        }}
                    >
                        <DraggableWrapper
                            itemType={EDISHCHARGE_SUMMERY_ADVICE_SEGMENT}
                            handlerName={"json_discharge_advice"}
                            index={Number(
                                dragSeqProperty?.json_discharge_advice ??
                                tba_advice?.columns?.lib_discharge_advice?.column_sequence_no
                            )}
                            moveCard={moveCard}
                        >
                            <AutoCompleteInputBox
                                key={"json_discharge_advice"}
                                toolbarHide={isDisabled}
                                label={
                                    tba_advice?.columns?.lib_discharge_advice
                                        ?.column_display_name_1
                                }
                                defaultSpokenLanguage={
                                    tba_advice?.columns?.lib_discharge_advice
                                        ?.column_default_value
                                }
                                selectedMode={
                                    IUserInputMethod[
                                    tba_advice?.columns?.lib_discharge_advice
                                        ?.default_mode as "AUTOCOMPLETE"
                                    ]
                                }
                                For={"json_discharge_advice"}
                                onBlur={onEPrescriptionInputBoxChange}
                              //  toggleHide={true}
                                toggleDisabled={
                                    (json_discharge_advice?.hcs_edischarge_summary_detail_id ??
                                        0) > 0 &&
                                    !isAutoCompleteInputBoxNull(
                                        json_discharge_advice?.discharge_advice
                                    )
                                }
                                selectedValue={json_discharge_advice?.discharge_advice as []}
                                list={props?.metaDataList as []}
                            ></AutoCompleteInputBox>
                        </DraggableWrapper>
                    </Grid>
                )}
                
            </Grid>
        </LayoutSet2>
    );
};

export default React.memo(Hcs_patient_edischarge_advice_segment);
Hcs_patient_edischarge_advice_segment.displayName =
    "hcs_patient_edischarge_advice_segment";