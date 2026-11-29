"use client"
import { Grid, Option } from '@mui/joy';
import * as React from 'react';
import { IProps } from './Ibms_sponsor_master_section';
import { Itermnotes, useSponsorSection } from './bms_sponsor_master_section_store';
import { FieldErrors, FormProvider, useForm } from 'react-hook-form';
import ClickAwayListener from 'react-click-away-listener';
import { containerSpacing1CSS } from '@acutech_appearance/customStyle';
import SelectRF from '@acutech_lib/SelectRF';
import { Stack } from '@mui/material';
import { FormLabelAT } from '@acutech_lib/FormLabelAT';
import SwitchRF from '@acutech_lib/SwitchRF';
import DatePickerRF from '@acutech_lib/DatePickerRF';
import { v4 as uuidv4 } from "uuid";
import { isParseISODate } from '@acutech_utils/appConstants';
import CKEditorClientRF from '@acutech_lib/CKEditorClientRF';
import { useQuery } from '@tanstack/react-query';
import { GetTermNotesEP } from '@acutech_WEP_GLOBAL/SYM/sym_term_notesWEB/sym_term_notesWEB';
import * as  allVs from "@acutech_utils/validationSchema";
import { toast } from 'react-toastify';

type AddtionalFieldType = "EFFECTIVE_FROM"
export interface ISponsorLocationTermDefault {
    sponsor_location_term_note_id: number | null;
    term_type?: number | null | undefined;
    default_display_on_print: boolean;
    effective_from: Date | null | string;
    effective_to: Date | null | string;
    term_notes: string | null;
    term_note_id: number | null | undefined;


}
const initValues: ISponsorLocationTermDefault = {
    sponsor_location_term_note_id: 0,
    term_type: 0,
    default_display_on_print: true,
    effective_from: null,
    effective_to: null,
    term_notes: '',
    term_note_id: 0
}


const BMS_sponsor_master_location_tab_term_tab_termnotes_segment = (
    {
        ref,
        ...props
    }: IProps & {
        ref: React.RefObject<unknown>;
    }
) => {
    const [Editor, setEditor] = React.useState()
    const sponsorSectionstore = useSponsorSection();
    const columns = props?.tab_sponsor_termcondition_termnotes?.columns;
    const pIndex = props?.pIndex;
    const formMethods = useForm({
        defaultValues: initValues
    });
    const {
        getValues,
        reset,
        handleSubmit,
        getFieldState,
        watch,
        register,
        setFocus,
        setValue,
        formState: { isValid: fromIsValid },
    } = formMethods
    const startDate = watch("effective_from")
    const endDate = watch("effective_to")
    //to be change by sakshi
    const {
        isLoading: isDetailsLoading,
        error: DetailsErrors,
        data: TermNotes,
        refetch: termref,
    } = useQuery({
        queryKey: ["termNotes"],
        refetchOnWindowFocus: false,
        queryFn: async () => {
            return await GetTermNotesEP("CO_TERMS", true, 5, 1);
        },
    });
    const [segmentProperties, setSegmentProperties] = React.useState<{
        isCkEditorLoaded: boolean;
    }>({
        isCkEditorLoaded: false
    });
    const ckeditor = watch("term_notes")
    console.log("ckeditor", ckeditor);
    React.useEffect(() => {
        setFocus("term_notes")
    })
    const locref = props?.Vlocationdata?.reference_id as string;
    React.useImperativeHandle(ref, () => ({
        getData: async () => {
            var param = { data: initValues, isValidated: false };
            await handleSubmit(
                (param1: ISponsorLocationTermDefault) => {
                    param = {
                        data: param1,
                        isValidated: true
                    }
                },
                (param: FieldErrors<ISponsorLocationTermDefault>) => {
                    const fieldError = Object.keys(param)[0] as unknown as ISponsorLocationTermDefault;
                    const eProperty = fieldError as unknown as keyof FieldErrors<ISponsorLocationTermDefault>;
                    toast.error(param[eProperty]?.message);
                }
            )();
            return param;
        },
        clearAll: async () => {
            reset({ ...initValues });
        }

    }), [props.handleOnTabChange]);
    React.useEffect(() => {
        if (props.Vlocationdata && props.Vlocationdata.reference_id) {
            const locationTermNotesData = sponsorSectionstore.getTermNotes(locref, Number(props.pIndex));
            if (locationTermNotesData) {
                reset({
                    sponsor_location_term_note_id: locationTermNotesData[0]?.sponsor_location_term_note_id,
                    term_type: locationTermNotesData[0]?.term_note_id,
                    default_display_on_print: locationTermNotesData[0]?.default_display_on_print,
                    effective_from: isParseISODate(locationTermNotesData[0]?.effective_from ?? ''),
                    effective_to: isParseISODate(locationTermNotesData[0]?.effective_to ?? ''),
                });
                if (locationTermNotesData[0].term_notes) {
                    setValue("term_notes", locationTermNotesData[0].term_notes);
                }
            }
        }
    }, [props.Vlocationdata?.reference_id, props.cIndex, props.sIndex, segmentProperties.isCkEditorLoaded]);

    const locID = props?.Vlocationdata?.sponsor_location_id

    const onClickAway = async () => {
        React.startTransition(async () => {
            const vTermData = getValues()
            const termData = [{
                reference_id: uuidv4(),
                sponsor_location_term_note_id: vTermData.sponsor_location_term_note_id,
                term_note_id: vTermData.term_type,
                term_type: "CO_TERMS",
                term_notes: vTermData.term_notes,
                term_format: "HTML",
                default_display_on_print: vTermData.default_display_on_print,
                effective_from: vTermData.effective_from,
                sponsor_location_id: locID,
                effective_to: vTermData.effective_to,
                location_reference_id: locref,
            }];
            await sponsorSectionstore.addUpdatejson_terms_note_list(Number(pIndex), locref, termData as unknown as Itermnotes[]);
        });
    };
    console.log("term", sponsorSectionstore.getjson_terms_note_list());
    const fieldValidations = React.useCallback((flag: AddtionalFieldType) => {
        const defaultReturn = undefined;
        switch (flag) {
            case "EFFECTIVE_FROM": {
                return columns?.effective_from?.column_visibility &&
                    columns?.effective_from?.column_validation_schema_name ? {
                    ...allVs[columns?.effective_from.column_validation_schema_name as "vsCheckLength"]
                        (columns?.effective_from?.column_display_name_1,
                            columns?.effective_from?.column_not_null)
                } : defaultReturn
            }

        }

    }, [columns])
    return (
        <FormProvider {...formMethods}>
            <ClickAwayListener onClickAway={onClickAway}>
                <Grid container sx={{ ...containerSpacing1CSS }}>
                    {columns?.term_type?.column_visibility && (
                        <Grid sm={6} md={3} xs={6}
                            sx={{ order: columns?.term_type?.column_sequence_no }}>
                            <SelectRF name='term_type'
                                label={columns?.term_type?.column_display_name_1}
                                title={columns?.term_type?.column_tool_tip ?? ''}
                            >
                                {
                                    TermNotes?.data?.map((data: { term_note_id: number, term_type: string }) =>
                                        <Option key={data.term_note_id} value={data.term_note_id}>{data.term_type}</Option>
                                    )
                                }
                            </SelectRF>
                        </Grid>
                    )}
                    {columns?.default_display_on_print?.column_visibility && (
                        <Grid sm={6} md={3} xs={6}
                            sx={{ order: columns?.default_display_on_print?.column_sequence_no }}>
                            <Stack direction={'column'}>
                                <FormLabelAT sx={{ display: "flex", justifyContent: "center" }}>{columns?.default_display_on_print?.column_display_name_1}</FormLabelAT>
                                <SwitchRF name="default_display_on_print" size='sm'
                                    startDecorator={columns?.default_display_on_print?.column_display_name_3} endDecorator={columns?.default_display_on_print?.column_display_name_2}></SwitchRF>
                            </Stack>
                        </Grid>
                    )}
                    {columns?.effective_from?.column_visibility && (
                        <Grid sm={6} md={3} xs={6}
                            sx={{ order: columns?.effective_from?.column_sequence_no }}>
                            <DatePickerRF
                                maxDate={endDate}
                                name='effective_from'
                                isRequired={columns?.effective_from?.column_not_null}
                                rules={fieldValidations("EFFECTIVE_FROM")}
                                label={columns?.effective_from?.column_display_name_1}
                                title={columns?.effective_from?.column_tool_tip ?? ''}
                                formControlSx={{
                                    "& .MuiInput-root": {
                                        width: "100%",
                                    },
                                }}></DatePickerRF>
                        </Grid>
                    )}
                    {columns?.effective_to?.column_visibility && (
                        <Grid sm={6} md={3} xs={6}
                            sx={{ order: columns?.effective_to?.column_sequence_no }}>
                            <DatePickerRF
                                minDate={startDate}
                                name='effective_to'
                                label={columns?.effective_to?.column_display_name_1}
                                title={columns?.effective_to?.column_tool_tip ?? ''}
                                formControlSx={{
                                    "& .MuiInput-root": {
                                        width: "100%",
                                    },
                                }}></DatePickerRF>
                        </Grid>
                    )}
                    {columns?.term_notes?.column_visibility && (
                        <Grid sm={12} md={12} xs={12}
                            sx={{ order: columns?.term_notes?.column_sequence_no }}>
                            <CKEditorClientRF
                                label={columns?.term_notes?.column_display_name_1}
                                title={columns?.term_notes?.column_tool_tip ?? ''}
                                name="term_notes"></CKEditorClientRF>
                        </Grid>
                    )}
                </Grid>
            </ClickAwayListener>
        </FormProvider >
    )
}
export default React.memo(BMS_sponsor_master_location_tab_term_tab_termnotes_segment);
BMS_sponsor_master_location_tab_term_tab_termnotes_segment.displayName = "BMS_sponsor_master_location_tab_term_tab_termnotes_segment"
