import { containerSpacing1CSS } from '@acutech_appearance/customStyle';
import { Box, Button, Grid, Stack, Tooltip, Typography } from '@mui/joy';
import React from 'react';
import DatePickerRF from '@acutech_lib/DatePickerRF';
import { FormLabelAT } from '@acutech_lib/FormLabelAT';
import TimePickerRF from '@acutech_lib/TimePickerRF';
import SelectRF from '@acutech_lib/SelectRF';
import TextAreaRF from '@acutech_lib/TextAreaRF';
import { Option } from '@mui/joy';
import { IPatientAdmissionBillingDetails } from '@acutech_WEP_GLOBAL/FDS/fds_patient_detailsWEB/Ifds_patient_detailsWEB';
import { IPatientTemplateRes1 } from '@acutech_modules/FDS/fds_templates/fds_patient_admitted_details_segment1';
import Fds_patient_admitted_details_segment1 from '@acutech_modules/FDS/fds_templates/fds_patient_admitted_details_segment1';
import Fds_patient_registration_details_segment1 from '@acutech_modules/FDS/fds_templates/fds_patient_registration_details_segment1';
import Fds_patient_discharged_details_segment from '@acutech_modules/FDS/fds_templates/fds_patient_discharged_details_segment';
import LayoutSet2 from '../../../../../_Layouts/LayoutSet2';
import Loader2 from '../../../../../_Layouts/Loader2';
import { SVG_Female_Icon, SVG_Male_Icon } from '../../../../_Svgs/CustomSvg';
import Image from 'next/image';
import CloseIcon from '@mui/icons-material/Close';
import SaveRoundedIcon from '@mui/icons-material/SaveRounded';
import { IBedList, IBedListFormTabs } from './ihcs_bed_list1';
import { GlobalDateTimeFormat, isParseDateFormatter } from '@acutech_utils/appConstants';



interface IBedListAvtar {
    sx?: object;
    src?: string;
    children?: React.ReactNode;
    title?: string;
}

import { Avatar } from '@mui/joy';
import { SxProps } from '@mui/joy/styles/types';
import LayoutSet1 from '@acutech_LAYOUTS/LayoutSet1';
import Hcs_bed_list_section1 from './hcs_bed_list_section1';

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
            <FormLabelAT sx={{ fontSize: '13px' }}>=</FormLabelAT>
            <CustomAvtar title="Total" sx={{ ...customSx, backgroundColor: '#0000cc' }}>
                {total}
            </CustomAvtar>
        </Stack>
    );
});
CountView.displayName = 'CountView';
const PatientSubtitle = React.memo(
    ({
        tooglebtn,
        transferTemplate,
        patientsdetail,
    }: {
        tooglebtn?: string;
        transferTemplate?: string;
        patientsdetail: IPatientAdmissionBillingDetails | IPatientTemplateRes1;
    }) => {
        if (tooglebtn === 'ADMITTED_PATIENT' || transferTemplate === 'transfer') {
            return (
                <Typography>
                    {patientsdetail?.customer_code && (
                        <Tooltip arrow title="Sponsor Name">
                            <span>{patientsdetail.customer_code}</span>
                        </Tooltip>
                    )}
                    {patientsdetail?.admission_number && (
                        <>
                            {' | '}
                            <Tooltip arrow title="Admission Number">
                                <span>{patientsdetail.admission_number}</span>
                            </Tooltip>
                        </>
                    )}
                    {patientsdetail?.in_time && (
                        <>
                            {' | '}
                            <Tooltip arrow title="Admission Date">
                                <span>{isParseDateFormatter(patientsdetail.in_time as unknown as Date, GlobalDateTimeFormat())}</span>
                            </Tooltip>
                        </>
                    )}
                    {patientsdetail?.billing_number && (
                        <>
                            {' | '}
                            <Tooltip arrow title="Billing Number">
                                <span>{patientsdetail.billing_number}</span>
                            </Tooltip>
                        </>
                    )}
                </Typography>
            );
        }

        if (tooglebtn === 'NEW_ADMISSION') {
            return (
                <Typography>
                    {patientsdetail?.registration_number && (
                        <Tooltip arrow title="Registration Number">
                            <span>{patientsdetail.registration_number}</span>
                        </Tooltip>
                    )}
                    {patientsdetail?.registration_date_with_time && (
                        <>
                            {' | '}
                            <Tooltip arrow title="Registration Date">
                                <span>{patientsdetail.registration_date_with_time}</span>
                            </Tooltip>
                        </>
                    )}
                </Typography>
            );
        }

        if (tooglebtn === 'DISCHARGED_PATIENT') {
            return (
                <Typography>
                    {patientsdetail?.admission_number && (
                        <Tooltip arrow title="Admission Number">
                            <span>{patientsdetail.admission_number}</span>
                        </Tooltip>
                    )}
                    {patientsdetail?.customer_type && (
                        <>
                            {' | '}
                            <Tooltip arrow title="Sponsor Name">
                                <span>{patientsdetail.customer_type}</span>
                            </Tooltip>
                        </>
                    )}
                    {patientsdetail?.in_time && (
                        <>
                            {' | '}
                            <Tooltip arrow title="Admission Date">
                                <span>{isParseDateFormatter(patientsdetail.in_time as unknown as Date, GlobalDateTimeFormat())}</span>
                            </Tooltip>
                        </>
                    )}
                    {patientsdetail?.billing_number && (
                        <>
                            {' | '}
                            <Tooltip arrow title="Billing Number">
                                <span>{patientsdetail.billing_number}</span>
                            </Tooltip>
                        </>
                    )}
                    <div>
                        {patientsdetail?.customer_code && (
                            <Tooltip arrow title="Sponsor Code">
                                <span>{patientsdetail.customer_code}</span>
                            </Tooltip>
                        )}
                        {patientsdetail?.out_time && (
                            <>
                                {' | '}
                                <Tooltip arrow title="Discharge Date">
                                    <span>{isParseDateFormatter(patientsdetail.out_time as unknown as Date, GlobalDateTimeFormat())}</span>
                                </Tooltip>
                            </>
                        )}
                        {patientsdetail?.ip_number && (
                            <>
                                {' | '}
                                <Tooltip arrow title="IP Number">
                                    <span>{patientsdetail.ip_number}</span>
                                </Tooltip>
                            </>
                        )}
                    </div>
                </Typography>
            );
        }

        return null;
    }
);
PatientSubtitle.displayName = 'PatientSubtitle';



export interface IHcsBedListLayoutContentProps {
    patientsdetail: IPatientAdmissionBillingDetails | IPatientTemplateRes1;
    patient_detail?: any;
    tooglebtn?: string;
    transferTemplate?: string;
    flag?: string;
    segmentColValues?: IBedListFormTabs;
    isFormLoading?: boolean;
    isFormFetching?: boolean;
    showPatientDetailsSegment?: boolean;
    vBedList: IBedList[];
    GroupBy?: string;
    GroupByList?: { value: string; code: string }[];
    fetchloading?: boolean;
    bedId?: number;
    showBedList?: boolean;
    showFilterSegment?: boolean;
    isCardClickable?: boolean;
    isToolTipEnable?: boolean;
    showfooter?: boolean;
    sectionProperty?: { isSavingLoading: boolean };
    beddetails?: { bed_id?: number };
    handleGetpatientDetail: (data: IPatientAdmissionBillingDetails | IPatientTemplateRes1) => void;
    handleOnData: (bedlist: IBedList[], loading: boolean, time: Date | string | null) => void;
    onHandleCardClick1: (selectedDetails: IBedList) => void;
    onHandleModalClose?: (bedId?: number) => void;
    onHandleSaveBnClick: () => void;
    handleOnOK: () => void;
    oldPatientID?: number;
}


const Hcs_bed_list_layout_content_section = ({
    patientsdetail,
    patient_detail,
    tooglebtn,
    transferTemplate,
    flag,
    segmentColValues,
    isFormLoading,
    isFormFetching,
    showPatientDetailsSegment,
    vBedList,
    GroupBy,
    GroupByList,
    fetchloading,
    bedId,
    showBedList,
    showFilterSegment,
    isCardClickable,
    isToolTipEnable,
    showfooter,
    sectionProperty,
    beddetails,
    handleGetpatientDetail,
    handleOnData,
    onHandleCardClick1,
    onHandleModalClose,
    onHandleSaveBnClick,
    handleOnOK,
    oldPatientID,
}: IHcsBedListLayoutContentProps) => {
    const columns = segmentColValues?.tab_patient_details?.columns;
    const bedlistColumns = segmentColValues?.tab_bedlist_details?.columns;

    const widgetIcon =
        patientsdetail?.gender?.toUpperCase() === 'MALE' ? (
            <SVG_Male_Icon fontColor="#077263" />
        ) : patientsdetail?.gender?.toUpperCase() === 'FEMALE' ? (
            <SVG_Female_Icon fontColor="#077263" />
        ) : (
            <Image width={20} height={20} alt="Patient" src="/images/patient_img.svg" />
        );

    const toolbar = (
        <Stack about="accordionToolbarContainer" direction="row" spacing={0.5} textAlign="center" alignItems="center">
            {bedlistColumns?.ddl_groupby_list?.column_visibility && GroupByList && (
                <SelectRF
                    label={null}
                    name="ddl_groupby_list"
                    size="sm"
                    slotProps={{ listbox: { about: 'accordionToolbarContainer' } }}
                >
                    {GroupByList.map((item) => (
                        <Option key={item.value} value={item.value}>
                            {item.code}
                        </Option>
                    ))}
                </SelectRF>
            )}
            <CountView bedDetails={vBedList} />
        </Stack>
    );

    return (
        <LayoutSet1
            title="Bed List"

            sx={{
                borderRadius: "16px",
                margin: 0,
                boxShadow: "none",
                borderColor: "divider",
            }}
        >
            <Grid container sx={{ ...containerSpacing1CSS, flex: 1 }}>


                <Grid xs={12}>
                    {showPatientDetailsSegment &&
                        segmentColValues?.tab_patient_details?.tab_visibility &&
                        Number(patient_detail?.patient_id) > 0 && (
                            <LayoutSet2
                                expanded={false}
                                titleContainerSx={{ flex: 1 }}
                                title={
                                    Number(patientsdetail?.patient_id) > 0
                                        ? patientsdetail?.patient_name
                                        : 'Patients Detail'
                                }
                                subtitle={
                                    <PatientSubtitle
                                        tooglebtn={tooglebtn}
                                        transferTemplate={transferTemplate}
                                        patientsdetail={patientsdetail}
                                    />
                                }
                                widgetIcon={widgetIcon}
                                toolbar={toolbar}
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
                    {/* <Box sx={{ flex: 1 }}> */}
                    {/* <Loader2
                            sx={{ display: Boolean(isFormLoading || isFormFetching) ? 'flex' : 'none' }}
                            msg="Loading Bed List data .."
                        /> */}
                    <Hcs_bed_list_section1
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


                <Grid xs={12}>
                    {showfooter && (
                        <Stack direction="column" sx={{ flex: '1 1 auto', rowGap: 1 }}>


                            {columns?.lbl_transfer_on?.column_visibility && (
                                <Stack direction="row" sx={{ flex: '1 1 auto', columnGap: 1 }}>
                                    <FormLabelAT>
                                        {columns.lbl_transfer_on.column_display_name_1}
                                    </FormLabelAT>
                                    {columns?.dt_transfer_date?.column_visibility && (
                                        <DatePickerRF name="dt_transfer_date" />
                                    )}
                                    {columns?.dt_transfer_time?.column_visibility && (
                                        <TimePickerRF name="dt_transfer_time" />
                                    )}
                                    {columns?.ddl_requisition_no?.column_visibility && (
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

                            {/* Transfer Reason */}
                            {columns?.txt_transfer_reason?.column_visibility && flag === 'transfer' && (
                                <Grid xs={12}>
                                    <FormLabelAT>
                                        {columns.txt_transfer_reason.column_display_name_1}
                                    </FormLabelAT>
                                    <TextAreaRF name="txt_transfer_reason" label="" sx={{ width: '100%' }} />
                                </Grid>
                            )}

                            {/* Action Buttons */}
                            <Stack direction="row" sx={{ flex: '1 1 auto', columnGap: 1 }}>
                                {columns?.btn_close?.column_visibility && (
                                    <Button
                                        color="danger"
                                        variant="soft"
                                        sx={{ flexGrow: 1 }}
                                        startDecorator={<CloseIcon />}
                                        onClick={() => onHandleModalClose?.(beddetails?.bed_id)}
                                    >
                                        {columns.btn_close.column_display_name_1}
                                    </Button>
                                )}
                                {columns?.btn_submit?.column_visibility &&
                                    (Number(oldPatientID) === 0 ? (
                                        <Button
                                            color="primary"
                                            onClick={onHandleSaveBnClick}
                                            sx={{ flexGrow: 1 }}
                                            loading={sectionProperty?.isSavingLoading}
                                            startDecorator={<SaveRoundedIcon />}
                                            variant="soft"
                                        >
                                            Save
                                        </Button>
                                    ) : (
                                        <Button
                                            color="primary"
                                            sx={{ flexGrow: 1 }}
                                            onClick={handleOnOK}
                                            loading={sectionProperty?.isSavingLoading}
                                            startDecorator={<SaveRoundedIcon />}
                                            variant="soft"
                                        >
                                            {columns.btn_submit.column_display_name_1}
                                        </Button>
                                    ))}
                            </Stack>
                        </Stack>
                    )}
                </Grid>
            </Grid>
        </LayoutSet1>
    );
};

export default React.memo(Hcs_bed_list_layout_content_section);
Hcs_bed_list_layout_content_section.displayName = 'Hcs_bed_list_layout_content_section';