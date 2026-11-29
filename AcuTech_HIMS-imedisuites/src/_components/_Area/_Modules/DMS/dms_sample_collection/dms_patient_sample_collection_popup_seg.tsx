
import * as React from 'react';
import { Button, DialogActions, DialogContent, DialogTitle, Grid, Modal, ModalClose, ModalDialog, ModalOverflow, Stack, Tooltip, Typography, useTheme } from '@mui/joy';
import { containerSpacing2CSS } from '@acutech_appearance/customStyle';
import Fds_patient_registration_details_segment2 from '@acutech_modules/FDS/fds_templates/fds_patient_registration_details_segment2';
import Dms_pathology_sample_collection_item_details_popup_segmnet from './dms_patient_sample_collection_item_details_popup_sgm';
import Dms_pathology_sample_collection_bill_details_sgm from './dms_patient_sample_collection_bill_details_sgm';
import Dms_pathology_sample_collection_requisition_details_popup_seg from './dms_patient_sample_collection_requisition_details_popup_seg';
import LayoutSet1 from '../../../../_Layouts/LayoutSet1';
import Fds_patient_admitted_details_segment1, { IPatientTemplateRes1 } from '@acutech_modules/FDS/fds_templates/fds_patient_admitted_details_segment1';
import { ISampleCollectionColumnDetails, ISampleCollectionTabDetails } from './IDms_sample_collection_sec';
import Dms_casuality_detail_template from '../dms_templates/dms_casuality_detail_template';
import { IPatientRegDetailsTem1 } from '@acutech_modules/FDS/fds_templates/Ifds_patient_registration_details_segment';
import LayoutSet2 from '../../../../_Layouts/LayoutSet2';
import { SVG_Female_Icon, SVG_Male_Icon } from '../../../_Svgs/CustomSvg';
import Image from 'next/image';
import { useMediaQuery } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import SaveRoundedIcon from '@mui/icons-material/SaveRounded';
import { toast } from 'react-toastify';
import { v4 as uuidv4 } from "uuid";
import { InsertUpdateRequisitionSampleCollectionEP, InsertUpdateSampleCollectionEP } from '@acutech_WEP_FORMS/DMS/dms_sample_collection_headersWEB/dms_sample_collection_headersWEB';
interface IProps {
    tab_requisition_bill?: ISampleCollectionColumnDetails | undefined
    tab_popup?: ISampleCollectionTabDetails | undefined
    requisitionType?: any
    handleOnOpen: (vOpen: boolean, vData?: string) => void
    open: boolean
    selectedListTab: number
}
const Dms_patient_sample_collection_popup_seg = (props: IProps) => {
    const collectionitemData = React.useRef<any>(null);
    const tab_popup = props?.tab_popup
    const columns = tab_popup?.columns;
    const [patientDetail, setPatientsDetail] = React.useState<IPatientTemplateRes1 | IPatientRegDetailsTem1>();
    const [sectionProperty, setSectionProperties] = React.useState({
        isNewLoading: false,
        isSavingLoading: false,
        sectionKey: uuidv4(),
        isReadyForReload: false,

    });
    const handleGetpatientDetail = React.useCallback(async (vPatientData: IPatientTemplateRes1 | IPatientRegDetailsTem1) => {
        await setPatientsDetail(vPatientData)
    }, [])
    const handleOnClose = () => {
        props?.handleOnOpen(false)
    }
    const onHandleSaveBnClick = (async () => {
        debugger;
        const Data = await collectionitemData?.current?.getData();
        console.log("Data", Data?.adjustment_List);
        if (Data?.adjustment_List[0].requisition_header_id) {
            const jsonobj = {
                "json_sample_data": JSON.stringify(Data?.adjustment_List),
                "flag": "",
                "status": true,
                "user_id": 0,
                "session_id": "",
                "language_id": 0,
                "location_id": 0,
                "installation_id": 0,
                "org_id": 0,
                "json_filter": ""
            }
            console.log('jsonData', jsonobj);
            try {
                setSectionProperties((prev) => ({ ...prev, isSavingLoading: true }))
                const res = await InsertUpdateSampleCollectionEP(jsonobj);
                toast[res.action as 'success'](res?.title);
                setSectionProperties((prev) => ({ ...prev, isSavingLoading: false }))

                if (res.data?.sponsor_id) {
                    // if (SponsorId === res.data?.sponsor_id) {
                    // await sponsordataref();
                    if (res.action && res.action === 'success') {

                    }
                    // }
                    else {
                        // setSponsorId(res.data?.sponsor_id);
                        if (res.action && res.action === 'success') {

                        }
                    }
                }
            } catch (error) {
                toast.error("something went wrong");
            } finally {
                setSectionProperties((prev) => ({
                    ...prev,
                    isSavingLoading: false,
                }));
            }

        } else if (Data?.adjustment_List[0].billing_header_id) {
            const jsonobj = {
                "json_sample_data": JSON.stringify(Data?.adjustment_List),
                "flag": "",
                "status": true,
                "user_id": 0,
                "session_id": "",
                "language_id": 0,
                "location_id": 0,
                "installation_id": 0,
                "org_id": 0,
                "json_filter": ""
            }
            console.log('jsonData', jsonobj);
            try {
                setSectionProperties((prev) => ({ ...prev, isSavingLoading: true }))
                const res = await InsertUpdateRequisitionSampleCollectionEP(jsonobj);
                toast[res.action as 'success'](res?.title);
                setSectionProperties((prev) => ({ ...prev, isSavingLoading: false }))

                if (res.data?.sponsor_id) {
                    // if (SponsorId === res.data?.sponsor_id) {
                    // await sponsordataref();
                    if (res.action && res.action === 'success') {

                    }
                    // }
                    else {
                        // setSponsorId(res.data?.sponsor_id);
                        if (res.action && res.action === 'success') {

                        }
                    }
                }
            } catch (error) {
                toast.error("something went wrong");
            } finally {
                setSectionProperties((prev) => ({
                    ...prev,
                    isSavingLoading: false,
                }));
            }
        }

    })
    const theme = useTheme();
    const fullScreen = useMediaQuery(theme.breakpoints.down('md'));
    return (
        <Modal
            aria-labelledby="modal-title"
            aria-describedby="modal-desc"
            open={props?.open}
            onClose={() => props?.handleOnOpen(false)}
            sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', }}
        >
            <ModalOverflow>
                <ModalDialog
                    size='sm'
                    layout={fullScreen ? 'fullscreen' : 'center'}
                    sx={{
                        height: "100vh",
                        overflow: "auto",
                    }}>
                    <DialogTitle>   <ModalClose variant="plain" sx={{ mt: -1 }} size='lg' /></DialogTitle>

                    <Grid container sx={containerSpacing2CSS}>
                        <Grid sm={12} xs={12}>
                            {props?.requisitionType?.type === "IPD" && (
                                // <LayoutSet1 title='Addmission Details'>
                                <LayoutSet2 sx={{ height: "unset", margin: "unset" }}
                                    title={Number(patientDetail?.patient_id) > 0 ? patientDetail?.patient_name : "Addmission Details"}
                                    subtitle={
                                        <>
                                            <Typography>
                                                {patientDetail?.admission_number && (
                                                    <Tooltip arrow title={"Admission Number"}>
                                                        <span>{patientDetail?.admission_number}</span>
                                                    </Tooltip>
                                                )}
                                                {patientDetail?.admission_date && (
                                                    <>
                                                        {" | "}
                                                        <Tooltip arrow title={"Admission Date"}>
                                                            <span>{patientDetail?.admission_date}</span>
                                                        </Tooltip>
                                                    </>
                                                )}
                                                {patientDetail?.billing_number && (
                                                    <>
                                                        {" | "}
                                                        <Tooltip arrow title={"Billing Number"}>
                                                            <span>{patientDetail?.billing_number}</span>
                                                        </Tooltip>
                                                    </>
                                                )}
                                            </Typography>

                                        </>
                                    }
                                    widgetIcon={(patientDetail?.gender?.toUpperCase() == "MALE") ? (<SVG_Male_Icon fontColor="#077263" />) : (patientDetail?.gender?.toUpperCase() == "FEMALE") ? (
                                        <SVG_Female_Icon fontColor="#077263" />) : (!patientDetail?.gender) ? (<Image width={20} height={20} alt="Patient" src="/images/patient_img.svg" />) : (<Image width={20} height={20} alt="Patient" src="/images/patient_img.svg" />)}
                                >
                                    <Fds_patient_admitted_details_segment1
                                        isAddressSectionVisible={false}
                                        handleGetpatientDetail={handleGetpatientDetail}
                                        patient_id={props?.requisitionType?.Patient_id ?? 0}></Fds_patient_admitted_details_segment1>
                                </LayoutSet2>
                            )}
                            {props?.requisitionType?.type === "OPD" && (
                                // <LayoutSet1 title='Patient Details'>
                                <LayoutSet2 sx={{ height: "unset", margin: "unset" }}
                                    title={Number(patientDetail?.patient_id) > 0 ? patientDetail?.patient_name : "Patient Details"}
                                    subtitle={
                                        <>
                                            <Typography>
                                                {patientDetail?.registration_number && (
                                                    <Tooltip arrow title={"Registration Number"}>
                                                        <span>{patientDetail?.registration_number}</span>
                                                    </Tooltip>
                                                )}
                                                {patientDetail?.registration_date && (
                                                    <>
                                                        {" | "}
                                                        <Tooltip arrow title={"Registration Date"}>
                                                            <span>{patientDetail?.registration_date}</span>
                                                        </Tooltip>
                                                    </>
                                                )}
                                                {patientDetail?.billing_number && (
                                                    <>
                                                        {" | "}
                                                        <Tooltip arrow title={"Billing Number"}>
                                                            <span>{patientDetail?.billing_number}</span>
                                                        </Tooltip>
                                                    </>
                                                )}
                                            </Typography>

                                        </>
                                    }
                                    widgetIcon={(patientDetail?.gender?.toUpperCase() == "MALE") ? (<SVG_Male_Icon fontColor="#077263" />) : (patientDetail?.gender?.toUpperCase() == "FEMALE") ? (
                                        <SVG_Female_Icon fontColor="#077263" />) : (!patientDetail?.gender) ? (<Image width={20} height={20} alt="Patient" src="/images/patient_img.svg" />) : (<Image width={20} height={20} alt="Patient" src="/images/patient_img.svg" />)}
                                >
                                    <Fds_patient_registration_details_segment2
                                        patient_id={props?.requisitionType?.Patient_id ?? 0}
                                        handleGetpatientDetail={handleGetpatientDetail}
                                    // isAddressSectionVisible={false}
                                    ></Fds_patient_registration_details_segment2>
                                </LayoutSet2>
                            )}
                            {props?.requisitionType?.type === "Casualty" && (
                                <LayoutSet1 title='Casualty Details'>
                                    <Dms_casuality_detail_template patient_id={props?.requisitionType?.Patient_id ?? 0} ssn_number={''}></Dms_casuality_detail_template>
                                </LayoutSet1>
                            )}
                        </Grid>
                        {props?.selectedListTab === 0 && (
                            <Grid sm={12} xs={12}>
                                <Dms_pathology_sample_collection_requisition_details_popup_seg
                                    columns={props?.tab_requisition_bill}
                                    requisitionDetails={props?.requisitionType}></Dms_pathology_sample_collection_requisition_details_popup_seg>
                            </Grid>
                        )}
                        {props?.selectedListTab === 1 && (
                            <Grid sm={12} xs={12}>
                                <Dms_pathology_sample_collection_bill_details_sgm
                                    requisitionType={props?.requisitionType}
                                    columns={props?.tab_requisition_bill}
                                ></Dms_pathology_sample_collection_bill_details_sgm>
                            </Grid>
                        )}
                        {/* 
                        <Grid sm={12} xs={12}>
                            <Dms_pathology_sample_collection_item_details_popup_segmnet
                                requisition_header_id={props?.requisitionType?.requisition_header_id}
                                billing_header_id={props?.requisitionType?.billing_header_id}
                                columns={columns}
                                ref={collectionitemData}>
                            </Dms_pathology_sample_collection_item_details_popup_segmnet>
                        </Grid> */}

                    </Grid>

                    <DialogActions>
                        <Stack direction={'row'} sx={{ flex: '1 1 auto', columnGap: 1 }}>
                            {columns?.btn_popup_dismiss?.column_visibility && (
                                <Button
                                    color='danger'
                                    variant='soft'
                                    sx={{
                                        flexGrow: 1
                                    }}
                                    startDecorator={<CloseIcon />}
                                    onClick={() => props?.handleOnOpen(false)}
                                >{columns?.btn_popup_dismiss?.column_display_name_1}</Button>)}
                            {columns?.btn_popup_save?.column_visibility && (
                                <Button
                                    color='primary'
                                    onClick={onHandleSaveBnClick}
                                    sx={{
                                        flexGrow: 1
                                    }}
                                    startDecorator={<SaveRoundedIcon />}
                                    variant='soft'>{columns?.btn_popup_save?.column_display_name_1}</Button>)}
                        </Stack>

                    </DialogActions>

                </ModalDialog>
            </ModalOverflow>
        </Modal>
    )
}
export default React.memo(Dms_patient_sample_collection_popup_seg);

Dms_patient_sample_collection_popup_seg.displayName = 'Dms_patient_sample_collection_popup_seg';
