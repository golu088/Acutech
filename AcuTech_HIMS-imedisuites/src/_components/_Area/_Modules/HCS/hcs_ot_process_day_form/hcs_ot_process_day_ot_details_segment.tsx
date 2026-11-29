'use client'
import { Divider, FormLabel, Grid, IconButton, Stack, Typography } from "@mui/joy";
import React from "react";
import Tooltip from '@mui/joy/Tooltip';
import 'react-calendar-timeline/lib/Timeline.css'
import DatePickerRF from "@acutech_lib/DatePickerRF";
import TimePickerRF from "@acutech_lib/TimePickerRF";
import { FormProvider, useForm } from "react-hook-form";
import { toast } from "sonner";
import NightShelterOutlinedIcon from '@mui/icons-material/NightShelterOutlined';
import DateRangeOutlinedIcon from '@mui/icons-material/DateRangeOutlined';
import AirlineSeatIndividualSuiteIcon from '@mui/icons-material/AirlineSeatIndividualSuite';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import { iconSize_13px } from "@acutech_appearance/iconSize";

interface Props {
    isScheduleDateVisible: boolean;
    isRequestNumberInputVisible: boolean;
    ot_request_id?: number,
    ot_request_number?: string
}

interface OtRequestInfoType {
    full_name_salutation: string;
    ot_request_id: number;
    request_number: string;
    bill_category_code: string;
    abha_number: string;
    ssn_number: string;
    admission_number: string;
    salutation_id: number;
    first_name: string;
    middle_name: string;
    last_name: string;
    full_name: string;
    date_of_birth: string;
    gender_code: string;
    cell_number: string;
    email_id: string;
    address1: string;
    address2: string;
    city: string;
    country_id: number;
    state_id: number;
    pin_code: string;
    refer_by_type: string;
    refer_department_id: number;
    refer_doctor_id: number;
    refer_type_code: string;
    refer_name: string;
    refer_location: string;
    booking_date: string;
    item_id: number;
    requested_by: string;
    requested_relation: string;
    requested_contact_number: string;
    requested_email_id: string;
    past_surgery_description: string;
    allergy_description: string;
    diabetes_description: string;
    covid_description: string;
    notes: string;
    requested_date: string;
    created_by: number;
    creation_date: string;
    last_updation_date: string;
    last_updated_by: string;
    inactive_date: string;
    inactive_by: string;
    status: boolean;
    approved_by: string;
    approved_date: string;
    approval_flag: string;
    session_id: string;
    installation_id: number;
    org_id: number;
    location_id: string;
    other_refer_deatils: string;
    booking_time: string;
    doctor: string;
    procedure_name: string;
    avtar: string,
    tentative_hours: number,
    department_name: string,
    doctor_name: string,
}

type scheduleOtDeatilsType = {
    dt_schedule_start_date: Date | null,
    dt_schedule_end_date: Date | null,
    dt_schedule_time: Date | null,
    txt_request_number: string
}

const Hcs_ot_process_day_ot_details_segment =
    React.forwardRef((props: any, ref) => {

        const [otRequestInfo, setOtRequestInfo] = React.useState<OtRequestInfoType>();

        const initValues: scheduleOtDeatilsType = {
            dt_schedule_start_date: null,
            dt_schedule_end_date: null,
            dt_schedule_time: null,
            txt_request_number: ''
        }

        const formMethods = useForm({
            defaultValues: initValues,
        });

        const {
            getValues,
            reset,
            handleSubmit,
            getFieldState,
            watch,
            register,
            setValue,
            formState: { isValid: fromIsValid },
        } = formMethods;

        React.useImperativeHandle(ref, () => {

            bindData: async () => {

            }

            getData: async () => {

            }

            crearAll: async () => {

            }

        })

        React.useEffect(() => {

            // if (!props.isRequestNumberInputVisible) {
            //     getOtDetails();
            // }

        }, []);

        // const getOtDetails = async () => {
        //     let response = await AxiosCore.get(GET_OT_DETAILS_URL, {
        //         params: {
        //             "ot_request_number": props.isRequestNumberInputVisible ?
        //                 getValues().txt_request_number : props.ot_request_number,
        //         }, headers: {
        //             'Content-Type': 'application/json; charset=utf-8'
        //         }
        //     });

        //     if (response.status == 200) {
        //         if (response.data.action == "success") {

        //             if (response.data.data != undefined ||
        //                 response.data.data != null) {
        //                 let json: OtRequestInfoType = JSON.parse(response.data.data);
        //                 setOtRequestInfo(json);

        //             }
        //         } else {
        //             toast[response.data.action as 'success'](response.data.message);
        //         }

        //     }
        // }
        const bookingDateIconLabelStyle = {
            alignItems: 'center',
            direction: 'row',
            width: "25px",
            spacing: 0.5
        };

        const valueFontSize = '12px';
        const colunFontSize = '12px';


        return (

            <React.Fragment>
                <FormProvider {...formMethods}>

                    <Grid container rowGap={0.5}>

                        <Grid xs={12}>
                            <Stack direction={'row'}>
                                <FormLabel>Booking Details</FormLabel>
                            </Stack>
                            <Divider></Divider>
                        </Grid>


                        <Grid xs={12} md={6} display={'flex'}>
                            < Stack direction={'row'} >

                                <Tooltip title='OT Name' placement="top-start" >
                                    <Stack direction={'row'} alignItems={'center'} spacing={0.5}>
                                        <NightShelterOutlinedIcon sx={{ ...iconSize_13px }} />
                                        <Typography fontWeight={'bold'} fontSize={colunFontSize} >:</Typography>
                                        <Typography marginLeft={'3px'} fontSize={valueFontSize}>{props?.otRequestDetails?.data?.ot_name}</Typography>
                                    </Stack>

                                </Tooltip>
                            </Stack>

                        </Grid>

                        {/* <Grid xs={12} md={4} display={'flex'}>
                            < Stack direction={'row'} >

                                <Tooltip title='Requested Date :' placement="top-start" >
                                    <Stack direction={'row'} alignItems={'center'} spacing={0.5}>
                                        <MdEvent size={'13px'} />
                                        <Typography fontWeight={'bold'} fontSize={colunFontSize} >:</Typography>
                                        <Typography marginLeft={'3px'} fontSize={valueFontSize}>{'[Requested Date]'}</Typography>
                                    </Stack>
                                </Tooltip>
                            </Stack>

                        </Grid> */}

                        {/* <Grid sm={12} md={4} spacing={0.5}>
                            <Stack direction={'row'}>

                                <Tooltip title="Refer By / Refer Type" placement="top-start">

                                    <Stack alignItems={'center'} direction={'row'} width={"25px"} spacing={0.5}>

                                        <RiUserSharedFill size={'15px'} />
                                        <Typography fontWeight={'bold'} fontSize={colunFontSize} >:</Typography>
                                    </Stack>
                                </Tooltip>

                                <Typography marginLeft={'3px'} fontSize={13}>{otRequestInfo?.refer_by_type ? otRequestInfo?.refer_by_type.toUpperCase() : ''}{otRequestInfo?.refer_type_code ? '/' + otRequestInfo?.refer_type_code.toUpperCase() : ''}</Typography>
                                <Typography marginLeft={'3px'} fontSize={valueFontSize}>{'Refer By /  Refer Type'}{otRequestInfo?.refer_type_code ? '/' + otRequestInfo?.refer_type_code.toUpperCase() : ''}</Typography>

                            </Stack>
                        </Grid>


                        <Grid sm={12} md={8}>

                            <Stack direction={'row'}>

                                <Tooltip title="Doctor Name / Department" placement="top-start">
                                    <Stack direction={'row'} width={"25px"} spacing={0.5}>
                                        <FaUserDoctor size={'14px'} />
                                        <Typography fontWeight={'bold'} fontSize={colunFontSize} >:</Typography>
                                    </Stack>

                                </Tooltip>

                                <Typography marginLeft={'3px'} fontSize={valueFontSize}>{'Dr. GYANANDRA MOHAPATRA / Cardiologist'}</Typography>

                            </Stack>

                            {
                                otRequestInfo?.refer_by_type == 'inhouse' ?
                                    <Stack direction={'row'}>

                                        <Tooltip title="Doctor Name / Department" placement="top-start">
                                            <Stack direction={'row'} width={"25px"} spacing={0.5}>
                                                <FaUserDoctor size={'14px'} />
                                                <Typography fontWeight={'bold'} fontSize={colunFontSize} >:</Typography>
                                            </Stack>

                                        </Tooltip>

                                        {<Typography marginLeft={'3px'} fontSize={valueFontSize}>{otRequestInfo?.department_name}/{otRequestInfo?.doctor_name}
                                        </Typography>}


                                    </Stack>
                                    : <React.Fragment></React.Fragment>
                            }

                            {
                                otRequestInfo?.refer_by_type == 'outside' && otRequestInfo?.refer_type_code != 'referTypeOthers' ?

                                    <Stack direction={'row'}>
                                        <Tooltip title="Refer Name / Location" placement="top-start">
                                            <Stack direction={'row'} width={"25px"} spacing={0.5}>
                                                <RiUserLocationFill />
                                                <Typography fontWeight={'bold'} fontSize={colunFontSizecolunFontSize} >:</Typography>
                                            </Stack>
                                        </Tooltip>

                                        <Typography marginLeft={'3px'} fontSize={valueFontSize}>{'Refer Name / Location '}</Typography>

                                    </Stack>

                                    : <React.Fragment></React.Fragment>
                            }

                            {
                                otRequestInfo?.refer_by_type == 'outside' &&
                                    otRequestInfo?.refer_type_code == 'referTypeOthers' ?
                                    <Stack direction={'row'}>
                                        <Tooltip title="Refer Details" placement="top-start">
                                            <Stack direction={'row'} width={"25px"} spacing={0.5}>
                                                <RiFileUnknowFill />
                                                <Typography fontWeight={'bold'} fontSize={colunFontSize} >:</Typography>
                                            </Stack>
                                        </Tooltip>

                                        <Typography marginLeft={'3px'} fontSize={valueFontSize}>{'Refer Details......'}</Typography>

                                    </Stack>
                                    : <React.Fragment></React.Fragment>
                            }

                        </Grid>

                        <Grid xs={12} md={8.5} spacing={0.2}>
                            <Stack direction={'row'}>
                                <Tooltip title="Requsted Person Name" placement="top-start">
                                    <Stack alignItems={'center'} direction={'row'} width={"25px"} spacing={0.5}>
                                        <BsFillPeopleFill size={'15px'} />

                                        <Typography fontWeight={'bold'} fontSize={colunFontSize} >:</Typography>
                                    </Stack>
                                </Tooltip>

                                <Typography marginLeft={'3px'} fontSize={valueFontSize}>{'Requsted Person Name'}</Typography>

                            </Stack>
                        </Grid> */}

                        {/* <Grid xs={12} md={3.5} spacing={0.5}>
                            <Stack direction={'row'}>

                                <Tooltip title="Relation With Patient" placement="top-start">
                                    <Stack alignItems={'center'} direction={'row'} width={"25px"} spacing={0.5}>
                                        <GiRelationshipBounds size={'15px'} />

                                        <Typography fontWeight={'bold'} fontSize={colunFontSize} >:</Typography>
                                    </Stack>

                                </Tooltip>

                                <Typography marginLeft={'3px'} fontSize={valueFontSize}>{'Relation Name'}</Typography>

                            </Stack>
                        </Grid>

                        <Grid xs={12} md={4} spacing={0.2}>
                            <Stack direction={'row'}>
                                <Tooltip title="Requsted Cell #" placement="top-start">
                                    <Stack alignItems={'center'} direction={'row'} width={"25px"} spacing={0.5}>
                                        <MdPhone size={'15px'} />
                                        <Typography fontWeight={'bold'} fontSize={colunFontSize} >:</Typography>
                                    </Stack>

                                </Tooltip>

                                <Typography marginLeft={'3px'} fontSize={valueFontSize}>{'+919608461591'}</Typography>

                            </Stack>
                        </Grid>

                        <Grid xs={12} md={8} spacing={0.5}>
                            <Stack direction={'row'}>

                                <Tooltip title="Requsted Email" placement="top-start">
                                    <Stack alignItems={'center'} direction={'row'} width={"25px"} spacing={0.5}>
                                        <MdEmail size={'15px'} />
                                        <Typography fontWeight={'bold'} fontSize={colunFontSize} >:</Typography>
                                    </Stack>
                                </Tooltip>

                                <Typography marginLeft={'3px'} fontSize={valueFontSize}>{'pradumraj98@gmail.com'}</Typography>

                            </Stack>
                        </Grid> */}

                        <Grid xs={12} sm={12} md={6} spacing={0.5}>
                            <Stack direction={'row'}>
                                <Tooltip title="Procedure Department" placement="top-start">
                                    <Stack alignItems={'center'} direction={'row'} width={"25px"} spacing={0.5}>
                                        <AirlineSeatIndividualSuiteIcon sx={{ ...iconSize_13px }} />
                                        <Typography fontWeight={'bold'} fontSize={colunFontSize} >:</Typography>
                                    </Stack>
                                </Tooltip>

                                <Typography marginLeft={'3px'} fontSize={valueFontSize}>{props?.otRequestDetails?.data?.procedure_department_name
}</Typography>

                            </Stack>
                        </Grid>

                        <Grid xs={12} sm={12} md={6} spacing={0.5}>
                            <Stack direction={'row'}>
                                <Tooltip title="Procedure Name" placement="top-start">
                                    <Stack alignItems={'center'} direction={'row'} width={"25px"} spacing={0.5}>
                                        <AirlineSeatIndividualSuiteIcon sx={{ ...iconSize_13px }} />
                                        <Typography fontWeight={'bold'} fontSize={colunFontSize} >:</Typography>
                                    </Stack>
                                </Tooltip>
                                <Typography marginLeft={'3px'} fontSize={valueFontSize}>{props?.otRequestDetails?.data?.procedure_name1}</Typography>

                            </Stack>
                        </Grid>

                        <Grid xs={12} md={6} spacing={0.5}>
                            <Stack direction={'row'}>

                                <Tooltip title="Operation Performing Method" placement="top-start">
                                    <Stack alignItems={'center'} direction={'row'} width={"25px"} spacing={0.5}>
                                        <AcUnitIcon sx={{ ...iconSize_13px }} />
                                        <Typography fontWeight={'bold'} fontSize={colunFontSize} >:</Typography>
                                    </Stack>
                                </Tooltip>

                                <Typography marginLeft={'3px'} fontSize={valueFontSize}>{props?.otRequestDetails?.data?.performing_method
}</Typography>

                            </Stack>
                        </Grid>

                        {
                            props.isScheduleDateVisible ?
                                <Grid xs={12} md={12} spacing={0.5}>
                                    <Stack direction={'row'} spacing={0.2}>
                                        <Tooltip title="Schedule Start/ End Date & Time" placement="top-start">
                                            <Stack alignItems={'center'} direction={'row'} width={"25px"} spacing={0.5}>
                                                <DateRangeOutlinedIcon fontSize="large" />
                                                <Typography fontWeight={'bold'} fontSize={colunFontSize} >:</Typography>
                                            </Stack>
                                        </Tooltip>

                                        <Grid xs={12} md={12} rowGap={0.5}>

                                            <Stack direction={'row'} columnGap={0.5}>
                                                <DatePickerRF formControlSx={{ width: { xs: '100px', sm: '125px' }, }}
                                                    name='dt_schedule_start_date'></DatePickerRF>

                                                <DatePickerRF formControlSx={{ width: { xs: '100px', sm: '125px' }, }}
                                                    name='dt_schedule_end_date'></DatePickerRF>

                                                <TimePickerRF sx={{ width: { xs: '115px', sm: '100%' }, }}
                                                    name='dt_schedule_time'
                                                    label=''></TimePickerRF>

                                            </Stack>


                                        </Grid>
                                    </Stack>
                                </Grid>
                                : <React.Fragment></React.Fragment>
                        }


                    </Grid>


                </FormProvider >


            </React.Fragment >
        );

    })

export default React.memo(Hcs_ot_process_day_ot_details_segment);

Hcs_ot_process_day_ot_details_segment.displayName = 'Hcs_ot_process_day_ot_details_segment';