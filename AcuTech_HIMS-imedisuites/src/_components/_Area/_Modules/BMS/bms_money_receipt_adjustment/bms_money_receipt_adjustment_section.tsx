
'use client'
import * as React from 'react'
import { Button, Grid, Stack, Tab, tabClasses, TabList, Tabs } from '@mui/joy'
import { v4 as uuidv4 } from "uuid"
import { containerSpacing1CSS, containerSpacing2CSS, headerStackFluid1CSS } from '@acutech_appearance/customStyle'
import { FormProvider, useForm } from 'react-hook-form'

import ButtonContainer, { buttonCodes } from '../../../_Containers/ButtonContainer'

import ActionContainer from '@acutech_CONTAINTER/ActionContainer'
import { FormLabelAT } from '@acutech_lib/FormLabelAT'
import Bms_money_receipt_adjustment_details_segment from './bms_money_receipt_adjustment_details_segment'
import Bms_money_receipt_adjustment_patient_bill_details_segment from './bms_money_receipt_adjustment_patient_bill_details_segment'
import Bms_money_receipt_adjustment_sponser_bill_details_segment from './bms_money_receipt_adjustment_sponser_bill_details_segment'
import Bms_money_receipt_adjustment_sponser_receipt_return_details_sgm from './bms_money_receipt_adjustment_sponser_receipt_return_details_sgm'
import Bms_money_receipt_adjustment_sponser_list_segment, { AdjustmentItem } from './bms_money_receipt_adjustment_sponser_list_segment'
import Bms_money_receipt_adjustment_sponser_bill_settlement_sgm, { IDefault } from './bms_money_receipt_adjustment_sponser_bill_settlement_sgm'
import Bms_money_receipt_adjustment_patient_receipt_return_details_sgm from './bms_money_receipt_adjustment_patient_receipt_return_details_sgm'
import Bms_money_receipt_adjustment_patient_list_segment from './bms_money_receipt_adjustment_patient_list_segment'
import Bms_money_receipt_adjustment_patient_bill_settlement_sgm from './bms_money_receipt_adjustment_patient_bill_settlement_sgm'
import Bms_money_receipt_adjustment_sponser_receipt_bill_details_sgm from './bms_money_receipt_adjustment_sponser_receipt_bill_details_sgm'
import { GetUserFormRuleEP } from '@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB'
import { useQuery } from '@tanstack/react-query'
import { IMoneyReceiptAdjustmentFormTabs } from './Ibms_money_receipt_adjustment'
import Loader1 from '../../../../_Layouts/Loader1'
import { AllCommunityModule, ModuleRegistry } from 'ag-grid-community'
import { GetCorporatePatientReceiptBillDetailEP, GetCorporateReciptAmountDetailEP, InsertUpdateCorporatePatientBillAdjustAmountEP } from '@acutech_WEP_FORMS/BMS/bms_billing_linesWEB/bms_billing_linesWEB'
import { toast } from 'react-toastify'
import SaveIcon from "@mui/icons-material/Save";
import { useCheckAuthentication } from '@acutech_hooks/useAuthentication'
import { IGetPatientAdjusmentLists } from '@acutech_WEP_FORMS/BMS/bms_money_receipt_adjustmentWEB/Ibms_money_receipt_adjustmentWEB'
ModuleRegistry.registerModules([AllCommunityModule]);
interface IProps {

}
interface Idata {
    isValidated?: boolean;
    param?: IDefault;
}

interface IAmountSettleRef {
    getData: () => Idata;
    clearAll: () => boolean;
}
interface IBillDetailsRef {
    getData: () => any;
}
interface IReceiptDetailsRef {
    getData: () => any;
}
const Bms_money_receipt_adjustment_section = (props: IProps) => {
    const colors = ['primary', 'danger', 'success', 'warning'] as const;
    const { SessionUser, isAuthLoading } = useCheckAuthentication();
    const [selectedTab, setSelectedTab] = React.useState<number>(0);
    const [SelectedItemData, setSelectedItemData] = React.useState<AdjustmentItem | null>(null);
    const [SelectedBillData, setSelectedBillData] = React.useState<any | null>(null);
    const [selectedPatientRow, setSelectedPatientRow] = React.useState<IGetPatientAdjusmentLists | null>(null);
    const AmountSettleRef = React.useRef<IAmountSettleRef>(null);
    const BillDetailsRef = React.useRef<IBillDetailsRef>(null);
    const ReceiptDetailsRef = React.useRef<IReceiptDetailsRef>(null);
    const handleTabChange = (event: React.SyntheticEvent<Element, Event> | null, value: string | number | null) => {
        if (typeof value === 'number') {
            setSelectedTab(value);
        }
    }
    console.log("SelectedBillData", SelectedBillData)
    const formMethods = useForm({

    });

    const {
        getValues,
        reset,
        handleSubmit,
        watch,
        setValue,
        control,
        register,
        setFocus,
        formState: { isValid: fromIsValid },
    } = formMethods;

    const [sectionProperty, setSectionProperties] = React.useState({
        isNewLoading: false,
        isSavingLoading: false,
        sectionKey: uuidv4(),
        isReadyForReload: false,
        isNavigator: false
    });

    const {
        data: CorporateReciptAmountDetail,
        refetch: refetchCorporateReciptAmountDetail,
        isFetching: isCorporateReciptAmountDetailFetching,
        isLoading: listLoding,
        isError: isListError,
    } = useQuery({
        queryKey: ["GetCorporateReciptAmountDetail", SelectedItemData?.receipt_id],
        refetchOnWindowFocus: false,
        enabled: Number(SelectedItemData?.receipt_id) > 0,
        queryFn: async () => {


            return await GetCorporateReciptAmountDetailEP(
                SelectedItemData?.receipt_id, '', '', '', '', true, 5, 1
            );
        },
    });

    const {
        data: ReceiptBillDetail,
        refetch: refetchReceiptBillDetail,
        isFetching: isReceiptBillDetailFetching,
        isLoading: ReceiptBilllistLoding,
        isError: ReceiptBillisListError,
    } = useQuery({
        queryKey: ["GetReceiptBillDetail", SelectedBillData?.receipt_bill_id],
        refetchOnWindowFocus: false,
        enabled: Number(SelectedBillData?.receipt_bill_id) > 0,
        queryFn: async () => {
            const vValues = getValues();
            const json_filter = { "receipt_bill_id": SelectedBillData?.receipt_bill_id ?? null }

            return await GetCorporatePatientReceiptBillDetailEP(
                "", '', '', '', '', '',
                '', false, JSON.stringify(json_filter) ?? '', true, 5, 1
            );
        },
    });
    const handleOnSubheaderButtonClick = async (flag: buttonCodes, value: string) => {

        if (flag === "SAVE") {
            await handleOnSave();
            return
        }
        if (flag === "NEW") {
            setSectionProperties((prev) => ({
                ...prev,

                isNewLoading: true,
            }));
            setSelectedBillData(null);
            setSelectedItemData(null);
            setSelectedTab(0)

        };
        setSectionProperties((prev) => ({
            ...prev,
            isNewLoading: false,
            sectionKey: uuidv4(),
        }));
    }
    const onHandleItemClick = React.useCallback((ItemData: AdjustmentItem) => {
        setSelectedItemData(ItemData)
    }, []);
    const onHandleBillClick = React.useCallback((BillData: any) => {
        setSelectedBillData(BillData)
    }, []);
    const onHandlePatientClick = React.useCallback((PatientData: IGetPatientAdjusmentLists) => {
        setSelectedPatientRow(PatientData)
    }, []);
    const {
        isLoading: isFormLoading,
        error: formError,
        data: formData,
        isFetching: isFormFetching,
        isError: isFormError,
        isRefetching: isFormRefetching,
        refetch,
    } = useQuery({
        queryKey: ["moneyReceiptAdjustmentKey"],
        refetchOnWindowFocus: false,
        queryFn: async () => {

            let res = await GetUserFormRuleEP("bms_money_receipts_adjustment");

            if (res) {
                return res.data[0];
            } else {
                return {}
            }
        },
    });


    // if (isFormError) {
    //     throw new CustomPageLoadError("SERVER_ERROR", "E0001", "SupplierForm", "Pus_supplier_basic_info_section", null, "System error message", "Custom", "Oh no! Something went wrong.")
    // }
    const segmentColValues: IMoneyReceiptAdjustmentFormTabs | undefined = React.useMemo(() => {
        const segmentValues: IMoneyReceiptAdjustmentFormTabs = {};

        if (!isFormError && (formData)) {

            for (const [key, value] of Object.entries(formData)) {

                if (Array.isArray(value)) {

                    for (const f_tabs of value) {

                        segmentValues[f_tabs.tab_internal_control_id as unknown as "tab_money_receipt_adjustment_sponser_list"] = f_tabs;

                        for (const c_tabs of Object.entries(f_tabs)) {

                            var ccl = new Map();
                            if (Array.isArray(c_tabs[1])) {
                                for (const f_ccl of c_tabs[1]) {
                                    ccl.set(f_ccl.column_internal_control_id, f_ccl);
                                }
                                if (segmentValues) {

                                    segmentValues[f_tabs?.tab_internal_control_id as unknown as "tab_money_receipt_adjustment_sponser_list"]!.columns = Object.fromEntries(ccl);
                                }

                            }
                        }
                    }
                }
            }


            return {
                ...segmentValues as IMoneyReceiptAdjustmentFormTabs,
                column_form_rule_id: formData?.column_form_rule_id as Number,
                form_name: formData?.form_name as string,
                display_name: formData?.display_name as string
            } as IMoneyReceiptAdjustmentFormTabs;
        }

    }, [formData]);

    const handleOnSave = async () => {
        setSectionProperties((prev) => ({
            ...prev,
            isSavingLoading: true,
        }));
        const AmountSettleData = await AmountSettleRef?.current?.getData();
        if (
            AmountSettleData === undefined ||
            AmountSettleData === null ||
            AmountSettleData.isValidated === false
        ) {
            setSectionProperties((prev) => ({
                ...prev,
                isSavingLoading: false,
            }));
            return;
        }
        const Data = {
            ...AmountSettleData?.param,
            patient_id: SelectedBillData?.patient_id || null,
            billing_header_id: SelectedBillData?.billing_header_id ?? null,
            receipt_id: SelectedItemData?.receipt_id ?? null,
            adjust_amount: 0,
            receipt_date: SelectedItemData?.receipt_date ?? '',
            billing_customer_id: SelectedBillData?.billing_customer_id ?? null,
            billing_customer_location_id: SelectedBillData?.billing_customer_location_id ?? null
        };

        console.log("JsonData", Data);

        const jsonObj = {

            json_adjustment: JSON.stringify(Data),
            flag: '',
            status: true,
            user_id: SessionUser?.user_id ?? 0,
            session_id: '',
            language_id: 0,
            location_id: 0,
            org_id: 5,
            installation_id: 1,
            json_filter: '',
            web_page_url: ''
        };
        // console.log("jsonOBject", jsonObj)
        try {
            setSectionProperties((prev) => ({ ...prev, isSavingLoading: true }));
            const res = await InsertUpdateCorporatePatientBillAdjustAmountEP(jsonObj);
            toast[res.action as "success"](res?.title);

            if (res.action === "success") {
                await AmountSettleRef?.current?.clearAll();
                await ReceiptDetailsRef?.current?.getData();
                await BillDetailsRef?.current?.getData();
                await refetchCorporateReciptAmountDetail()
                await setSelectedBillData(null);
                setSectionProperties((prev) => ({
                    ...prev,
                    isSavingLoading: false,
                    isNavigator: true,
                }));

            }
        } catch (error) {
            toast.error("something went wrong");
        } finally {
            setSectionProperties((prev) => ({
                ...prev,
                isSavingLoading: false,
            }));
        }
    };

    if (isFormLoading === true && isFormError === false) {
        return <Loader1 msg={isFormLoading === true ? "Loading..." : "Checking.."}></Loader1>
    }
    return (

        <FormProvider {...formMethods}>
            {/* <Grid sx={{ flexDirection: "row", gap: '12px' }}> */}

            <Stack sx={{ flexDirection: "row", gap: '12px', marginTop: "5px" }}>

                <Stack sx={{ flexDirection: "column", gap: '12px' }}>

                    <ActionContainer renderFilters={undefined} renderMain={undefined}>
                        {/* <Divider></Divider> */}

                        <Stack about="actionstack" sx={headerStackFluid1CSS}>
                            <Stack sx={{ display: "flex", flexDirection: "row" }}>
                                <FormLabelAT>Receipts Against :</FormLabelAT>

                                <Tabs aria-label="tabs" defaultValue={0} sx={{ bgcolor: 'transparent' }}
                                    value={selectedTab}
                                    onChange={handleTabChange}>

                                    <TabList
                                        disableUnderline
                                        sx={{
                                            p: 0.5,
                                            gap: 0.5,
                                            borderRadius: "xl",
                                            fontSize: "12px",
                                            fontWeight: "bold",
                                            bgcolor: "background.level1",
                                            [`& .${tabClasses.root}[aria-selected="true"]`]: {
                                                boxShadow: "lg",
                                                bgcolor: "primary",
                                            },
                                        }}
                                    >
                                        <Tab
                                            disableIndicator
                                            variant={selectedTab === 0 ? "soft" : "plain"}
                                            color={
                                                selectedTab === 0 ? "primary" : "neutral"
                                            }
                                            sx={{
                                                minHeight: "20px",
                                                py: "2px",
                                                px: "8px",
                                                lineHeight: 1.2,
                                            }}
                                        >Sponsor</Tab>
                                        <Tab disableIndicator
                                            variant={selectedTab === 1 ? "soft" : "plain"}
                                            disabled
                                            color={
                                                selectedTab === 1 ? "primary" : "neutral"
                                            }
                                            sx={{
                                                minHeight: "20px",
                                                py: "2px",
                                                px: "8px",
                                                lineHeight: 1.2,
                                            }}
                                        >Patient</Tab>
                                    </TabList>
                                </Tabs>

                            </Stack>
                            {/* isSaveandNewVisible:true to false Changed By Pradum On 13 Jan 2026 due to abdm wasa */}
                            <ButtonContainer P_ButtonSet={{
                                isNewVisible: true,
                                isSaveVisible: !(Number(ReceiptBillDetail?.data[0]?.receipt_bill_id) > 0)
                                    && Number(SelectedBillData?.patient_id) > 0,
                                isSaveandNewVisible: false,
                                isNewLoading: sectionProperty.isNewLoading,
                                isSaveLoading: sectionProperty.isSavingLoading
                            }}
                                handleOnSubheaderButtonClick={handleOnSubheaderButtonClick}
                            >
                                {ReceiptBillDetail?.data[0]?.receipt_bill_id > 0 && (
                                    <Button
                                        loading={sectionProperty.isSavingLoading}
                                        onClick={() => handleOnSave()}
                                        size='sm'
                                        color="primary" startDecorator={<SaveIcon fontSize='small' />}>{"Update"}</Button>
                                )}
                            </ButtonContainer>
                        </Stack>

                    </ActionContainer>
                    <Grid key={sectionProperty.sectionKey} container sx={{ ...containerSpacing2CSS }}>
                        {selectedTab === 0 && (
                            <>
                                {segmentColValues?.tab_money_receipt_adjustment_sponser_list?.tab_visibility && (
                                    <Grid sm={4} md={4} xs={12}>
                                        <Bms_money_receipt_adjustment_sponser_list_segment
                                            onHandleItemClick={onHandleItemClick}
                                            tab_money_receipt_adjustment_sponser_list={segmentColValues?.tab_money_receipt_adjustment_sponser_list}>

                                        </Bms_money_receipt_adjustment_sponser_list_segment>
                                    </Grid>
                                )}
                                {segmentColValues?.tab_money_receipt_adjustment_sponser_bill_details?.tab_visibility && (
                                    <Grid sm={8} md={8} xs={12}>
                                        <Bms_money_receipt_adjustment_sponser_bill_details_segment
                                            ref={BillDetailsRef}
                                            SelectedItemData={SelectedItemData}
                                            onHandleBillClick={onHandleBillClick}
                                            tab_money_receipt_adjustment_sponser_bill_details={segmentColValues?.tab_money_receipt_adjustment_sponser_bill_details}>
                                        </Bms_money_receipt_adjustment_sponser_bill_details_segment>
                                    </Grid>
                                )}
                                {segmentColValues?.tab_money_receipt_adjustment_sponser_receipt_return_details?.tab_visibility && (
                                    <Grid sm={4} md={4} xs={12}>
                                        <Bms_money_receipt_adjustment_sponser_receipt_return_details_sgm
                                            CorporateReciptAmountDetail={CorporateReciptAmountDetail?.data[0]}
                                            tab_money_receipt_adjustment_sponser_receipt_return_details={segmentColValues?.tab_money_receipt_adjustment_sponser_receipt_return_details}>
                                        </Bms_money_receipt_adjustment_sponser_receipt_return_details_sgm>
                                    </Grid>
                                )}
                                {segmentColValues?.tab_money_receipt_adjustment_sponser_bill_settlement?.tab_visibility && (
                                    <Grid sm={8} md={8} xs={12}>
                                        <Bms_money_receipt_adjustment_sponser_bill_settlement_sgm
                                            ref={AmountSettleRef}
                                            SelectedBillData={SelectedBillData}
                                            ReceiptBillDetail={ReceiptBillDetail?.data[0]}
                                            CorporateReciptAmountDetail={CorporateReciptAmountDetail?.data[0]}
                                            tab_money_receipt_adjustment_sponser_bill_settlement={segmentColValues?.tab_money_receipt_adjustment_sponser_bill_settlement}>
                                        </Bms_money_receipt_adjustment_sponser_bill_settlement_sgm>
                                    </Grid>
                                )}
                                {segmentColValues?.tab_money_receipt_adjustment_sponser_receipt_bill_details?.tab_visibility && (
                                    <Grid sm={12} md={12} xs={12}>
                                        <Bms_money_receipt_adjustment_sponser_receipt_bill_details_sgm
                                            ref={ReceiptDetailsRef}
                                            onHandleBillClick={onHandleBillClick}
                                            SelectedItemData={SelectedItemData}
                                            tab_money_receipt_adjustment_sponser_receipt_bill_details={segmentColValues?.tab_money_receipt_adjustment_sponser_receipt_bill_details}>
                                        </Bms_money_receipt_adjustment_sponser_receipt_bill_details_sgm>
                                    </Grid>
                                )}
                            </>
                        )}
                        {selectedTab === 1 && (
                            <>
                                {segmentColValues?.tab_money_receipt_adjustment_patient_list?.tab_visibility && (
                                    <Grid sm={4} md={4} xs={12}>
                                        <Bms_money_receipt_adjustment_patient_list_segment
                                            onHandlePatientClick={onHandlePatientClick}
                                            tab_money_receipt_adjustment_patient_list={segmentColValues?.tab_money_receipt_adjustment_patient_list}>
                                        </Bms_money_receipt_adjustment_patient_list_segment>
                                    </Grid>
                                )}
                                {segmentColValues?.tab_money_receipt_adjustment_patient_bill_details?.tab_visibility && (
                                    <Grid sm={8} md={8} xs={12}>
                                        <Bms_money_receipt_adjustment_patient_bill_details_segment
                                            selectedPatientRow={selectedPatientRow}
                                            tab_money_receipt_adjustment_patient_bill_details={segmentColValues?.tab_money_receipt_adjustment_patient_bill_details}>
                                        </Bms_money_receipt_adjustment_patient_bill_details_segment>
                                    </Grid>
                                )}
                                {segmentColValues?.tab_money_receipt_adjustment_patient_receipt_return_details?.tab_visibility && (
                                    <Grid sm={4} md={4} xs={12}>
                                        <Bms_money_receipt_adjustment_patient_receipt_return_details_sgm
                                            tab_money_receipt_adjustment_patient_receipt_return_details={segmentColValues?.tab_money_receipt_adjustment_patient_receipt_return_details}>
                                        </Bms_money_receipt_adjustment_patient_receipt_return_details_sgm>
                                    </Grid>
                                )}


                                {segmentColValues?.tab_money_receipt_adjustment_patient_bill_settlement?.tab_visibility && (
                                    <Grid sm={8} md={8} xs={12}>
                                        <Bms_money_receipt_adjustment_patient_bill_settlement_sgm
                                            tab_money_receipt_adjustment_patient_bill_settlement={segmentColValues?.tab_money_receipt_adjustment_patient_bill_settlement}>
                                        </Bms_money_receipt_adjustment_patient_bill_settlement_sgm>
                                    </Grid>
                                )}
                                {segmentColValues?.tab_money_receipt_adjustment_details?.tab_visibility && (
                                    <Grid sm={12} md={12} xs={12}>

                                        <Bms_money_receipt_adjustment_details_segment
                                            tab_money_receipt_adjustment_details={segmentColValues?.tab_money_receipt_adjustment_details}>
                                        </Bms_money_receipt_adjustment_details_segment>
                                    </Grid>
                                )}
                            </>
                        )}
                    </Grid>

                </Stack>

                {/* <Grid sx={{ height: "100px" }} sm={4} md={4} xs={12}> */}
                {/* <NavigatorContainer> */}
                {/* <ErrorBoundary fallback={<div>Something went wrong...!</div>}>
                        <Bms_money_receipt_adjustment_details_segment
                        ></Bms_money_receipt_adjustment_details_segment>
                    </ErrorBoundary> */}
                {/* </NavigatorContainer> */}
                {/* </Grid> */}
            </Stack >


            {/* </Grid> */}

        </FormProvider >

    )
}

export default React.memo(Bms_money_receipt_adjustment_section);

Bms_money_receipt_adjustment_section.displayName = 'Bms_money_receipt_adjustment_section';