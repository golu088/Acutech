'use client'
import * as React from 'react';
import { containerSpacing1CSS, containerSpacing2CSS, headerStackFluid1CSS } from '@acutech_appearance/customStyle';
import { Box, Button, Grid, Stack, Typography } from '@mui/joy';
import ActionContainer from '@acutech_CONTAINTER/ActionContainer';
import ButtonContainer, { buttonCodes } from '@acutech_CONTAINTER/ButtonContainer';
import { v4 as uuidv4 } from "uuid";
import { FormProvider, useForm } from 'react-hook-form';
import ToggleButtonGroupRF from '@acutech_lib/ToggleButtonGroupRF';
import InputRF from '@acutech_lib/InputRF';
import { toast } from 'react-toastify';
import LayoutSet1 from '../../../../_Layouts/LayoutSet1';
import { GetPatientHealthDocumentPrintEP } from '@acutech_WEP/Report/EMR/emr_eprescription_printWEB/emr_eprescription_printWEB';
import Loader2 from '../../../../_Layouts/Loader2';
import InfoIcon from "@mui/icons-material/Info";
import { useQuery } from '@tanstack/react-query';
import { GetUserPermissionEP } from '@acutech_WEP_GLOBAL/SYM/sym_user_permissionsWEB/sym_user_permissionsWEB';
interface IProps {

}
interface IDefault {
    tgl_btn_bill_type: string;
    txt_admission_number: string;
    txt_booking_number: string;
}
const defaultValue: IDefault = {
    tgl_btn_bill_type: "ADMISSION",
    txt_admission_number: "",
    txt_booking_number: "",
};
// const buttonSx: SxProps = {
//     minHeight: "24.8px",
//     height: "24.8px",
// };
export type IData = {
    isValidated?: boolean;
    param?: JSON;
}
export type IALLRef = {
    getData(): IData;
    clearAll(): boolean;
}
const type = [{ "value": "BOOKING", "label": "Booking Number" }, { "value": "ADMISSION", "label": "Admission Number" }]
const Emr_patient_health_record_document_sec = () => {

    const [pdfUrl, setPdfUrl] = React.useState<string | null>(null);
    const [segmentProperties, setSegmentProperties] = React.useState({
        isFilterButtonLoading: false,
        refresToken: '',
        isSavingLoading: false,
        isNewLoading: false,
        isprintLoading: false
    })
    const [searchParams, setSearchParams] = React.useState<{
        billType: string;
        admissionNo: string;
        bookingNo: string;
    }>({
        billType: '',
        admissionNo: '',
        bookingNo: '',
    });




    const formMethods = useForm<IDefault>({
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
        formState: { isValid: fromIsValid },
    } = formMethods;
    const billTypeWatch = watch("tgl_btn_bill_type")
    const AdmissionWatch = watch("txt_admission_number");
    const bookingnowatch = watch("txt_booking_number");
    // console.log("WatchAdmi", bookingnowatch, admission_number)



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
                "EMR/emr_patient_health_document",
                true,
                5,
                1,
                ""
            );
        },
    });



    const handleOnSubheaderButtonClick = React.useCallback(
        async (flag: buttonCodes, value: string, anchor?: HTMLElement | null, isEditable?: boolean) => {

            if (flag === "NEW") {

                await OnHandleNew();
            }

        }, [
    ]);
    const OnHandleNew = (async () => {
        reset({ ...defaultValue });

        setSegmentProperties((prevState) => ({
            ...prevState,
            isNewLoading: true,
        }));
        setPdfUrl(null);

        // await refetchPhysical;
        // onHandleFilterBn();
        setSearchParams({
            billType: '',
            admissionNo: '',
            bookingNo: '',
        });

        setSegmentProperties((prevState) => ({
            ...prevState,
            sectionKey: uuidv4(),
            isNewLoading: false,
            isFilterButtonLoading: false,
        }));

    })

    const getUrl = async () => {
        const vValue = getValues();
        const booking_number = vValue?.txt_booking_number || bookingnowatch
        const admission_number = vValue?.txt_admission_number || AdmissionWatch
        // "000001/1"
        const json_filter = { "Booking_number": booking_number ?? null, "Admission_number": admission_number ?? null }
        let Pdfdata = await GetPatientHealthDocumentPrintEP({
            patient_id: 0,
            patient_encounter_id: 0,
            argument_one: "",
            web_page_url: "EMR/emr_patient_health_document",
            report_code: "PATIENT_HEALTH_PRINT",
            flag: "",
            user_id: 0,
            status: true,
            org_id: 5,
            installation_id: 1,
            json_filter: JSON.stringify(json_filter),

            location_id: 0,
        });

        return URL.createObjectURL(Pdfdata.body as Blob);
    };

    const onHandleFilterBn = async () => {
        const {
            tgl_btn_bill_type,
            txt_admission_number,
            txt_booking_number,
        } = getValues();
        const admissionNo = txt_admission_number?.trim();
        const bookingNo = txt_booking_number?.trim();
        if (!admissionNo && billTypeWatch === "ADMISSION") {
            toast.error('Admission No cannot be blank');
            return;
        }
        if (!bookingNo && billTypeWatch === "BOOKING") {
            toast.error('Booking No cannot be blank');
            return;
        }

        setSearchParams({
            billType: tgl_btn_bill_type ?? '',
            admissionNo: txt_admission_number ?? '',
            bookingNo: txt_booking_number ?? '',
        });
        // setIsEditable(false);
        setSegmentProperties(prev => ({
            ...prev,
            isFilterButtonLoading: true,
            isprintLoading: true
        }));
        try {
            const url = await getUrl();
            setPdfUrl(url);
        } catch (err) {
            toast.error("Failed to load PDF");
        } finally {
            setSegmentProperties(prev => ({
                ...prev,
                isFilterButtonLoading: false,
                isprintLoading: false
            }));
        }
    };
    return (
        <FormProvider {...formMethods}>
            <React.Fragment>
                <Stack sx={{ flexDirection: "column", gap: '12px' }}>

                    <ActionContainer
                        renderFilters={undefined}
                        renderMain={
                            undefined
                        }>
                        <Stack about="actionstack" sx={headerStackFluid1CSS}>

                            <Grid container sx={containerSpacing2CSS} xs={12}>
                                <Grid xs={12} sm={4} md={3} lg={3} sx={{ marginTop: -0.5 }}>
                                    <ToggleButtonGroupRF
                                        name="tgl_btn_bill_type"
                                        label={""}
                                        isRequired
                                        variant={"soft"}
                                        color="primary"
                                        togglesx={{
                                            display: "flex",
                                            flex: "1 1 auto",
                                            "& .MuiButton-root": {
                                                flexGrow: 1,
                                            },

                                        }}
                                        size="sm"
                                    >
                                        {type?.map((x) => (
                                            <Button key={x.label} value={x.value} size="sm">
                                                {x.label}
                                            </Button>
                                        ))}



                                    </ToggleButtonGroupRF>
                                </Grid>


                                {billTypeWatch === "ADMISSION" && (
                                    <Grid xs={12} sm={6} md={3} lg={2}>
                                        <InputRF
                                            name="txt_admission_number"
                                            label={"Admission No."}
                                        ></InputRF>
                                    </Grid>
                                )}
                                {billTypeWatch === "BOOKING" && (
                                    <Grid xs={12} sm={6} md={3} lg={2}>
                                        <InputRF
                                            name="txt_booking_number"
                                            label={"Booking No."}
                                        ></InputRF>
                                    </Grid>
                                )}
                                <Grid
                                    xs={12}
                                    sm={1}
                                    md={1}
                                    lg={1}
                                    sx={{
                                        display: "flex",
                                        justifyContent: { xs: "center" },
                                        alignItems: 'flex-end'
                                    }}
                                >
                                    {UserPremissionDetails?.data?.view_allowed && (
                                        <Button
                                            title="Search"
                                            size="sm"
                                            color="primary"
                                            // startDecorator={<SearchIcon></SearchIcon>}
                                            // sx={buttonSx}
                                            loading={segmentProperties?.isFilterButtonLoading ?? false}
                                            onClick={onHandleFilterBn}
                                        >
                                            View
                                        </Button>
                                    )}



                                </Grid>
                            </Grid>
                            <ButtonContainer
                                P_ButtonSet={{
                                    isNewVisible: true,
                                    isNewLoading: segmentProperties?.isNewLoading,

                                }}
                                handleOnSubheaderButtonClick={handleOnSubheaderButtonClick}>

                            </ButtonContainer>



                        </Stack>


                    </ActionContainer>

                    <Grid container sx={containerSpacing1CSS}>

                        <Grid xs={12}>
                            <LayoutSet1 title={"View Health Record"} isEmpty={!(pdfUrl || segmentProperties?.isprintLoading)}

                                emptyMessage={
                                    <Stack>
                                        <Typography
                                            startDecorator={<InfoIcon fontSize="small"></InfoIcon>}
                                            color="primary"
                                        >
                                            {" "}
                                            --Please Select --
                                        </Typography>
                                    </Stack>
                                } >
                                <Box>
                                    <Loader2
                                        sx={{ display: Boolean(segmentProperties?.isprintLoading) ? "flex" : "none" }}
                                        msg={`Loading  Details ..`}
                                    ></Loader2>
                                    {pdfUrl && (
                                        <iframe
                                            src={pdfUrl}
                                            width="100%"
                                            height="600px"
                                            style={{ border: "none" }}
                                        />
                                    )
                                    }
                                </Box>
                            </LayoutSet1>
                        </Grid>




                    </Grid>


                </Stack>
            </React.Fragment >
        </FormProvider >
    )
}
export default React.memo(Emr_patient_health_record_document_sec);
Emr_patient_health_record_document_sec.displayName = "Emr_patient_health_record_document_sec";
