import { containerSpacing1CSS } from '@acutech_appearance/customStyle';
import {
    Avatar, Box, Button, CircularProgress, Grid, Option,
    Stack, Tooltip, Typography
} from '@mui/joy';
import React from 'react';
import { IBedList, IBedListAvtar, IBedListFormTabs, IBedSegmentProps } from './ihcs_bed_list';
import dynamic from 'next/dynamic';
import DatePickerRF from '@acutech_lib/DatePickerRF';
import { FormLabelAT } from '@acutech_lib/FormLabelAT';
import TimePickerRF from '@acutech_lib/TimePickerRF';
import SelectRF from '@acutech_lib/SelectRF';
import TextAreaRF from '@acutech_lib/TextAreaRF';
import { useQuery } from '@tanstack/react-query';
import { GetUserFormRuleEP } from '@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB';
import { IPatientAdmissionBillingDetails } from '@acutech_WEP_GLOBAL/FDS/fds_patient_detailsWEB/Ifds_patient_detailsWEB';
import Fds_patient_admitted_details_segment1, { IPatientTemplateRes1 } from '@acutech_modules/FDS/fds_templates/fds_patient_admitted_details_segment1';
import LayoutSet2 from '../../../../../_Layouts/LayoutSet2';
import Fds_patient_registration_details_segment1 from '@acutech_modules/FDS/fds_templates/fds_patient_registration_details_segment1';
import Fds_patient_discharged_details_segment from '@acutech_modules/FDS/fds_templates/fds_patient_discharged_details_segment';
import { SVG_Female_Icon, SVG_Male_Icon } from '../../../../_Svgs/CustomSvg';
import Image from 'next/image';
import { SxProps } from '@mui/joy/styles/types';
import { useFormContext } from 'react-hook-form';
import _ from 'lodash';
import Loader2 from '../../../../../_Layouts/Loader2';
import CloseIcon from '@mui/icons-material/Close';
import SaveRoundedIcon from '@mui/icons-material/SaveRounded';
import { InsertUpdateBedTransferEP } from '@acutech_WEP_FORMS/HCS/hcs_patient_bedsWEB/hcs_patient_bedsWEB';
import { toast } from 'react-toastify';
import { GlobalDateTimeFormat, isParseDateFormatter } from '@acutech_utils/appConstants';
import { GetUserPermissionEP } from '@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/sym_user_permissionsWEB';
import LayoutSet1 from '@acutech_LAYOUTS/LayoutSet1';
import Hcs_bed_list_section from './hcs_bed_list_section';

// ─── Types ──────────────────────────────────────────────────────────────────

interface IDefaultValue {
    ddl_groupby_list?: string;
    txt_transfer_reason?: string;
}

export interface IDialogContentProps
    extends Pick<
        IBedSegmentProps,
        | 'isCardClickable'
        | 'isToolTipEnable'
        | 'onHandleCardClick'
        | 'onHandleModalClose'
        | 'isCloseButtonVisible'
        | 'showBedList'
        | 'showFilterSegment'
        | 'showPatientDetailsSegment'
        | 'patient_detail'
        | 'tooglebtn'
        | 'bedId'
        | 'transferTemplate'
        | 'oldPatientID'
        | 'handleOnSearchClick'
        | 'showfooter'
    > { }






const CustomAvtar = React.memo(
    ({
        sx = { alignSelf: 'center', width: '32px', height: '32px', color: 'white' },
        src,
        children,
        title,
    }: IBedListAvtar) => (
        <Tooltip arrow title={title}>
            <Avatar src={src} sx={sx} variant="solid">
                {children}
            </Avatar>
        </Tooltip>
    )
);
CustomAvtar.displayName = 'CustomAvtar';



const CountView = React.memo(({ bedDetails }: { bedDetails: IBedList[] }) => {
    const size = '29px';

    const totalAvailable = bedDetails.filter((x) => x.current_bed_status === 'Available');
    const inUse = bedDetails.filter((x) => x.current_bed_status === 'In Use');
    const underConstruction = bedDetails.filter((x) => x.current_bed_status === 'Under Construction');
    const total = totalAvailable.length + inUse.length + underConstruction.length;

    const customSx: SxProps = {
        alignSelf: 'center',
        width: size,
        height: size,
        color: 'white',
        fontSize: '11px',
    };

    return (
        <Stack direction="row" spacing={1}>
            <CustomAvtar title="Available" sx={{ ...customSx, backgroundColor: 'green' }}>
                {totalAvailable.length}
            </CustomAvtar>
            <CustomAvtar title="In Use" sx={{ ...customSx, backgroundColor: 'red' }}>
                {inUse.length}
            </CustomAvtar>
            <CustomAvtar title="Under Construction" sx={{ ...customSx, backgroundColor: '#ff9933' }}>
                {underConstruction.length}
            </CustomAvtar>
            <FormLabelAT sx={{ fontSize: '13px' }}>{'='}</FormLabelAT>
            <CustomAvtar title="Total" sx={{ ...customSx, backgroundColor: '#0000cc' }}>
                {total}
            </CustomAvtar>
        </Stack>
    );
});
CountView.displayName = 'CountView';





const Hcs_bed_list_layout_content_seg = ({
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
    showfooter,
}: IDialogContentProps) => {


    const [patientsdetail, setPatientsDetail] = React.useState<
        IPatientAdmissionBillingDetails | IPatientTemplateRes1
    >({} as IPatientAdmissionBillingDetails | IPatientTemplateRes1);

    const [sectionProperty, setSectionProperties] = React.useState({ isSavingLoading: false });
    const [beddetails, setBeddetails] = React.useState<{ bed_id?: number }>({});
    const [bedlist, setBedlist] = React.useState<IBedList[]>([]);
    const [filterData, setFilterData] = React.useState<Date | string | null>(null);
    const [fetchloading, setfetchloading] = React.useState<boolean>(false);


    const { getValues, watch } = useFormContext<IDefaultValue>();


    const { data: UserPremissionDetails } = useQuery({
        queryKey: ['UserPremissionDetailkey'],
        refetchOnWindowFocus: false,
        queryFn: async () =>
            await GetUserPermissionEP('HCS/hcs_patients_bed_transfer', true, 5, 1, ''),
    });

    const { tab_transfer_bed_ViewAllowed } = React.useMemo(() => {
        const segmentList = UserPremissionDetails?.data?.segment_list || [];
        const getViewAllowed = (code: string) =>
            segmentList.find((s: { segment_code: string }) => s.segment_code === code)
                ?.segment_view_allowed ?? false;
        return { tab_transfer_bed_ViewAllowed: getViewAllowed('tab_transfer_bed') };
    }, [UserPremissionDetails]);


    const {
        isLoading: isFormLoading,
        isFetching: isFormFetching,
        isError: isFormError,
        data: formData,
    } = useQuery({
        queryKey: ['hcs_common_bed_list'],
        refetchOnWindowFocus: false,
        queryFn: async () => {
            const res = await GetUserFormRuleEP('hcs_common_bed_list');
            return res ? res.data[0] : {};
        },
    });


    const segmentColValues: IBedListFormTabs | undefined = React.useMemo(() => {
        const segmentValues: IBedListFormTabs = {};
        if (!isFormError && formData) {
            for (const [, value] of Object.entries(formData)) {
                if (Array.isArray(value)) {
                    for (const f_tabs of value) {
                        segmentValues[f_tabs.tab_internal_control_id as unknown as 'tab_patient_details'] = f_tabs;
                        for (const c_tabs of Object.entries(f_tabs)) {
                            const ccl = new Map();
                            if (Array.isArray(c_tabs[1])) {
                                for (const f_ccl of c_tabs[1] as any[]) {
                                    ccl.set(f_ccl.column_internal_control_id, f_ccl);
                                }
                                segmentValues[
                                    f_tabs.tab_internal_control_id as unknown as 'tab_patient_details'
                                ]!.columns = Object.fromEntries(ccl);
                            }
                        }
                    }
                }
            }
            return {
                ...segmentValues,
                column_form_rule_id: formData?.column_form_rule_id as Number,
                form_name: formData?.form_name as string,
                display_name: formData?.display_name as string,
            } as IBedListFormTabs;
        }
    }, [formData, isFormError]);


    const onHandleCardClick1 = (selectedDetails: IBedList) => {
        if (selectedDetails) {
            onHandleCardClick?.(selectedDetails);
            setBeddetails(selectedDetails);
        }
    };

    const [patiendBedId, setPatientBedId] = React.useState<number | null>(0);

    React.useEffect(() => {
        if (patiendBedId && patiendBedId > 0 && onHandleModalClose) {
            onHandleModalClose();
        }
    }, [patiendBedId]);

    const onHandleSaveBnClick = async () => {
        if (!beddetails?.bed_id || beddetails.bed_id <= 0) {
            toast.error('Please select a bed to save');
            return;
        }
        const vValues = getValues();
        const jsonobj = {
            flag: '',
            old_patient_bed_id: patient_detail?.patient_bed_id ?? oldPatientID,
            patient_encounter_id: patient_detail?.patient_encounter_id,
            patient_admission_date: filterData,
            new_bed_id: beddetails.bed_id ?? 0,
            validate_user_id: null,
            web_page_url: '',
            transfer_reason: vValues?.txt_transfer_reason,
            status: true,
            user_id: 0,
            session_id: '',
            language_id: null,
            location_id: 3,
            installation_id: 1,
            org_id: 5,
            json_filter: '',
        };
        try {
            setSectionProperties((prev) => ({ ...prev, isSavingLoading: true }));
            const res = await InsertUpdateBedTransferEP(jsonobj);
            toast[res.action as 'success'](res?.title);
            if (res.data[0].patient_bed_id > 0 && handleOnSearchClick) {
                setPatientBedId(res.data[0].patient_bed_id);
                await handleOnSearchClick();
            }
        } catch {
            toast.error('Something went wrong');
        } finally {
            setSectionProperties((prev) => ({ ...prev, isSavingLoading: false }));
        }
    };

    const handleGetpatientDetail = React.useCallback(
        async (vPatientData: IPatientAdmissionBillingDetails | IPatientTemplateRes1) => {
            await setPatientsDetail(vPatientData);
        },
        []
    );

    const handleOnData = React.useCallback(
        (vBedList: IBedList[], loading: boolean, time: Date | string | null) => {
            if (vBedList) setBedlist(vBedList);
            if (time) setFilterData(time);
            setfetchloading(loading);
        },
        []
    );


    const columns = segmentColValues?.tab_bedlist_details?.columns;

    const GroupByList = React.useMemo(() => {
        const fValue = columns?.ddl_groupby_list?.column_filter_values;
        const filterOption: [{ value: string; code: string }] =
            fValue && fValue !== '' ? JSON.parse(fValue) : undefined;
        return filterOption;
    }, [columns?.ddl_groupby_list?.column_filter_values]);

    const GroupBy = watch('ddl_groupby_list');

    let vBedList: IBedList[] = [];
    if (GroupBy === 'Facility') {
        vBedList = _(bedlist)
            .groupBy((x: IBedList) => x?.facility_code)
            .map((group: IBedList[]) => {
                if (group.length > 0) group[0].firstInGroup = true;
                return group;
            })
            .flatten()
            .value();
    } else if (GroupBy === 'Bed_Status') {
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
        <LayoutSet1
            title="Bed List"
            sx={{ borderRadius: '16px', margin: 0, boxShadow: 'none', borderColor: 'divider' }}
        >
            <Grid container sx={{ ...containerSpacing1CSS, flex: 1 }}>


                <Grid xs={12}>
                    {showPatientDetailsSegment &&
                        segmentColValues?.tab_patient_details?.tab_visibility &&
                        Number(patient_detail?.patient_id) > 0 && (
                            <LayoutSet2
                                titleContainerSx={{ flex: 1 }}
                                title={
                                    Number(patientsdetail?.patient_id) > 0
                                        ? patientsdetail?.patient_name
                                        : 'Patients Detail'
                                }
                                subtitle={
                                    <>

                                        {(tooglebtn === 'ADMITTED_PATIENT' || transferTemplate === 'transfer') && (
                                            <Typography>
                                                {patientsdetail?.admission_number && (
                                                    <Tooltip arrow title="Admission Number">
                                                        <span>{patientsdetail?.admission_number}</span>
                                                    </Tooltip>
                                                )}
                                                {patientsdetail?.in_time && (
                                                    <>
                                                        {' | '}
                                                        <Tooltip arrow title="Admission Date">
                                                            <span>
                                                                {isParseDateFormatter(
                                                                    patientsdetail?.in_time as unknown as Date,
                                                                    GlobalDateTimeFormat()
                                                                )}
                                                            </span>
                                                        </Tooltip>
                                                    </>
                                                )}
                                                {patientsdetail?.bed_number && (
                                                    <>
                                                        {' | '}
                                                        <Tooltip arrow title="Bed Number">
                                                            <span>{patientsdetail?.bed_number}</span>
                                                        </Tooltip>
                                                    </>
                                                )}
                                                {patientsdetail?.facility_name && (
                                                    <span>
                                                        {' | '}
                                                        <Tooltip arrow title="Room Number(Facility, Floor)">
                                                            <span>
                                                                {patientsdetail?.room_number ?? ''} (
                                                                {patientsdetail?.facility_name},{' '}
                                                                {patientsdetail?.floor_number})
                                                            </span>
                                                        </Tooltip>
                                                    </span>
                                                )}
                                            </Typography>
                                        )}


                                        {tooglebtn === 'NEW_ADMISSION' && (
                                            <Typography>
                                                {patientsdetail?.registration_number && (
                                                    <Tooltip arrow title="Registration Number">
                                                        <span>{patientsdetail?.registration_number}</span>
                                                    </Tooltip>
                                                )}
                                                {patientsdetail?.registration_date_with_time && (
                                                    <>
                                                        {' | '}
                                                        <Tooltip arrow title="Registration Date">
                                                            <span>{patientsdetail?.registration_date_with_time}</span>
                                                        </Tooltip>
                                                    </>
                                                )}
                                            </Typography>
                                        )}


                                        {tooglebtn === 'DISCHARGED_PATIENT' && (
                                            <Typography>
                                                {patientsdetail?.admission_number && (
                                                    <Tooltip arrow title="Admission Number">
                                                        <span>{patientsdetail?.admission_number}</span>
                                                    </Tooltip>
                                                )}
                                                {patientsdetail?.customer_type && (
                                                    <>
                                                        {' | '}
                                                        <Tooltip arrow title="Sponsor Name">
                                                            <span>{patientsdetail?.customer_type}</span>
                                                        </Tooltip>
                                                    </>
                                                )}
                                                {patientsdetail?.in_time && (
                                                    <>
                                                        {' | '}
                                                        <Tooltip arrow title="Admission Date">
                                                            <span>
                                                                {isParseDateFormatter(
                                                                    patientsdetail?.in_time as unknown as Date,
                                                                    GlobalDateTimeFormat()
                                                                )}
                                                            </span>
                                                        </Tooltip>
                                                    </>
                                                )}
                                                {patientsdetail?.billing_number && (
                                                    <>
                                                        {' | '}
                                                        <Tooltip arrow title="Billing Number">
                                                            <span>{patientsdetail?.billing_number}</span>
                                                        </Tooltip>
                                                    </>
                                                )}
                                                {patientsdetail && (
                                                    <div>
                                                        {patientsdetail.customer_code && (
                                                            <Tooltip arrow title="Sponsor Code">
                                                                <span>{patientsdetail.customer_code}</span>
                                                            </Tooltip>
                                                        )}
                                                        {patientsdetail.out_time && (
                                                            <>
                                                                {' | '}
                                                                <Tooltip arrow title="Discharge Date">
                                                                    <span>
                                                                        {isParseDateFormatter(
                                                                            patientsdetail?.out_time as unknown as Date,
                                                                            GlobalDateTimeFormat()
                                                                        )}
                                                                    </span>
                                                                </Tooltip>
                                                            </>
                                                        )}
                                                        {patientsdetail.ip_number && (
                                                            <>
                                                                {' | '}
                                                                <Tooltip arrow title="IP Number">
                                                                    <span>{patientsdetail.ip_number}</span>
                                                                </Tooltip>
                                                            </>
                                                        )}
                                                    </div>
                                                )}
                                            </Typography>
                                        )}
                                    </>
                                }
                                widgetIcon={
                                    patientsdetail?.gender?.toUpperCase() === 'MALE' ? (
                                        <SVG_Male_Icon fontColor="#077263" />
                                    ) : patientsdetail?.gender?.toUpperCase() === 'FEMALE' ? (
                                        <SVG_Female_Icon fontColor="#077263" />
                                    ) : (
                                        <Image width={20} height={20} alt="Patient" src="/images/patient_img.svg" />
                                    )
                                }
                                toolbar={
                                    <Stack direction="row" spacing={0.5} alignItems="center">
                                        {columns?.ddl_groupby_list?.column_visibility && (
                                            <SelectRF
                                                label={null}
                                                name="ddl_groupby_list"
                                                size="sm"
                                                slotProps={{ listbox: { about: 'accordionToolbarContainer' } }}
                                            >
                                                {GroupByList?.map((item: { value: string; code: string }) => (
                                                    <Option key={item.value} value={item.value}>
                                                        {item.code}
                                                    </Option>
                                                ))}
                                            </SelectRF>
                                        )}
                                        <CountView bedDetails={vBedList} />
                                    </Stack>
                                }
                            >
                                {(tooglebtn === 'ADMITTED_PATIENT' || transferTemplate === 'transfer') && (
                                    <Fds_patient_admitted_details_segment1
                                        patient_id={Number(patient_detail?.patient_id) ?? 0}
                                        patient_encounter_id={Number(patient_detail?.patient_encounter_id)}
                                        handleGetpatientDetail={handleGetpatientDetail}
                                    />
                                )}
                                {tooglebtn === 'NEW_ADMISSION' && (
                                    <Fds_patient_registration_details_segment1
                                        patient_id={Number(patient_detail?.patient_id)}
                                        ssn_number=""
                                        handleGetpatientDetail={handleGetpatientDetail}
                                    />
                                )}
                                {tooglebtn === 'DISCHARGED_PATIENT' && (
                                    <Fds_patient_discharged_details_segment
                                        patient_id={Number(patient_detail?.patient_id)}
                                        patient_encounter_id={Number(patient_detail?.patient_encounter_id)}
                                        handleGetpatientDetail={handleGetpatientDetail}
                                    />
                                )}
                            </LayoutSet2>
                        )}
                </Grid>


                <Grid xs={12}>
                    {/* <Box sx={{ flex: 1 }}>
                        <Loader2
                            sx={{ display: Boolean(isFormLoading || isFormFetching) ? 'flex' : 'none' }}
                            msg="Loading's data .."
                        /> */}
                    <Hcs_bed_list_section
                        isCloseButtonVisible={false}
                        showBedList={showBedList}
                        showFilterSegment={showFilterSegment}
                        showPatientDetailsSegment={showPatientDetailsSegment}
                        isCardClickable={isCardClickable}
                        isToolTipEnable={isToolTipEnable}
                        onHandleCardClick={onHandleCardClick1}
                        onHandleModalClose={onHandleModalClose}
                        tooglebtn={tooglebtn}
                        patient_detail={patient_detail}
                        bedId={bedId}
                        segmentColValues={segmentColValues}
                        handleOnData={handleOnData}
                        vBedList={vBedList}
                        GroupBy={GroupBy}
                        isloading={fetchloading}
                    />
                    {/* </Box> */}
                </Grid>


                {showfooter && (
                    <Grid xs={12}>
                        <Stack direction="column" sx={{ flex: '1 1 auto', rowGap: 1 }}>
                            {segmentColValues?.tab_patient_details?.columns?.lbl_transfer_on?.column_visibility && (
                                <Stack direction="row" sx={{ flex: '1 1 auto', columnGap: 1 }}>
                                    <FormLabelAT>
                                        {segmentColValues?.tab_patient_details?.columns?.lbl_transfer_on?.column_display_name_1}
                                    </FormLabelAT>
                                    {segmentColValues?.tab_patient_details?.columns?.dt_transfer_date?.column_visibility && (
                                        <DatePickerRF name="dt_transfer_date" />
                                    )}
                                    {segmentColValues?.tab_patient_details?.columns?.dt_transfer_time?.column_visibility && (
                                        <TimePickerRF name="dt_transfer_time" />
                                    )}
                                    {segmentColValues?.tab_patient_details?.columns?.ddl_requisition_no?.column_visibility && (
                                        <SelectRF
                                            label={null}
                                            name="ddl_requisition_no"
                                            startDecorator={
                                                <Stack direction="row" spacing={0.5}>
                                                    <Typography level="body-sm">Requisition No.</Typography>
                                                    <Typography level="body-sm">|</Typography>
                                                </Stack>
                                            }
                                            size="sm"
                                            slotProps={{ listbox: { about: 'accordionToolbarContainer' } }}
                                        />
                                    )}
                                </Stack>
                            )}

                            {segmentColValues?.tab_patient_details?.columns?.txt_transfer_reason?.column_visibility && (
                                <Grid xs={12}>
                                    <FormLabelAT>
                                        {segmentColValues?.tab_patient_details?.columns?.txt_transfer_reason?.column_display_name_1}
                                    </FormLabelAT>
                                    <TextAreaRF name="txt_transfer_reason" label="" sx={{ width: '100%' }} />
                                </Grid>
                            )}

                            <Stack direction="row" sx={{ flex: '1 1 auto', columnGap: 1 }}>
                                {segmentColValues?.tab_patient_details?.columns?.btn_close?.column_visibility && (
                                    <Button
                                        color="danger"
                                        variant="soft"
                                        sx={{ flexGrow: 1 }}
                                        startDecorator={<CloseIcon />}
                                        onClick={onHandleModalClose}
                                    >
                                        {segmentColValues?.tab_patient_details?.columns?.btn_close?.column_display_name_1}
                                    </Button>
                                )}
                                {segmentColValues?.tab_patient_details?.columns?.btn_submit?.column_visibility &&
                                    tab_transfer_bed_ViewAllowed && (
                                        <Button
                                            color="primary"
                                            onClick={onHandleSaveBnClick}
                                            sx={{ flexGrow: 1 }}
                                            loading={sectionProperty?.isSavingLoading}
                                            startDecorator={<SaveRoundedIcon />}
                                            variant="soft"
                                        >
                                            {segmentColValues?.tab_patient_details?.columns?.btn_submit?.column_display_name_1}
                                        </Button>
                                    )}
                            </Stack>
                        </Stack>
                    </Grid>
                )}
            </Grid>
        </LayoutSet1>
    );
};

export default React.memo(Hcs_bed_list_layout_content_seg);
Hcs_bed_list_layout_content_seg.displayName = 'Hcs_bed_list_layout_content_seg';