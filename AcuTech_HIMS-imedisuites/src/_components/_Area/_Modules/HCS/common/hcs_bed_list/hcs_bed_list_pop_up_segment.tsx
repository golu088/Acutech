import { Avatar, Box, CircularProgress, Modal, ModalDialog, Stack, Tooltip } from '@mui/joy';
import React from 'react';
import { IBedList, IBedListAvtar, IBedListFormTabs, IBedSegmentProps } from './ihcs_bed_list';
import dynamic from 'next/dynamic';
import { useMediaQuery, useTheme } from '@mui/material';
import { FormLabelAT } from '@acutech_lib/FormLabelAT';
import { useQuery } from '@tanstack/react-query';
import { GetUserFormRuleEP } from '@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB';
import { IPatientAdmissionBillingDetails } from '@acutech_WEP_GLOBAL/FDS/fds_patient_detailsWEB/Ifds_patient_detailsWEB';
import { IPatientTemplateRes1 } from '@acutech_modules/FDS/fds_templates/fds_patient_admitted_details_segment1';
import { SxProps } from '@mui/joy/styles/types';
import { FormProvider, useForm } from 'react-hook-form';
import _ from 'lodash';
import { InsertUpdateBedTransferEP } from '@acutech_WEP_FORMS/HCS/hcs_patient_bedsWEB/hcs_patient_bedsWEB';
import { toast } from 'react-toastify';
import { GetUserPermissionEP } from '@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/sym_user_permissionsWEB';

import Loader2 from '@acutech_LAYOUTS/Loader2';

const CustomAvtar = React.memo(
    ({
        sx = {
            alignSelf: "center",
            width: "32px",
            height: "32px",
            color: "white"
        },
        src,
        children,
        title,
    }: IBedListAvtar) => (
        <Tooltip arrow title={title}>
            <Avatar src={src} sx={sx} variant="solid" >
                {children}


                {/* <span style={{ color: 'white' }}>{children}</span> */}

            </Avatar>
        </Tooltip>
    )
);

const CountView = React.memo(({ bedDetails }: { bedDetails: IBedList[] }) => {
    const size = "29px";

    const totalAvailable = bedDetails.filter((x) => x.current_bed_status === "Available");
    const inUse = bedDetails.filter((x) => x.current_bed_status === "In Use");
    const underConstruction = bedDetails.filter(
        (x) => x.current_bed_status === "Under Construction"
    );

    const total: number =
        (totalAvailable ? Number(totalAvailable.length) : 0) +
        (inUse ? Number(inUse.length) : 0) +
        (underConstruction ? Number(underConstruction.length) : 0);

    const customSx: SxProps = {
        alignSelf: "center",
        width: size,
        height: size,
        color: "white",
        fontSize: "11px",
    };

    return (
        <Stack direction={"row"} spacing={1}>
            <CustomAvtar
                title="Available"
                sx={{
                    ...customSx,
                    backgroundColor: "green",
                }}
            >
                {totalAvailable ? totalAvailable.length : 0}
            </CustomAvtar>

            <CustomAvtar
                title="In Use"
                sx={{
                    ...customSx,
                    backgroundColor: "red",
                }}
            >
                {inUse ? inUse.length : 0}
            </CustomAvtar>

            <CustomAvtar
                title="Under Construction"
                sx={{
                    ...customSx,
                    backgroundColor: "#ff9933",
                }}
            >
                {underConstruction ? underConstruction.length : 0}
            </CustomAvtar>

            <FormLabelAT
                sx={{
                    fontSize: "13px",
                }}
            >
                =
            </FormLabelAT>

            <CustomAvtar
                title="Total"
                sx={{
                    ...customSx,
                    backgroundColor: "#0000cc",
                }}
            >
                {total ? total : 0}
            </CustomAvtar>
        </Stack>
    );
});

const Hcs_bed_list_layout_content_seg = dynamic(
    () => import("./hcs_bed_list_layout_content_seg"),
    {
        ssr: false,
        loading: () => <Loader2 size="small" msg="Loading Bed List..." sx={{ position: 'relative' }} />,
    }
);

interface IDefaultValue {
    ddl_groupby_list?: string;
    txt_transfer_reason?: string;
}

const defaultValue: IDefaultValue = {
    ddl_groupby_list: "Bed_Status",
    txt_transfer_reason: '',
};
const Hcs_bed_list_pop_up_segment = ({
    isCardClickable = true,
    isToolTipEnable = true,
    onHandleCardClick,
    onHandleModalClose,
    isCloseButtonVisible,
    showBedList,
    showFilterSegment,
    showPatientDetailsSegment = true,
    patient_detail,
    tooglebtn,
    bedId,
    transferTemplate,
    oldPatientID,
    handleOnSearchClick,
    sectionKey,
    showfooter }: IBedSegmentProps) => {
    const [patientsdetail, setPatientsDetail] = React.useState<IPatientAdmissionBillingDetails | IPatientTemplateRes1>({} as IPatientAdmissionBillingDetails | IPatientTemplateRes1);
    const [sectionProperty, setSectionProperties] = React.useState({
        isSavingLoading: false,
    });
    const [beddetails, setBeddetails] = React.useState<{ bed_id?: number }>({})
    const [bedlist, setBedlist] = React.useState<IBedList[]>([])
    const [filterData, setFilterData] = React.useState<Date | string | null>(null);
    // console.log("setFilterData111", filterData);
    const [fetchloading, setfetchloading] = React.useState<boolean>(false);

    const formMethods = useForm<IDefaultValue>({
        mode: "onBlur",
        defaultValues: defaultValue,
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

    const {
        isLoading: isUserpremissionLoading,
        error: Userpremissionerror,
        data: UserPremissionDetails,
        isFetching: isUserPremissionFetching,
        isError: isUserPremissionError,
        refetch: Userpremissionref,
    } = useQuery({
        queryKey: ["UserPremissionDetailkey"],
        refetchOnWindowFocus: false,
        queryFn: async () => {
            return await GetUserPermissionEP(
                "HCS/hcs_patients_bed_transfer",
                true,
                5,
                1,
                ""
            );
        },
    });
    const {
        tab_transfer_bed_ViewAllowed,
    } = React.useMemo(() => {
        const segmentList = UserPremissionDetails?.data?.segment_list || [];

        const getViewAllowed = (code: string) =>
            segmentList.find((segment: { segment_code: string; }) => segment.segment_code === code)?.segment_view_allowed ?? false;

        return {
            tab_transfer_bed_ViewAllowed: getViewAllowed('tab_transfer_bed'),


        };
    }, [UserPremissionDetails]);
    const {
        isLoading: isFormLoading,
        error: formError,
        data: formData,
        isFetching: isFormFetching,
        isError: isFormError,
        isRefetching: isFormRefetching,
        refetch,
    } = useQuery({
        queryKey: ["hcs_common_bed_list"],
        refetchOnWindowFocus: false,
        queryFn: async () => {

            let res = await GetUserFormRuleEP("hcs_common_bed_list");

            if (res) {
                return res.data[0];
            } else {
                return {};
            }
        },
    });

    const segmentColValues: IBedListFormTabs | undefined = React.useMemo(() => {
        const segmentValues: IBedListFormTabs = {};

        if (!isFormError && (formData)) {

            for (const [key, value] of Object.entries(formData)) {

                if (Array.isArray(value)) {

                    for (const f_tabs of value) {

                        segmentValues[f_tabs.tab_internal_control_id as unknown as "tab_patient_details"] = f_tabs;

                        for (const c_tabs of Object.entries(f_tabs)) {

                            var ccl = new Map();
                            if (Array.isArray(c_tabs[1])) {
                                for (const f_ccl of c_tabs[1]) {
                                    ccl.set(f_ccl.column_internal_control_id, f_ccl);
                                }
                                if (segmentValues) {

                                    segmentValues[f_tabs?.tab_internal_control_id as unknown as "tab_patient_details"]!.columns = Object.fromEntries(ccl);
                                }

                            }
                        }
                    }
                }
            }

            return {
                ...segmentValues as IBedListFormTabs,
                column_form_rule_id: formData?.column_form_rule_id as Number,
                form_name: formData?.form_name as string,
                display_name: formData?.display_name as string
            } as IBedListFormTabs;
        }

    }, [formData]);

    const onHandleCardClick1 = (selectedDetails: IBedList) => {
        if (selectedDetails) {
            onHandleCardClick && onHandleCardClick(selectedDetails);
            setBeddetails(selectedDetails);
        }
    };
    const [patiendBedId, setPatientBedId] = React.useState<number | null>(0);
    React.useEffect(() => {
        if (patiendBedId && patiendBedId > 0 && onHandleModalClose) {
            onHandleModalClose()
        }
    }, [patiendBedId])
    const onHandleSaveBnClick = async () => {

        if (!beddetails?.bed_id || beddetails?.bed_id <= 0) {
            toast.error("Please select a bed to save");
            return;
        }
        else {
            debugger;
            const vValues = getValues();
            const jsonobj = {
                flag: "",
                old_patient_bed_id: patient_detail?.patient_bed_id ?? oldPatientID,
                patient_encounter_id: patient_detail?.patient_encounter_id,
                patient_admission_date: filterData,
                // patient_detail?.addmission_date,
                new_bed_id: beddetails?.bed_id ?? 0,
                validate_user_id: null,
                web_page_url: "",
                transfer_reason: vValues?.txt_transfer_reason,
                status: true,
                user_id: 0,
                session_id: "",
                language_id: null,
                location_id: 3,
                installation_id: 1,
                org_id: 5,
                json_filter: ""
            };
            console.log("setBeddetails", jsonobj);

            try {
                setSectionProperties((prev) => ({ ...prev, isSavingLoading: true }));
                const res = await InsertUpdateBedTransferEP(jsonobj);
                toast[res.action as 'success'](res?.title);
                if (res.data[0].patient_bed_id > 0 && handleOnSearchClick) {
                    setPatientBedId(res.data[0].patient_bed_id);
                    await handleOnSearchClick();
                }
            } catch (error) {
                toast.error("Something went wrong");
            } finally {
                setSectionProperties((prev) => ({ ...prev, isSavingLoading: false }));
            }
        };
    }


    const theme = useTheme();
    const fullScreen = useMediaQuery(theme.breakpoints.down('md'));

    const handleGetpatientDetail = React.useCallback(async (vPatientData: IPatientAdmissionBillingDetails | IPatientTemplateRes1) => {
        await setPatientsDetail(vPatientData)
    }, [])

    const handleOnData = React.useCallback((bedlist: IBedList[], loading: boolean, time: Date | string | null) => {
        debugger;
        if (bedlist) {
            setBedlist(bedlist)
        }
        if (time) {
            console.log("setFilterData", time);
            setFilterData(time)
        }

        setfetchloading(loading)


    }, [bedlist, filterData, fetchloading]);

    const columns = segmentColValues?.tab_bedlist_details?.columns

    const GroupByList = React.useMemo(() => {
        const fValue = columns?.ddl_groupby_list?.column_filter_values;
        const filterOption: [{ value: string, code: string }] = fValue && fValue !== "" ? JSON.parse(fValue) : undefined;
        return filterOption;
    }, [columns?.ddl_groupby_list?.column_filter_values]);

    const GroupBy = watch("ddl_groupby_list");



    let vBedList: IBedList[] = [];

    if (GroupBy === "Facility") {
        vBedList = _(bedlist)
            .groupBy((x: IBedList) => x?.facility_code)
            .map((group: IBedList[]) => {
                if (group.length > 0) group[0].firstInGroup = true;
                return group;
            })
            .flatten()
            .value();
    } else if (GroupBy === "Bed_Status") {
        vBedList = _(bedlist)
            .filter((x: IBedList) => x.current_bed_status !== null)
            .orderBy((x: IBedList) => x.current_bed_status)
            .groupBy((x: IBedList) => x?.current_bed_status)
            .map((group: IBedList[]) => {
                if (group.length > 0) group[0].firstInGroup = false;
                return group;
            })
            .flatten()
            .value();
    }

    return (
        <FormProvider {...formMethods}>

            <Modal onClose={onHandleModalClose} open key={sectionKey}>

                {/* <ModalOverflow > */}

                <ModalDialog
                    size='sm'
                    layout={fullScreen ? 'fullscreen' : 'center'}
                    sx={{
                        maxWidth: 1200, width: '100%', ":root": {
                            "--Card-padding": "0px",
                        }
                    }}>
                    <Hcs_bed_list_layout_content_seg
                        isCardClickable={isCardClickable}
                        isToolTipEnable={isToolTipEnable}
                        onHandleCardClick={onHandleCardClick}
                        onHandleModalClose={onHandleModalClose}
                        isCloseButtonVisible={isCloseButtonVisible}
                        showBedList={showBedList}
                        showFilterSegment={showFilterSegment}
                        showPatientDetailsSegment={showPatientDetailsSegment}
                        patient_detail={patient_detail}
                        tooglebtn={tooglebtn}
                        bedId={bedId}
                        transferTemplate={transferTemplate}
                        oldPatientID={oldPatientID}
                        handleOnSearchClick={handleOnSearchClick}
                        showfooter={showfooter}
                    />
                </ModalDialog>

                {/* </ModalOverflow> */}

            </Modal>

        </FormProvider>
    );
};

export default React.memo(Hcs_bed_list_pop_up_segment);
Hcs_bed_list_pop_up_segment.displayName = 'Hcs_bed_list_pop_up_segment';
CustomAvtar.displayName = "CustomAvtar";
CountView.displayName = "CountView";

