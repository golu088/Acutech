import * as React from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import Typography from '@mui/joy/Typography';
import "@acutech_appearance/responsive_tabel.css";
import { Chip, Grid, Tooltip } from '@mui/joy';
import { containerSpacing2CSS } from '@acutech_appearance/customStyle';
import Fds_patient_admitted_details_segment1, { IPatientTemplateRes1 } from '@acutech_modules/FDS/fds_templates/fds_patient_admitted_details_segment1';
import { IPatientRegDetailsTem1 } from '@acutech_modules/FDS/fds_templates/Ifds_patient_registration_details_segment';
import LayoutSet2 from '../../../../_Layouts/LayoutSet2';
import Fds_patient_registration_details_segment2 from '@acutech_modules/FDS/fds_templates/fds_patient_registration_details_segment2';
import Dms_casuality_detail_template from '../dms_templates/dms_casuality_detail_template';
import { SVG_Female_Icon, SVG_Male_Icon } from '../../../_Svgs/CustomSvg';
import Image from 'next/image';
import Dms_pathology_sample_collection_item_details_popup_segmnet from './dms_patient_sample_collection_item_details_popup_sgm';
import { GlobalDateTimeFormat, isParseDateFormatter } from '@acutech_utils/appConstants';
import { ChipTestStatus } from '@acutech_lib/ChipTestStatus';
interface IProp {
    selectedData?: any
    columns?: any
    tab_popup?: any
    tab_requisition_bill?: any
    handleOnSearch: () => Promise<void>;
    tabitemAddAllow?: boolean;
    setSelectedIndex: React.Dispatch<React.SetStateAction<null>>;
    setSelectedData: React.Dispatch<React.SetStateAction<null>>;
}
const Dms_patient_sample_collection_item_details_sgm = ({ selectedData, setSelectedData, setSelectedIndex, tab_popup, tab_requisition_bill, handleOnSearch, tabitemAddAllow }: IProp) => {
    const collectionitemData = React.useRef<any>(null);
    const [patientDetail, setPatientsDetail] = React.useState<IPatientTemplateRes1 | IPatientRegDetailsTem1>();
    const [count, setCount] = React.useState<number>(0)

    const handleGetpatientDetail = React.useCallback(async (vPatientData: IPatientTemplateRes1 | IPatientRegDetailsTem1) => {
        await setPatientsDetail(vPatientData)
    }, [])
    const countOfItems = React.useCallback(async (count: number) => {
        if (count) {
            setCount(count)
        } else {
            setCount(0)
        }
    }, [count])
    const formMethods = useForm<any>({
        //    defaultValues: initValues,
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

    return (
        <FormProvider {...formMethods}>

            <Grid container sx={containerSpacing2CSS}>
                <Grid sm={12} xs={12} md={12} sx={{ flex: 1 }} >
                    {selectedData?.bill_type === "IPD" && (
                        // <LayoutSet1 title='Addmission Details'>
                        <LayoutSet2 sx={{ height: "unset", margin: "unset", flex: 1 }}
                            title={Number(patientDetail?.patient_id) > 0 ? patientDetail?.patient_name : "Addmission Details"}
                            subtitle={
                                <>
                                    {patientDetail?.admission_number && (
                                        <React.Fragment>
                                            <Tooltip arrow title={"Admission Number"}>
                                                <span style={{ fontWeight: "bold" }}>{patientDetail?.admission_number}</span>
                                            </Tooltip>
                                            {" "}
                                            ( <Tooltip arrow title={"Admission Date"}>
                                                <span style={{ fontWeight: "bold" }}>{patientDetail?.admission_date}</span>
                                            </Tooltip>)
                                        </React.Fragment>
                                    )}

                                    {patientDetail?.customer_number && (
                                        <>
                                            {" | "}
                                            <Tooltip arrow title={"Company Name"}>
                                                <Typography>
                                                    <span style={{ fontWeight: "bold" }}>{patientDetail?.customer_name}</span>
                                                    {" "}
                                                    (<span style={{ fontWeight: "bold" }}>{patientDetail?.customer_number}</span>)
                                                </Typography>
                                            </Tooltip>

                                        </>
                                    )}

                                    {patientDetail?.bed_number && (
                                        <>
                                            {" | "}
                                            <Tooltip arrow title={"Bed Number ( Category )"}>
                                                <Typography>
                                                    <span style={{ fontWeight: "bold" }}>{patientDetail?.bed_number}</span>
                                                    {" "}
                                                    (<span style={{ fontWeight: "bold" }}>{patientDetail?.facility_name}</span>)
                                                </Typography>

                                            </Tooltip>

                                        </>
                                    )}
                                </>
                            }
                            widgetIcon={(patientDetail?.gender?.toUpperCase() == "MALE") ? (<SVG_Male_Icon fontColor="#077263" />) : (patientDetail?.gender?.toUpperCase() == "FEMALE") ? (
                                <SVG_Female_Icon fontColor="#077263" />) : (!patientDetail?.gender) ? (<Image width={20} height={20} alt="Patient" src="/images/patient_img.svg" />) : (<Image width={20} height={20} alt="Patient" src="/images/patient_img.svg" />)}
                            toolbar={
                                <Chip {...ChipTestStatus(selectedData?.collection_status)}>
                                    {count}
                                </Chip>
                            }
                        >
                            <Fds_patient_admitted_details_segment1
                                isAddressSectionVisible={false}
                                handleGetpatientDetail={handleGetpatientDetail}
                                patient_id={selectedData?.patient_id ?? 0}></Fds_patient_admitted_details_segment1>
                        </LayoutSet2>
                    )}
                    {selectedData?.bill_type === "OPD" && (
                        // <LayoutSet1 title='Patient Details'>
                        <LayoutSet2 sx={{ height: "unset", margin: "unset" }}
                            title={Number(patientDetail?.patient_id) > 0 ? patientDetail?.patient_name : "Patient Details"}
                            subtitle={
                                <>
                                    {" "}
                                    <Typography>
                                        {selectedData?.billing_date && (
                                            <Tooltip arrow title={"Billing Date"}>
                                                <span>{isParseDateFormatter(selectedData?.billing_date as unknown as Date, GlobalDateTimeFormat())}</span>
                                            </Tooltip>
                                        )}
                                        {/* {patientDetail?.registration_date && (
                                            <>
                                                {" | "}
                                                <Tooltip arrow title={"Registration Date"}>
                                                    <span>
                                                     
                                                        {patientDetail?.registration_date_with_time}
                                                    </span>
                                                </Tooltip>
                                            </>
                                        )} */}
                                        {selectedData?.billing_number && (
                                            <>
                                                {" | "}
                                                <Tooltip arrow title={"Billing Number"}>
                                                    <span>{selectedData?.billing_number}</span>
                                                </Tooltip>
                                            </>
                                        )}
                                    </Typography>

                                </>
                            }
                            widgetIcon={(patientDetail?.gender?.toUpperCase() == "MALE") ? (<SVG_Male_Icon fontColor="#077263" />) : (patientDetail?.gender?.toUpperCase() == "FEMALE") ? (
                                <SVG_Female_Icon fontColor="#077263" />) : (!patientDetail?.gender) ? (<Image width={20} height={20} alt="Patient" src="/images/patient_img.svg" />) : (<Image width={20} height={20} alt="Patient" src="/images/patient_img.svg" />)}
                            toolbar={
                                <Chip {...ChipTestStatus(selectedData?.collection_status)}>
                                    {`${"Pending"}:${count ?? 0}`}
                                </Chip>
                            }
                        >
                            <Fds_patient_registration_details_segment2
                                patient_id={selectedData?.patient_id ?? 0}
                                handleGetpatientDetail={handleGetpatientDetail}
                            // isAddressSectionVisible={false}
                            ></Fds_patient_registration_details_segment2>
                            {/* <Fds_patient_registration_details_segment1
                            patient_id={Number(patient_detail?.patient_id)}
                            ssn_number=""
                            handleGetpatientDetail={handleGetpatientDetail}
                          ></Fds_patient_registration_details_segment1> */}
                        </LayoutSet2>
                    )}
                    {selectedData?.bill_type === "Casualty" && (
                        <LayoutSet2 title='Casualty Details'>
                            <Dms_casuality_detail_template patient_id={selectedData?.patient_id ?? 0} ssn_number={''}></Dms_casuality_detail_template>
                        </LayoutSet2>
                    )}
                </Grid>
                {/* {selectedData?.reference_source === "Requisition" && (
                    <Grid sm={12} xs={12}>
                        <Dms_pathology_sample_collection_requisition_details_popup_seg
                            columns={columns}
                            requisitionDetails={selectedData}></Dms_pathology_sample_collection_requisition_details_popup_seg>
                    </Grid>
                )}
                {selectedData?.reference_source === "BILLING" && (
                    <Grid sm={12} xs={12}>
                        <Dms_pathology_sample_collection_bill_details_sgm
                            requisitionType={selectedData}
                            columns={tab_requisition_bill}
                        ></Dms_pathology_sample_collection_bill_details_sgm>
                    </Grid>
                )} */}

                <Grid sm={12} xs={12}>
                    <Dms_pathology_sample_collection_item_details_popup_segmnet
                        requisition_header_id={selectedData?.requisition_header_id}
                        billing_header_id={selectedData?.billing_header_id}
                        columns={tab_popup?.columns}
                        selectedData={selectedData}
                        handleOnSearch={handleOnSearch}
                        countOfItems={countOfItems}
                        ref={collectionitemData}
                        tabitemAddAllow={tabitemAddAllow}
                        setSelectedData={setSelectedData}
                        setSelectedIndex={setSelectedIndex}
                    >
                    </Dms_pathology_sample_collection_item_details_popup_segmnet>
                </Grid>

            </Grid>




        </FormProvider >
    )
}
export default React.memo(Dms_patient_sample_collection_item_details_sgm);

Dms_patient_sample_collection_item_details_sgm.displayName = 'Dms_patient_sample_collection_item_details_sgm';