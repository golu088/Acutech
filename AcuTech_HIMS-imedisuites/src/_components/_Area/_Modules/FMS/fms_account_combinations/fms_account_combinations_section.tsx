"use client"
import React from 'react'
import Fms_account_combinations_segment from './fms_account_combinations_segment'
import { useQuery } from '@tanstack/react-query'
import { GetUserFormRuleEP } from '@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB'
import { IAccountCombinationDetailsDefault, IAccountCombinationTabs } from './Ifms_account_combinations_section'
import { Grid } from '@mui/joy'
interface IData {
    param: IAccountCombinationDetailsDefault[]
}

interface IProps {
    flag?: string
    search?: string,
    accountComSelectedData?: (flag?: string, data?: IData) => void

}

export type IAccountCombinationRef = {

    getData(): JSON;
    crearAll(): boolean;
}

const FMS_account_combinations_section = (
    {
        ref,
        flag,
        search,
        accountComSelectedData
    }: IProps & {
        ref?: React.RefObject<unknown>;
    }
) => {
    const AccountCombinationRef = React.useRef<IAccountCombinationRef>(null);
    console.log('AccountCombinationRef', AccountCombinationRef)
    const {
        isLoading: isFormLoading,
        error: formError,
        data: formData,
        isFetching: isdetailsFetching,
        isError: isFormError,
        refetch,
    } = useQuery({
        queryKey: ["SponsorMasterKey"],
        refetchOnWindowFocus: false,
        queryFn: async () => {

            let res = await GetUserFormRuleEP("bms_sponsor_master");

            if (res) {
                return res.data[0];
            } else {
                return {};
            }
        },
    });
    // console.log("data", formData);

    const segmentColValues: IAccountCombinationTabs | undefined = React.useMemo(() => {
        const segmentValues: IAccountCombinationTabs = {};
        if (!isFormError && (formData)) {
            for (const [key, value] of Object.entries(formData)) {
                if (Array.isArray(value)) {
                    for (const f_tabs of value) {
                        segmentValues[f_tabs.tab_internal_control_id as unknown as "tab_account_combination_details"] = f_tabs;
                        for (const c_tabs of Object.entries(f_tabs)) {
                            var ccl = new Map();
                            if (Array.isArray(c_tabs[1])) {
                                for (const f_ccl of c_tabs[1]) {
                                    ccl.set(f_ccl.column_internal_control_id, f_ccl);
                                }
                                if (segmentValues) {
                                    segmentValues[f_tabs?.tab_internal_control_id as unknown as "tab_account_combination_details"]!.columns = Object.fromEntries(ccl);
                                }
                            }
                        }
                    }
                }
            }

            return {
                ...segmentValues as IAccountCombinationTabs,
                column_form_rule_id: formData?.column_form_rule_id as Number,
                form_name: formData?.form_name as string,
                display_name: formData?.display_name as string
            } as IAccountCombinationTabs;
        }
    }, [formData]);
    // console.log("segmentColValues", segmentColValues);
    const handleOnSubmit = async () => {
        const paramData = await AccountCombinationRef?.current?.getData() as IData | undefined;
        accountComSelectedData && accountComSelectedData(flag, paramData)
    }
    React.useImperativeHandle(ref, () => ({
        handleSubmtClick: async () => {
            return handleOnSubmit();
        }
    }), [handleOnSubmit, AccountCombinationRef?.current])
    return (
        <Grid container>
            {segmentColValues?.tab_account_combination_details?.tab_visibility && (
                <Grid sm={12} xs={12} md={12}
                    sx={{ order: segmentColValues?.tab_account_combination_details?.tab_sequence_no }}>
                    <Fms_account_combinations_segment
                        // accountComSelectedData={accountComSelectedData}
                        flag={flag} search={search}
                        tab_account_combination_details={segmentColValues?.tab_account_combination_details}
                        ref={AccountCombinationRef}></Fms_account_combinations_segment>
                </Grid>
            )}
        </Grid>


    )
}
export default React.memo(FMS_account_combinations_section);
FMS_account_combinations_section.displayName = "FMS_account_combinations_section"
