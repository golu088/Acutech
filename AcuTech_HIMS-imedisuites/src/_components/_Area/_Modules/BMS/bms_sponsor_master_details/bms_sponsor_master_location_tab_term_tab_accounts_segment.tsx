"use client"
import InputRF from '@acutech_lib/InputRF';
import EditIcon from '@mui/icons-material/Edit';
import { Box, Grid, IconButton } from '@mui/joy';
import * as React from 'react';
import { iconSize_15px } from '@acutech_appearance/iconSize';
import { IProps, ISponsorMasterDetailsDefault } from './Ibms_sponsor_master_section';
import Fms_account_combination_popup_segment from '@acutech_modules/FMS/fms_account_combinations/fms_account_combination_popup_segment';
import { FieldErrors, FormProvider, useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { IAccountCombinationDetailsDefault } from '@acutech_modules/FMS/fms_account_combinations/Ifms_account_combinations_section';
import { ISponsorlocList, useSponsorSection } from './bms_sponsor_master_section_store';
import { containerSpacing2CSS } from '@acutech_appearance/customStyle';
import Loader2 from '../../../../_Layouts/Loader2';
import ClickAwayListener from 'react-click-away-listener';
import * as allVs from "@acutech_utils/validationSchema";

type AddtionalFieldType = "REVENUE_ACCOUNT" | "RECEIVABLE_ACCOUNT" | "DESCRIPTION"
const defaultValue: ISponsorMasterDetailsDefault = {
    hdn_revenue_account_id: null,
    hdn_receivable_account_id: null,
    txt_account_description: '',
    txt_revenue_account: '',
    txt_receivable_account: '',
}
interface IData {
    param: IAccountCombinationDetailsDefault[]
}
const BMS_sponsor_master_location_tab_term_tab_accounts_segment = (
    {
        ref,
        ...props
    }: IProps & {
        ref: React.RefObject<unknown>;
    }
) => {
    const sponsorSectionstore = useSponsorSection();
    const pIndex = props?.pIndex;
    const columns = props?.tab_sponsor_termcondition_account?.columns;
    console.log("location", props?.locationData);

    const formMethods = useForm({
        defaultValues: defaultValue
    });
    const {
        getValues,
        reset,
        handleSubmit,
        getFieldState,
        watch,
        register,
        setValue,
        setFocus,
        formState: { isValid: fromIsValid },
    } = formMethods;

    React.useImperativeHandle(ref, () => ({
        getData: async () => {
            var param = { data: defaultValue, isValidated: false };
            await handleSubmit(
                (param1: ISponsorMasterDetailsDefault) => {
                    param = {
                        data: param1,
                        isValidated: true
                    }
                },
                (param: FieldErrors<ISponsorMasterDetailsDefault>) => {
                    const fieldError = Object.keys(param)[0] as unknown as ISponsorMasterDetailsDefault;
                    const eProperty = fieldError as unknown as keyof FieldErrors<ISponsorMasterDetailsDefault>;
                    toast.error(param[eProperty]?.message);
                }
            )();
            return param;
        },
        clearAll: async () => {
            reset({ ...defaultValue });
        }

    }), [props.handleOnTabChange]);


    const [segmentProperties, setSegmentProperties] = React.useState({
        isRevenueModelShow: false,
        isReceivableModelShow: false,
        popup_flag: '',
        modal_flag: ''
    })

    const handleRevenueEditClick = () => {
        setSegmentProperties({ ...segmentProperties, isRevenueModelShow: true, popup_flag: 'Revenue' });
    };

    const handleReceivableEditClick = () => {
        setSegmentProperties({ ...segmentProperties, isReceivableModelShow: true, popup_flag: 'Liabilities' });
    };

    const onHandlePopupClose = React.useCallback(() => {
        setSegmentProperties({ ...segmentProperties, isRevenueModelShow: false, isReceivableModelShow: false });
    }, [segmentProperties.isReceivableModelShow, segmentProperties.isRevenueModelShow])

    const accountComSelectedData = React.useCallback((flag?: string, data?: IData) => {
        console.log('datadata', data, flag);

        if (flag === 'Revenue') {
            setValue('txt_revenue_account', data?.param[0]?.account_combination_name);
            setValue('hdn_revenue_account_id', data?.param[0]?.account_combination_id);
        }
        if (flag === 'Liabilities') {
            setValue('txt_receivable_account', data?.param[0]?.account_combination_name);
            setValue('hdn_receivable_account_id', data?.param[0]?.account_combination_id);
        }

        console.log("accountComSelectedData", flag, data);
    }, [])
    React.useEffect(() => {
        if (props.Vlocationdata && props.Vlocationdata.reference_id) {
            const storeLocationTab = sponsorSectionstore.getTermlocation(Number(props.pIndex));
            if (storeLocationTab) {
                setFocus("txt_revenue_account")
                reset({ ...storeLocationTab })
            }
        }
    }, [props.Vlocationdata?.reference_id, props.cIndex, props.sIndex]);
    const onClickAway = async () => {
        React.startTransition(() => {
            const vValues = getValues();
            sponsorSectionstore.setjson_bms_sponsor_location_list(Number(pIndex), vValues as ISponsorlocList);
        })

    }
    const fieldValidations = React.useCallback((flag: AddtionalFieldType) => {
        const defaultReturn = undefined;
        switch (flag) {
            case "REVENUE_ACCOUNT": {
                return columns?.txt_revenue_account?.column_visibility &&
                    columns?.txt_revenue_account?.column_validation_schema_name ? {
                    ...allVs[columns?.txt_revenue_account.column_validation_schema_name as "vsCheckLength"]
                        (columns?.txt_revenue_account?.column_display_name_1,
                            columns?.txt_revenue_account?.column_not_null)
                } : defaultReturn
            }
            case "RECEIVABLE_ACCOUNT": {
                return columns?.txt_receivable_account?.column_visibility &&
                    columns?.txt_receivable_account?.column_validation_schema_name ? {
                    ...allVs[columns?.txt_receivable_account.column_validation_schema_name as "vsCheckLength"]
                        (columns?.txt_receivable_account?.column_display_name_1,
                            columns?.txt_receivable_account?.column_not_null)
                } : defaultReturn
            }
            case "DESCRIPTION": {
                return columns?.txt_account_description?.column_visibility &&
                    columns?.txt_account_description?.column_validation_schema_name ? {
                    ...allVs[columns?.txt_account_description.column_validation_schema_name as "vsCheckLength"]
                        (columns?.txt_account_description?.column_display_name_1,
                            columns?.txt_account_description?.column_not_null)
                } : defaultReturn
            }

        }

    }, [columns])
    return (
        <FormProvider {...formMethods}>
            <ClickAwayListener onClickAway={onClickAway}>
                <Box>
                    <Loader2
                        sx={{ display: Boolean(props.isLoading) ? 'flex' : 'none' }}
                        msg={`Loading ${props.locationData?.txt_location}'s data ..`}>
                    </Loader2>
                    <Grid container sx={{ ...containerSpacing2CSS, visibility: Boolean(props.isLoading) ? 'hidden' : 'visible' }}>
                        {columns?.txt_revenue_account?.column_visibility && (
                            <Grid sm={12} md={6} xs={12}
                                sx={{ order: columns?.txt_revenue_account?.column_sequence_no }}>
                                <InputRF
                                    label={columns?.txt_revenue_account?.column_display_name_1}
                                    title={columns?.txt_revenue_account?.column_tool_tip ?? ''}
                                    name="txt_revenue_account"
                                    variant="outlined"
                                    autoComplete='off'
                                    slotProps={{
                                        input: { disabled: true }
                                    }}
                                    endDecorator={<IconButton
                                        sx={{
                                            minHeight: "1.6rem",
                                            width: "20px",
                                        }}
                                        onClick={handleRevenueEditClick}
                                        size="sm"
                                        variant="solid"
                                    >
                                        <EditIcon sx={{ ...iconSize_15px }} />

                                    </IconButton>
                                    }
                                />
                            </Grid >
                        )}
                        {columns?.txt_receivable_account?.column_visibility && (
                            <Grid sm={12} md={6} xs={12}
                                sx={{ order: columns?.txt_receivable_account?.column_sequence_no }}>
                                <InputRF
                                    label={columns?.txt_receivable_account?.column_display_name_1}
                                    title={columns?.txt_receivable_account?.column_tool_tip ?? ''}
                                    name="txt_receivable_account"
                                    variant="outlined"
                                    autoComplete='off'
                                    slotProps={{
                                        input: { disabled: true }
                                    }}
                                    endDecorator={<IconButton
                                        sx={{
                                            minHeight: "1.6rem",
                                            width: "20px",
                                        }}
                                        onClick={handleReceivableEditClick}

                                        size="sm"
                                        variant="solid"
                                    >
                                        <EditIcon sx={{ ...iconSize_15px }} />

                                    </IconButton>}
                                />
                            </Grid>
                        )}

                        {/* {columns?.txt_account_description?.column_visibility && (
                            <Grid sm={12} md={12} xs={12}
                                sx={{ order: columns?.txt_account_description?.column_sequence_no }}>
                                <TextAreaRF
                                    label={columns?.txt_account_description?.column_display_name_1}
                                    title={columns?.txt_account_description?.column_tool_tip ?? ''}
                                    name="txt_account_description"
                                    variant="outlined"
                                />
                            </Grid>
                        )} */}
                    </Grid>
                </Box>
            </ClickAwayListener>
            <React.Fragment>


                {(segmentProperties?.isRevenueModelShow || segmentProperties?.isReceivableModelShow) && (
                    <Fms_account_combination_popup_segment
                        flag={segmentProperties.popup_flag || segmentProperties.modal_flag}
                        search={segmentProperties.popup_flag || segmentProperties.modal_flag}
                        onHandlePopupClose={onHandlePopupClose}
                        accountComSelectedData={accountComSelectedData}
                    ></Fms_account_combination_popup_segment>
                )}

            </React.Fragment>
        </FormProvider>
    )
}
export default React.memo(BMS_sponsor_master_location_tab_term_tab_accounts_segment);
BMS_sponsor_master_location_tab_term_tab_accounts_segment.displayName = "BMS_sponsor_master_location_tab_term_tab_accounts_segment"
