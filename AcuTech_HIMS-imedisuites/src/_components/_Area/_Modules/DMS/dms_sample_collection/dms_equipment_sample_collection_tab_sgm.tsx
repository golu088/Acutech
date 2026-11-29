import * as React from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import LayoutSet1 from '../../../../_Layouts/LayoutSet1';
import Tabs from '@mui/joy/Tabs';
import TabList from '@mui/joy/TabList';
import Tab, { tabClasses } from '@mui/joy/Tab';
import TabPanel from '@mui/joy/TabPanel';
import Dms_equipment_sample_collection_new_requisition_tab_sgm from './dms_equipment_sample_collection_new_requisition_tab_sgm';
import Dms_equipment_sample_collection_collected_list_tab_sgm from './dms_equipment_sample_collection_collected_list_tab_sgm';
import Dms_equipment_sample_collection_rejected_list_tab_sgm from './dms_equipment_sample_collection_rejected_list_tab_sgm';
import Dms_equipment_sample_collection_popup_seg from './dms_equipment_sample_collection_popup_seg';
import Dms_pathology_sample_collection_print_bar_code_popup_sgm from './dms_patient_sample_collection_print_bar_code_popup_sgm';
import { ISampleCollectionTabDetails } from './IDms_sample_collection_sec';
import { LayoutBorderRemove } from '@acutech_appearance/customStyle';
import { IDepartment } from '@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/Isym_departmentsWEB';
interface IProps {
    tab_equipment_sample_collection_tab?: ISampleCollectionTabDetails | undefined
    tab_pathology_sample_collection_popup?: ISampleCollectionTabDetails | undefined
    Departmentdata?: IDepartment[]
    Vdata?: string;
    VTodata?: Date | null;
    Vfromdata?: Date | null;
    deparmentGroupId?: number;
    selectedTab?: number;
    equipmentSampleCollectionTabFunctions?: any[];
    tabitemAddAllow?: boolean
    tab_patient_sample_collection_popupViewAllowed?: boolean;
}
export interface ISampleCollectionTabDefault {
    tgl_ipd_opd?: string[]
    tgl_pending_all?: string | undefined

}
const initValues: ISampleCollectionTabDefault = {
    tgl_ipd_opd: ["IPD", "OPD", "Casulaty"],
    tgl_pending_all: "pending",

}
type SortConfig = {
    key: keyof AdjustmentItem;
    direction: 'asc' | 'desc';
};
type AdjustmentItem = {
    bill_no: string;
    adjust_bill_detail: string;
    admition_no: string;
    paid: number;
};
const Dms_equipment_sample_collection_tab_sgm = (props: IProps) => {
    const tab_equipment_sample_collection_tab = props?.tab_equipment_sample_collection_tab
    const columns = tab_equipment_sample_collection_tab?.columns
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
    const handleOnOpen = React.useCallback((vOpen: boolean, vData: string) => {
        setOpen(vOpen)
        setRequisitionType(vData)
    }, [open])
    const [openPrintBarCode, setOpenPrintBarCode] = React.useState<boolean>(false);
    const [RequisitionId, setRequisitionId] = React.useState<number | null>(null)
    const handleOnOpenPrintBarCode = React.useCallback((vOpen: boolean, RequisitionHeaderId?: number) => {
        setOpenPrintBarCode(vOpen)
        setRequisitionId(RequisitionHeaderId ?? 0)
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
        tabNewReqView,
        tabCollectedView,
        tabRejectedView,
        tabcollectedrejectallow,
    } = React.useMemo(() => {
        const functionList = props?.equipmentSampleCollectionTabFunctions || [];

        const getViewAllowed = (code: string) => {
            const func = functionList.find((fn: { function_code: string }) => fn.function_code === code);
            return func ? !func.is_exclude : false;
        };

        return {
            tabNewReqView: getViewAllowed('user_function_eq_new_req'),
            tabCollectedView: getViewAllowed('user_function_eq_collected'),
            tabRejectedView: getViewAllowed('user_function_eq_rejected'),
            tabcollectedrejectallow: getViewAllowed('user_function_eq_coll_reject'),
        };
    }, [props?.equipmentSampleCollectionTabFunctions]);
    // console.log("tabNewReqView", tabNewReqView, props?.equipmentSampleCollectionTabFunctions)
    const visibleTabs = [];

    if (tabNewReqView) {
        visibleTabs.push({
            label: "New Requistion",
            component: (
                <Dms_equipment_sample_collection_new_requisition_tab_sgm
                    handleOnOpen={handleOnOpen}
                    new_requisition_columns={columns}
                    Departmentdata={props?.Departmentdata}
                    tab_popup={props?.tab_pathology_sample_collection_popup}
                    selectedTab={props?.selectedTab}
                    Vdata={props?.Vdata}
                    Vfromdata={props?.Vfromdata}
                    VTodata={props?.VTodata}
                    tabitemAddAllow={props?.tabitemAddAllow}
                    deparmentGroupId={props?.deparmentGroupId}
                    tab_patient_sample_collection_popupViewAllowed={props?.tab_patient_sample_collection_popupViewAllowed}>

                </Dms_equipment_sample_collection_new_requisition_tab_sgm>
            )
        });
    }

    if (tabCollectedView) {
        visibleTabs.push({
            label: "Collected List",
            component: (
                <Dms_equipment_sample_collection_collected_list_tab_sgm
                    handleOnOpenPrintBarCode={handleOnOpenPrintBarCode}
                    Vdata={props?.Vdata}
                    Vfromdata={props?.Vfromdata}
                    VTodata={props?.VTodata}
                    selectedTab={props?.selectedTab}
                    Departmentdata={props?.Departmentdata}
                    deparmentGroupId={props?.deparmentGroupId}
                    collected_list_columns={columns}
                    tabcollectedrejectallow={tabcollectedrejectallow}
                ></Dms_equipment_sample_collection_collected_list_tab_sgm>
            )
        });
    }

    if (tabRejectedView) {
        visibleTabs.push({
            label: "Rejected List",
            component: (
                <Dms_equipment_sample_collection_rejected_list_tab_sgm
                    Vdata={props?.Vdata}
                    Vfromdata={props?.Vfromdata}
                    VTodata={props?.VTodata}
                    selectedTab={props?.selectedTab}
                    Departmentdata={props?.Departmentdata}
                    deparmentGroupId={props?.deparmentGroupId}
                    rejected_list_columns={columns}></Dms_equipment_sample_collection_rejected_list_tab_sgm>
            )
        });
    }
    return (
        <FormProvider {...formMethods}>
            <LayoutSet1
                title={null}
                containerSx={{ pl: "unset" }}
                sx={{ ...LayoutBorderRemove }}
                showDivider={false}
                showToolbar={false}
            >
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
                            overflow: "hidden",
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
                        <Tab disableIndicator variant="soft" sx={{ flexGrow: 1, py: 0.2 }}>
                            New Requistion
                        </Tab> */}
                {/* <Tab disableIndicator variant="soft" sx={{ flexGrow: 1, py: 0.5 }}>
                            Panding Collection
                        </Tab> */}
                {/* <Tab disableIndicator variant="soft" sx={{ flexGrow: 1, py: 0.2 }}>
                            Collected List
                        </Tab>
                        <Tab disableIndicator variant="soft" sx={{ flexGrow: 1, py: 0.2 }}>
                            Rejected List
                        </Tab>
                    </TabList>
                    <TabPanel value={0} sx={{ mt: 0, pt: 0.2 }} keepMounted>
                        <Dms_equipment_sample_collection_new_requisition_tab_sgm
                            handleOnOpen={handleOnOpen}
                            new_requisition_columns={columns}
                            Departmentdata={props?.Departmentdata}
                            tab_popup={props?.tab_pathology_sample_collection_popup}
                            selectedTab={props?.selectedTab}
                            Vdata={props?.Vdata}
                            Vfromdata={props?.Vfromdata}
                            VTodata={props?.VTodata}
                            tabitemAddAllow={props?.tabitemAddAllow}
                            deparmentGroupId={props?.deparmentGroupId}>

                        </Dms_equipment_sample_collection_new_requisition_tab_sgm>
                    </TabPanel>
                    <TabPanel value={1} sx={{ mt: 0, pt: 0.2 }} keepMounted>
                        <Dms_equipment_sample_collection_collected_list_tab_sgm
                            handleOnOpenPrintBarCode={handleOnOpenPrintBarCode}
                            Vdata={props?.Vdata}
                            Vfromdata={props?.Vfromdata}
                            VTodata={props?.VTodata}
                            selectedTab={props?.selectedTab}
                            Departmentdata={props?.Departmentdata}
                            deparmentGroupId={props?.deparmentGroupId}
                            collected_list_columns={columns}></Dms_equipment_sample_collection_collected_list_tab_sgm>
                    </TabPanel>
                    <TabPanel value={2} sx={{ mt: 0, pt: 0.2 }} keepMounted>
                        <Dms_equipment_sample_collection_rejected_list_tab_sgm
                            Vdata={props?.Vdata}
                            Vfromdata={props?.Vfromdata}
                            VTodata={props?.VTodata}
                            selectedTab={props?.selectedTab}
                            Departmentdata={props?.Departmentdata}
                            deparmentGroupId={props?.deparmentGroupId}
                            rejected_list_columns={columns}></Dms_equipment_sample_collection_rejected_list_tab_sgm>
                    </TabPanel>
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
                        <TabPanel key={index} value={index} sx={{ mt: 0, pt: 0.3 }} keepMounted>
                            {tab.component}
                        </TabPanel>
                    ))}
                </Tabs>
            </LayoutSet1 >

            {
                open && (
                    <Dms_equipment_sample_collection_popup_seg
                        requisitionType={requisitionType}
                        tab_popup={props?.tab_pathology_sample_collection_popup}
                        handleOnOpen={handleOnOpen} open={open} selectedListTab={selectedListTab}

                    ></Dms_equipment_sample_collection_popup_seg>
                )
            }
            {
                openPrintBarCode && (
                    <Dms_pathology_sample_collection_print_bar_code_popup_sgm
                        handleOnOpenPrintBarCode={handleOnOpenPrintBarCode} openPrintBarCode={openPrintBarCode}
                        RequisitionId={RequisitionId ?? 0}></Dms_pathology_sample_collection_print_bar_code_popup_sgm>
                )
            }
        </FormProvider >
    )
}
export default React.memo(Dms_equipment_sample_collection_tab_sgm);

Dms_equipment_sample_collection_tab_sgm.displayName = 'Dms_equipment_sample_collection_tab_sgm';
