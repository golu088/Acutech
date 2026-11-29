"use client";

import { Box, Stack, useMediaQuery } from "@mui/material";
import React from "react";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { Button, Grid, IconButton, Tooltip, Typography } from "@mui/joy";
import { iconSize_15px } from "@acutech_appearance/iconSize";
import SaveIcon from '@mui/icons-material/Save';

import { useSearchParams } from "next/navigation";

import { GetPatientNurseProgressSheetDetailsEP, InsertUpdatePatientNurseProgressSheetEP } from "@acutech_WEP_FORMS/EMR/emr_patient_nurse_progress_sheet_formWEB/emr_patient_nurse_progress_sheet_formWEB";
import { useQuery } from "@tanstack/react-query";
import InputRF from "@acutech_lib/InputRF";
import SearchIcon from '@mui/icons-material/Search';
import { FormProvider, useForm } from "react-hook-form";
import Emr_patient_nurse_progress_sheet_form_progress_details from "./emr_patient_nurse_progress_sheet_form_progress_details_segment";
import Emr_patient_nurse_progress_sheet_form_progress_details_segment from "./emr_patient_nurse_progress_sheet_form_progress_details_segment";
import { toast } from "react-toastify";
import { error } from "console";
import Fds_patient_admitted_details_segment1, { IPatientTemplateRes1 } from "@acutech_modules/FDS/fds_templates/fds_patient_admitted_details_segment1";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import { SVG_Female_Icon, SVG_Male_Icon } from "../../../_Svgs/CustomSvg";
import Image from "next/image";
import { containerSpacing1CSS } from "@acutech_appearance/customStyle";

interface Ifun {
  patient_encounter_id: number;
}
type IProgressRef = {
  bindData(data: JSON): boolean;
  getData(): JSON;
  crearAll(): boolean;
};
type IPatientRef = {
  bindData(data: JSON): boolean;
  getData(): JSON;
  crearAll(): boolean;
};


const Emr_patient_nurse_progress_sheet_form_section = (props: any) => {
  const ProgressRef = React.useRef<IProgressRef>(null);
  const patientRef = React.useRef<IPatientRef>(null);




  const searchParams = useSearchParams();

  //const patientEncounterId = searchParams.get('patient_encounter_id');
  const [segmentProperties, setSegmentProperty] = React.useState({
    patient_encounter_id: 0,
    patient_id: 0,
    admin_number: "",
    isloading: false,
    isvisible: false,
  });






  const doctorId = searchParams.get('doctor_id');
  const patient_encounter_id = Number("");



  const formMethods = useForm({
    defaultValues: {

      registration_number: ""

    }
  });
  const {
    getValues,
    reset,
    handleSubmit,
    watch,
    setValue,
    control,
    formState: { isValid: fromIsValid },
  } = formMethods;

  const {
    isLoading: isProgressSheetLoading,
    error: ProgressSheetError,
    data: ProgressSheetList,
    isFetching: isProgressSheetFetching,
    refetch: Progresssheetre,
    isError: isProgressSheetError,
  } = useQuery({
    queryKey: ["ProgressSheetDetails", segmentProperties?.patient_encounter_id],

    queryFn: async () => {

      return await GetPatientNurseProgressSheetDetailsEP(segmentProperties?.patient_encounter_id);
    },
  });
  const handleonSearch = () => {
    const admission_number = getValues("registration_number");
    setSegmentProperty((prev) => ({ ...prev, admin_number: admission_number, patient_encounter_id: 0 }));



  };



  const progressInfo = async () => {

    if (segmentProperties.patient_encounter_id != undefined) {
      var ProgressDetails = await ProgressRef.current?.getData();

      var patientDetails = await patientRef.current?.getData();
      if (ProgressDetails === null) {
        // setSegmentProperty((prev) => ({ ...prev, isloading: false }))

        return;
      }

      console.log("ProgressDetails",ProgressDetails)



      //onst ProgressDetails=ProgressDetail?.progressList
      const json_patient_nurse_progress_sheet: any = [{
        ...ProgressDetails,
        patient_encounter_id: segmentProperties.patient_encounter_id,
        patient_id: segmentProperties.patient_id,
        patient_room_id: 4

      }];

      console.log("json_patient_nurse_progress_sheet", json_patient_nurse_progress_sheet);

      const requesty = {
        json_patient_nurse_progress_sheet: JSON.stringify(json_patient_nurse_progress_sheet),


        status: true,
        "user_id": 1,
        "session_id": "1",
        "language_id": 0,
        "location_id": 0,
        "installation_id": 0,
        "org_id": 0

      };



      try {
        setSegmentProperty((prev) => ({ ...prev, isloading: true }));


        await InsertUpdatePatientNurseProgressSheetEP(requesty).then(async (res) => {
          if (res.action == "success") {
            let action = res.action;

            Progresssheetre();
            setSegmentProperty((prev) => ({ ...prev, isvisible: true }));
            toast[action as "success"](res?.title);
          } else {
            toast.error(
              //"Somethig went wrong. Please try Again.111",
              res.data.message
            );
          }


          //setSegmentProperty({ ...segmentProperties, isSaving: false });
        });
      } catch (error) {
        setSegmentProperty((prev) => ({ ...prev, isloading: false }));
        /// setSegmentProperty({ ...segmentProperties, isSaving: false });
        toast.error("Somethig went wrong. Please try Again");
      }
    }
    else {

      toast.warning("Admission number can not be blank");

    }
    setSegmentProperty((prev) => ({ ...prev, isloading: false }));

  };

  const [patientDetail, setPatientsDetail] = React.useState<IPatientTemplateRes1>();
  const handleGetpatientDetail = React.useCallback(async (vPatientData: any) => {
    setPatientsDetail(vPatientData);
    setSegmentProperty((prev) => ({ ...prev, patient_encounter_id: vPatientData.patient_encounter_id, patient_id: vPatientData.patient_id }));


  }, []);

  const isXs = useMediaQuery("(max-width:575.98px)");
  const isSm = useMediaQuery("(min-width:576px) and (max-width:767.98px)");
  const isMd = useMediaQuery("(min-width:768px) and (max-width:1024.98px)");
  const isLg = useMediaQuery("(min-width:1025px) and (max-width:1199.98px)");
  const isXl = useMediaQuery("(min-width:1200px)");

  const width = isXs ? "98%" : isSm ? "100%" : isMd ? "90%" : isLg || isXl ? "75%" : "auto";
  var marginRight = "auto";
  if (width == "90%") {
    marginRight = "10px";

  }
  //setSegmentProperty((prev) => ({ ...prev, isloading: false }))

return (
   <React.Fragment>
  <FormProvider {...formMethods}>
    <Grid container sx={containerSpacing1CSS}>
    {/* <LayoutSet1
      title="Nurse Progress Sheet " */}
        <Grid xs={12}>
    <LayoutSet2 sx={{ height: "unset", margin: "unset" }}
      title={Number(patientDetail?.patient_id) > 0 ? patientDetail?.patient_name : "Patients Detail"}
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
      toolbar={<Stack direction={"row"}>
        <Stack direction={"row"}>
          <InputRF
            size="sm"
            placeholder=""
            name="registration_number"

            sx={{
              //  fontSize: "12px",
              //  marginLeft: "10px",
              //  minHeight: "3vh",
              //  maxHeight: "25px",
              width: { md: "150px", xs: "100px" }
            }}
          // color="primary"
          /// endDecorator={<IconButton  onClick={handleonSearch} >{<SearchIcon sx={{ ...iconSize_15px }} />}</IconButton>}
          >


          </InputRF>
          {/* <Button
                size="sm"
                sx={{
                  fontSize: "5px",
                  marginLeft: "10px",
                  minHeight: "1vh",
                  maxHeight: "25px",
                }}


                endDecorator={<IconButton color="primary" onClick={handleonSearch} size="sm"
                  sx={{
                    minHeight: "1vh",
                    //backgroundColor: "primary",
                    

                  }}


                >{<SearchIcon sx={{ ...iconSize_15px }} />}</IconButton>}
              >

              </Button> */}

          <IconButton color="primary" onClick={handleonSearch} size="sm"
            sx={{
              minHeight: "1vh",
              backgroundColor: "primary.main",
              // color: "white",
              "&:hover": {
                backgroundColor: "primary.dark",
              },
            }}


          >{<SearchIcon sx={{ ...iconSize_15px }} />}</IconButton>




        </Stack>

        {/* <InputRF sx={{ width: '100%', height: '20px' }}
                                   // disabled={segmentProperties.isDisable} 
                                    label="Name"
                                    name="registration_ssn_number" ></InputRF> */}


      </Stack>}      >
      <Fds_patient_admitted_details_segment1
        patient_id={0}
        //patient_encounter_id={segmentProperties.patient_encounter_id ? Number(segmentProperties.patient_encounter_id) : 0}

        patient_encounter_id={0}
        doctor_id={doctorId ? Number(doctorId) : 0}
        admission_number={segmentProperties.admin_number}

        handleGetpatientDetail={handleGetpatientDetail}
        ref={patientRef}
      ></Fds_patient_admitted_details_segment1>
    </LayoutSet2>
    </Grid>
     <Grid xs={12}>
    <LayoutSet1
      // sx={{
      //   justifyItems: 'center',
      //   paddingTop: '2px', paddingBottom: '0px',
      //   paddingLeft: { xs: '2px', sm: '10px' },
      //   paddingRight: { xs: '2px', sm: '10px' }
      // }}
      title="Progress Details"
     toolbar={

        <Button

          loadingPosition="start"

          loading={segmentProperties.isloading}

          size="sm"
          sx={{
            fontSize: "12px",
            marginLeft: "8px",
            minHeight: "3vh",
            maxHeight: "25px",
          }}
          color="primary"
          startDecorator={<SaveIcon sx={{ ...iconSize_15px }} />}
          onClick={() => progressInfo()}
        >
          Save

        </Button>}>
      <Grid xs={12} sm={12} md={12}>


        <Emr_patient_nurse_progress_sheet_form_progress_details_segment
          ref={ProgressRef}
          ProgressSheetList={ProgressSheetList?.data ?? []}
          isvisible={segmentProperties.isvisible}
        ></Emr_patient_nurse_progress_sheet_form_progress_details_segment>
      </Grid>
    </LayoutSet1>
    </Grid>
    </Grid>

  </FormProvider>
  </React.Fragment>
  );
};
export default React.memo(Emr_patient_nurse_progress_sheet_form_section);