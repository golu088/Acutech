import { containerSpacing1CSS } from '@acutech_appearance/customStyle';
import { Grid } from '@mui/joy';
import React from 'react'
import FDS_patient_registration_form_additional_details_segment from './fDS_patient_registration_form_additional_details_segment';
import Fds_patient_registration_form_address_details_segment from './fds_patient_registration_form_address_details_segment';
import Fds_patient_registration_form_patient_details_segment from './fds_patient_registration_form_patient_details_segment';
import { IRegistrationFormTabs } from './IRegistrationFormRules';
import { GetUserFormRuleEP } from '@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB';
import { useQuery } from '@tanstack/react-query';
import { IPatientDetailsRef, IAddressDetailsRef, IAdditionalDetailsRef } from './IRegistrationForm';
import Loader1 from '../../../../_Layouts/Loader1';
import _ from 'lodash';

interface IProops {
    setTitleCallback: (displayName: string) => void
}

const Fds_patient_new_reg_sgm = (
    {
        ref,
        setTitleCallback
    }: IProops & {
        ref: React.RefObject<unknown>;
    }
) => {
    const patientDetailsRef = React.useRef<IPatientDetailsRef>(null);
    const addressDetailsRef = React.useRef<IAddressDetailsRef>(null);
    const additionalDetailsRef = React.useRef<IAdditionalDetailsRef>(null);

    const {
        isLoading: isFormLoading,
        error: formError,
        data: formData,
        isFetching: isFormFetching,
        isError: isFormError,
        isRefetching: isFormRefetching,
        refetch,
    } = useQuery({
        queryKey: ["bms_billing_new_reg_temp", 'new_registration'],
        refetchOnWindowFocus: false,
        queryFn: async () => {

            let res = await GetUserFormRuleEP("bms_billing_new_reg_template");

            if (res) {
                const data = res.data[0];
                setTitleCallback(data?.display_name as string);
                return data;
            } else {
                return {};
            }
        },
    });

    const segmentColValues: IRegistrationFormTabs | undefined = React.useMemo(() => {
        const segmentValues: IRegistrationFormTabs = {};

        if (!isFormError && (formData)) {

            for (const [key, value] of Object.entries(formData)) {

                if (Array.isArray(value)) {

                    for (const f_tabs of value) {

                        segmentValues[f_tabs.tab_internal_control_id as unknown as "tba_registration_form_patient_details"] = f_tabs;

                        for (const c_tabs of Object.entries(f_tabs)) {

                            var ccl = new Map();
                            if (Array.isArray(c_tabs[1])) {
                                for (const f_ccl of c_tabs[1]) {
                                    ccl.set(f_ccl.column_internal_control_id, f_ccl);
                                }
                                if (segmentValues) {

                                    segmentValues[f_tabs?.tab_internal_control_id as unknown as "tba_registration_form_patient_details"]!.columns = Object.fromEntries(ccl);
                                }

                            }
                        }
                    }
                }
            }


            return {
                ...segmentValues as IRegistrationFormTabs,
                column_form_rule_id: formData?.column_form_rule_id as Number,
                form_name: formData?.form_name as string,
                display_name: formData?.display_name as string
            } as IRegistrationFormTabs;
        }

    }, [formData]);

    React.useImperativeHandle(ref, () => ({
        getData: async () => {
            const patientDetails = await patientDetailsRef.current?.getData();
            if (_.isEmpty(patientDetails)) return;
            const addressDetails = await addressDetailsRef.current?.getData();
            if (_.isEmpty(addressDetails)) return;
            const additionalDetails = await additionalDetailsRef.current?.getData();
            if (_.isEmpty(additionalDetails)) return;

            const allDetails = {
                patient_details: patientDetails,
                address_details: addressDetails,
                additional_details: additionalDetails,
            };

            return allDetails;
        },
        crearAll: async () => {
            await Promise.all(clearAll);
        }

    }));

    const clearAll = [
        patientDetailsRef.current?.crearAll(),
        addressDetailsRef.current?.crearAll(),
        additionalDetailsRef.current?.crearAll()
    ];

    if (isFormLoading === true && isFormError === false) {
        return <Loader1 msg={isFormLoading === true ? "Loading..." : "Checking.."}></Loader1>
    }

    return (

        <Grid container sx={{ ...containerSpacing1CSS }} >

            {segmentColValues?.tba_registration_form_patient_details?.tab_visibility && (

                <Grid xs={12}
                    sx={{ order: segmentColValues?.tba_registration_form_patient_details?.tab_sequence_no }}>

                    <Fds_patient_registration_form_patient_details_segment
                        ref={patientDetailsRef}
                        tba_patient_details={segmentColValues?.tba_registration_form_patient_details} >
                    </Fds_patient_registration_form_patient_details_segment>
                </Grid>
            )
            }

            {segmentColValues?.tba_registration_form_address_details?.tab_visibility && (
                <Grid xs={12} sx={{ order: segmentColValues?.tba_registration_form_address_details?.tab_sequence_no }}>
                    <Fds_patient_registration_form_address_details_segment
                        ref={addressDetailsRef}
                        tba_address_details={segmentColValues?.tba_registration_form_address_details}></Fds_patient_registration_form_address_details_segment>
                </Grid>
            )
            }

            {segmentColValues?.tba_registration_form_additional_details?.tab_visibility && (
                <Grid xs={12} sx={{ order: segmentColValues?.tba_registration_form_additional_details?.tab_sequence_no }}>
                    <FDS_patient_registration_form_additional_details_segment
                        ref={additionalDetailsRef}
                        tba_additional_details={segmentColValues?.tba_registration_form_additional_details} ></FDS_patient_registration_form_additional_details_segment>

                </Grid>
            )
            }
        </Grid>

    )
}

export default React.memo(Fds_patient_new_reg_sgm);
Fds_patient_new_reg_sgm.displayName = 'Fds_patient_new_reg_sgm';
