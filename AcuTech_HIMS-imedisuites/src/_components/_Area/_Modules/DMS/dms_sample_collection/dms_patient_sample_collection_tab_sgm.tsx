import * as React from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import LayoutSet1 from '../../../../_Layouts/LayoutSet1';
import Tabs from '@mui/joy/Tabs';
import TabList from '@mui/joy/TabList';
import Tab, { tabClasses } from '@mui/joy/Tab';
import TabPanel from '@mui/joy/TabPanel';
import Dms_pathology_sample_collection_rejected_list_tab_segment from './dms_patient_sample_collection_rejected_list_tab_sgm';
import Dms_pathology_sample_collection_collected_list_tab_sgm from './dms_patient_sample_collection_collected_list_tab_sgm';
import Dms_pathology_sample_collection_pending_collection_tab_sgm from './dms_patient_sample_collection_pending_collection_tab_sgm';
import Dms_pathology_sample_collection_print_bar_code_popup_sgm from './dms_patient_sample_collection_print_bar_code_popup_sgm';
import { useMediaQuery } from '@mui/material';
import { ISampleCollectionTabDetails } from './IDms_sample_collection_sec';
import { LayoutBorderRemove } from '@acutech_appearance/customStyle';
import { IDepartment } from '@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/Isym_departmentsWEB';
import { QueryObserverResult, RefetchOptions } from '@tanstack/react-query';
interface IProps {
    tab_pathology_sample_collection_tab?: ISampleCollectionTabDetails | undefined
    tab_pathology_sample_collection_popup?: ISampleCollectionTabDetails | undefined;
    Departmentdata?: IDepartment[]
    Vdata?: string;
    VTodata?: string | null;
    Vfromdata?: string | null;
    deparmentGroupId?: number;
    tab_patient_sample_collection_popupViewAllowed?: boolean
    tabitemAddAllow?: boolean;
    patientSampleCollectionTabFunctions?: any[]
    refetchcountData: (options?: RefetchOptions | undefined) => Promise<QueryObserverResult<any, Error>>
}
export interface ISampleCollectionTabDefault {
    tgl_ipd_opd?: string[]
    tgl_pending_all?: string | undefined

}
const initValues: ISampleCollectionTabDefault = {
    tgl_ipd_opd: ["IPD", "OPD", "Casulaty"],
    tgl_pending_all: "pending",

}
const Dms_patient_sample_collection_tab_sgm = (props: IProps) => {
    const tab_pathology_sample_collection_tab = props?.tab_pathology_sample_collection_tab
    const columns = tab_pathology_sample_collection_tab?.columns
    const isXs = useMediaQuery("(max-width:600px)");
    const isSmallDevice = React.useMemo(() => {
        return isXs

    }, [isXs])
    const [selectedListTab, setSelectedListTab] = React.useState<number>(0);
    const handleTabChange = (event: React.SyntheticEvent<Element, Event> | null, value: string | number | null) => {
        if (typeof value === 'number') {
            setSelectedListTab(value);
        }
    }
    const formMethods = useForm<ISampleCollectionTabDefault>({
        defaultValues: initValues,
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

    const [open, setOpen] = React.useState<boolean>(false);
    const [requisitionType, setRequisitionType] = React.useState<string>();
    const [openPrintBarCode, setOpenPrintBarCode] = React.useState<boolean>(false);
    const [BillingId, setBillingId] = React.useState<number | null>(null)
    const handleOnOpen = React.useCallback((vOpen: boolean, vData?: string) => {
        setOpen(vOpen)
        setRequisitionType(vData)
    }, [open])
    const handleOnOpenPrintBarCode = React.useCallback((vOpen: boolean, billingHeaderId?: number) => {
        setOpenPrintBarCode(vOpen)
        setBillingId(billingHeaderId ?? 0)
    }, [openPrintBarCode])
    const tabSx = {
        // overflowX: "auto",
        // overflowY: "hidden",
        scrollBehavior: "smooth",
        scrollbarWidth: "thin",
        overscrollBehavior: "contain auto",
        position: "relative",
        width: "100%",
    };
    const {
        tabPendingView,
        tabCollectedView,
        tabRejectedView,
        tabcollectedrejectallow,
    } = React.useMemo(() => {
        const functionList = props?.patientSampleCollectionTabFunctions || [];

        const getViewAllowed = (code: string) => {
            const func = functionList.find((fn: { function_code: string }) => fn.function_code === code);
            return func ? !func.is_exclude : false;
        };

        return {
            tabPendingView: getViewAllowed('user_function_patient_pending_tab'),
            tabCollectedView: getViewAllowed('user_function_patient_collected_tab'),
            tabRejectedView: getViewAllowed('user_function_patient_rejected_tab'),
            tabcollectedrejectallow: getViewAllowed('user_function_collected_reject'),
        };
    }, [props?.patientSampleCollectionTabFunctions]);
    const visibleTabs = [];

    if (tabPendingView) {
        visibleTabs.push({
            label: "Pending Collection",
            component: (
                <Dms_pathology_sample_collection_pending_collection_tab_sgm
                    Departmentdata={props?.Departmentdata}
                    pending_collection_columns={columns}
                    handleOnOpen={handleOnOpen}
                    tab_popup={props?.tab_pathology_sample_collection_popup}
                    Vdata={props?.Vdata}
                    Vfromdata={props?.Vfromdata}
                    VTodata={props?.VTodata}
                    deparmentGroupId={props?.deparmentGroupId}
                    tab_patient_sample_collection_popupViewAllowed={props?.tab_patient_sample_collection_popupViewAllowed}
                    tabitemAddAllow={props?.tabitemAddAllow}
                    refetchcountData={props?.refetchcountData}
                />
            )
        });
    }

    if (tabCollectedView) {
        visibleTabs.push({
            label: "Collected List",
            component: (
                <Dms_pathology_sample_collection_collected_list_tab_sgm
                    collected_list_columns={columns}
                    Vdata={props?.Vdata}
                    Vfromdata={props?.Vfromdata}
                    Departmentdata={props?.Departmentdata}
                    VTodata={props?.VTodata}
                    deparmentGroupId={props?.deparmentGroupId}
                    handleOnOpenPrintBarCode={handleOnOpenPrintBarCode}
                    tabcollectedrejectallow={tabcollectedrejectallow}
                />
            )
        });
    }

    if (tabRejectedView) {
        visibleTabs.push({
            label: "Rejected List",
            component: (
                <Dms_pathology_sample_collection_rejected_list_tab_segment
                    collected_list_columns={columns}
                    Departmentdata={props?.Departmentdata}
                    Vdata={props?.Vdata}
                    Vfromdata={props?.Vfromdata}
                    deparmentGroupId={props?.deparmentGroupId}
                />
            )
        });
    }


    // console.log("patientSampleCollectionTabFunctions", props?.patientSampleCollectionTabFunctions)
    return (
        <FormProvider {...formMethods}>
            <LayoutSet1
                title={null}
                containerSx={{ pl: "unset" }}
                sx={{ ...LayoutBorderRemove }}
                showDivider={false}
                showToolbar={false} >
                {/* <Tabs
                value={selectedListTab}
                onChange={handleTabChange}
                variant="outlined"
                aria-label="Pricing plan"
                sx={{
                    ...tabSx,
                    display: "flex",
                    justifyContent: "space-between",
                    "--Tabs-spacing": "0.2rem",
                }}
            >
                    <TabList
                        sx={{

                            borderRadius: 5,
                            p: 0,
                            mb: 0.3,
                            [`& .${tabClasses.root}`]: {
                                fontSize: "sm",
                                fontWeight: "lg",
                                [`&.${tabClasses.focusVisible}`]: {
                                    outlineOffset: "-4px",
                                },
                                [`&.${tabClasses.selected}`]: {
                                    color: "white",
                                    bgcolor: "var(--Main-Header-Background)",
                                },
                                [`&:not(.${tabClasses.selected})`]: {
                                    bgcolor:
                                        "var(--variant-softBg, var(--joy-palette-neutral-softBg, var(--joy-palette-neutral-100, #F0F4F8)))",
                                    color: "gray",
                                },
                            },

                        }}
                    > */}
                {/* <Tab disableIndicator variant="soft" sx={{ flexGrow: 1 }}>
                            New Requistion
                        </Tab> */}
                {/* {tabPendingView && (
                            <Tab disableIndicator variant="soft" sx={{ flexGrow: 1, py: 0.3 }} >
                                Pending Collection
                            </Tab>
                        )}
                        {tabCollectedView && (
                            <Tab disableIndicator variant="soft" sx={{ flexGrow: 1, py: 0.3 }}>
                                Collected List
                            </Tab>)}
                        {tabRejectedView && (
                            <Tab disableIndicator variant="soft" sx={{ flexGrow: 1, py: 0.3 }}>
                                Rejected List
                            </Tab>)}
                    </TabList> */}
                {/* <TabPanel value={0}>
                        <Dms_pathology_sample_collection_new_requisition_tab_sgm
                            Departmentdata={props?.Departmentdata}
                            new_requisition_columns={columns}
                            handleOnOpen={handleOnOpen}></Dms_pathology_sample_collection_new_requisition_tab_sgm>
                    </TabPanel> */}
                {/* {tabPendingView && (
                        <TabPanel value={0} sx={{ mt: 0, pt: 0.3 }} keepMounted>
                            <Dms_pathology_sample_collection_pending_collection_tab_sgm
                                Departmentdata={props?.Departmentdata}
                                pending_collection_columns={columns}
                                handleOnOpen={handleOnOpen}
                                tab_popup={props?.tab_pathology_sample_collection_popup}
                                Vdata={props?.Vdata}
                                Vfromdata={props?.Vfromdata}
                                VTodata={props?.VTodata}
                                deparmentGroupId={props?.deparmentGroupId}
                                tab_patient_sample_collection_popupViewAllowed={props?.tab_patient_sample_collection_popupViewAllowed}
                                tabitemAddAllow={props?.tabitemAddAllow}
                            ></Dms_pathology_sample_collection_pending_collection_tab_sgm>
                        </TabPanel>)}
                    {tabCollectedView && (
                        <TabPanel value={1} sx={{ mt: 0, pt: 0.3 }} keepMounted>
                            <Dms_pathology_sample_collection_collected_list_tab_sgm
                                collected_list_columns={columns}
                                Vdata={props?.Vdata}
                                Vfromdata={props?.Vfromdata}
                                Departmentdata={props?.Departmentdata}
                                VTodata={props?.VTodata}
                                deparmentGroupId={props?.deparmentGroupId}
                                handleOnOpenPrintBarCode={handleOnOpenPrintBarCode} ></Dms_pathology_sample_collection_collected_list_tab_sgm>
                        </TabPanel>)}
                    {tabRejectedView && (
                        <TabPanel value={2} sx={{ mt: 0, pt: 0.3 }} keepMounted>
                            <Dms_pathology_sample_collection_rejected_list_tab_segment
                                collected_list_columns={columns}
                                Departmentdata={props?.Departmentdata}
                                Vdata={props?.Vdata}
                                Vfromdata={props?.Vfromdata}
                                deparmentGroupId={props?.deparmentGroupId}
                            ></Dms_pathology_sample_collection_rejected_list_tab_segment>
                        </TabPanel>)}
                </Tabs> */}
                <Tabs
                    value={selectedListTab}
                    onChange={handleTabChange}
                    variant="outlined"
                    aria-label="Pricing plan"
                    sx={{
                        ...tabSx,
                        display: "flex",
                        justifyContent: "space-between",
                        "--Tabs-spacing": "0.2rem",
                    }}
                >
                    <TabList
                        sx={{
                            borderRadius: 5,
                            p: 0,
                            mb: 0.3,
                            [`& .${tabClasses.root}`]: {
                                fontSize: "sm",
                                fontWeight: "lg",
                                [`&.${tabClasses.focusVisible}`]: {
                                    outlineOffset: "-4px",
                                },
                                [`&.${tabClasses.selected}`]: {
                                    color: "white",
                                    bgcolor: "var(--Main-Header-Background)",
                                },
                                [`&:not(.${tabClasses.selected})`]: {
                                    bgcolor:
                                        "var(--variant-softBg, var(--joy-palette-neutral-softBg, var(--joy-palette-neutral-100, #F0F4F8)))",
                                    color: "gray",
                                },
                            },
                        }}
                    >
                        {visibleTabs.map((tab, index) => (
                            <Tab key={index} disableIndicator variant="soft" sx={{ flexGrow: 1, py: 0.3 }}>
                                {tab.label}
                            </Tab>
                        ))}
                    </TabList>

                    {visibleTabs.map((tab, index) => (
                        <TabPanel key={index} value={index} sx={{ mt: 0, pt: 0.3 }} >
                            {tab.component}
                        </TabPanel>
                    ))}
                </Tabs>

            </LayoutSet1 >

            {/* {
                open && (
                    <Dms_pathology_sample_collection_popup_seg
                        tab_requisition_bill={columns}
                        tab_popup={props?.tab_pathology_sample_collection_popup}
                        requisitionType={requisitionType}
                        handleOnOpen={handleOnOpen} open={open} selectedListTab={selectedListTab} ></Dms_pathology_sample_collection_popup_seg>
                )
            } */}
            {
                openPrintBarCode && (
                    <Dms_pathology_sample_collection_print_bar_code_popup_sgm handleOnOpenPrintBarCode={handleOnOpenPrintBarCode} openPrintBarCode={openPrintBarCode} BillingId={BillingId ?? 0}></Dms_pathology_sample_collection_print_bar_code_popup_sgm>
                )
            }
        </FormProvider >
    )
}
export default React.memo(Dms_patient_sample_collection_tab_sgm);

Dms_patient_sample_collection_tab_sgm.displayName = 'Dms_patient_sample_collection_tab_sgm';
