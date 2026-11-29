//@ts-nocheck
//@ts-ignore
"use client";
import PickerWithJoyField from "@acutech_lib/PickerWithJoyField";
import InputRF from "@acutech_lib/InputRF";
import {
  AutocompleteOption,
  Box,
  Button,
  Checkbox,
  FormLabel,
  Grid,
  Input,
  Option,
  Stack,
  Switch,
  Typography,
  useColorScheme,
} from "@mui/joy";
import * as React from "react";
import { FormProvider, useForm } from "react-hook-form";
import SelectRF from "@acutech_lib/SelectRF";
import SwitchRF from "@acutech_lib/SwitchRF";
import DOBDatePickerRF from "@acutech_lib/DOBDatePickerRF";
import LayoutSet1 from "../../_components/_Layouts/LayoutSet1";
import {
  checkAutocompleteRequired,
  vsCheckAutoComplete,
  vsCheckFirstName,
  vsCheckSelect,
} from "@acutech_utils/validationSchema";
import { useColorScheme as useMaterialColorScheme } from "@mui/material/styles";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import TimePickerRF from "@acutech_lib/TimePickerRF";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import AutoCompleteRF from "@acutech_lib/AutoCompleteRF";

import { useRouter } from "next/navigation";

import FDS_patient_details_segment from "@acutech_modules/HCS/hcs_patient_edischarge_summary/fds_patient_details_segment";

import ActionButtonWrapper1 from "../../_components/_Layouts/ActionButtonWrapper1";
import CommonSubheaderButton1 from "../../_components/_Layouts/CommonSubheaderButton1";
import FileUploader from "@acutech_lib/FileUploader";
import PhoneInputRF from "@acutech_lib/PhoneInputRF";
import LayoutSet2 from "../../_components/_Layouts/LayoutSet2";
import HeaderContainer from "../../_components/_Area/_Containers/HeaderContainer";
import CityAutoCompleteRF from "@acutech_lib/CityAutoCompleteRF";
import { AxiosCore } from "@acutech_WEP/Base/baseEndPoints";
import { toast } from "react-toastify";
import Fds_patient_registration_details_segment1 from "@acutech_modules/FDS/fds_templates/fds_patient_registration_details_segment1";
import Fds_patient_registration_details_segment2 from "@acutech_modules/FDS/fds_templates/fds_patient_registration_details_segment2";
import ImageViewerAT from "@acutech_lib/ImageViewerAT";

// ...

const Page = () => {
  const router = useRouter();

  const { mode, setMode } = useColorScheme();
  const { setMode: setMaterialMode } = useMaterialColorScheme();
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => {
    toast["info" as "success"]("ww");
    setMounted(true);
  }, []);
  const formMethods = useForm({
    defaultValues: {
      firstname: "",
      gender: "cat",
      billType: true,
      date_of_birth: null,
      time_of_reg: null,
      date_of_reg: null,
      resident_doc: [],
      phontTxt: { type: "PHONE", dialingCode: 0, value: "" },
      atc_city_1: { city_name: "abcd", city_id: 0 },
      atc_city_2: { city_name: "Dhemaji", city_id: 1290 },
    },
  });
  const {
    getValues,
    reset,
    handleSubmit,
    watch,
    setValue,
    control,
    setFocus,
    formState: { isValid: fromIsValid },
  } = formMethods;
  console.log("control1", control);
  // if (!mounted) {
  //   // to avoid layout shift, render a placeholder button
  //   return <Button variant="outlined" color="neutral" sx={{ width: 121 }} />;
  // }
  const validateInfo = async (showToast: boolean = true) => {
    // setFocus("gender");
    // return;

    await handleSubmit(
      () => {},
      (param) => {
        toast.error(param[Object.keys(param)[0]].message);
        console.log("param", param);
      },
    )();
    return fromIsValid;
  };
  type Itop100Films = {
    title: string;
    year: number;
  };
  const top100Films: Itop100Films[] = [
    { title: "The Shawshank Redemption", year: 1994 },
    { title: "The Godfather", year: 1972 },
    { title: "The Godfather: Part II", year: 1974 },
  ];

  React.useEffect(() => {
    AxiosCore.get("/auth/api/v1/SYM/sym_login/Force502")
      .then((res) => console.log(res.data))
      .catch((err) => console.log("Final:", err.response?.status));
  }, []);

  return (
    // Test comment by pradum

    <Stack>
      <Stack direction={"row"} spacing={1} flexWrap={"wrap"}>
        {["success", "error", "info", "warning", "loading"].map((type) => (
          <Button
            key={type}
            size="sm"
            variant="outlined"
            onClick={() => {
              switch (type) {
                case "success":
                  toast.success("Success Toast");
                  break;

                case "error":
                  toast.error("Error Toast");
                  break;

                case "info":
                  toast.info("Info Toast");
                  break;

                case "warning":
                  toast.warning("Warning Toast");
                  break;

                case "loading":
                  toast.loading("Loading Toast");
                  break;

                default:
                  break;
              }
            }}
          >
            {type}
          </Button>
        ))}
      </Stack>

      <LayoutSet1 title={"Segment2"}>
        <Fds_patient_registration_details_segment2
          patient_id={51}
          isSpouseSectionVisible={true}
        />
      </LayoutSet1>

      <LayoutSet1 title={"Segment1"}>
        <Fds_patient_registration_details_segment1
          patient_id={51}
          ssn_number={""}
          isSpouseSectionVisible
        ></Fds_patient_registration_details_segment1>
      </LayoutSet1>

      <LayoutSet2
        title={"Layout SET 2"}
        toolbar={
          <React.Fragment>
            <Button
              onClick={() => {
                toast.success("Click");
              }}
            >
              Click Me
            </Button>

            <Switch></Switch>
            <Checkbox></Checkbox>
          </React.Fragment>
        }
      ></LayoutSet2>

      <LayoutSet1
        title="Request Form"
        subtitle="OT Request Form"
        toolbar={
          <Stack direction={"row"}>
            <Button onClick={() => validateInfo()}>Test It</Button>
            {/* 
                        <Button size='sm' onClick={() => {

                            window.open('/AppointmentList', '_blank');

                        }}
                            color="primary">New</Button> */}
          </Stack>
        }
      >
        {/* <Emr_patient_vitals_segment></Emr_patient_vitals_segment> */}

        <Button
          variant="outlined"
          color="neutral"
          onClick={() => {
            setMode(mode === "dark" ? "light" : "dark");
            setMaterialMode(mode === "dark" ? "light" : "dark");
            console.log("ppppp" + formMethods.getValues());
          }}
        >
          {mode === "dark" ? "Turn light" : "Turn dark"}
        </Button>

        <FormLabelAT>Date</FormLabelAT>
        <PickerWithJoyField></PickerWithJoyField>

        <FormProvider {...formMethods}>
          <Grid container rowSpacing={1}>
            <Grid xs={1}>
              <PhoneInputRF
                label={"Phone #"}
                sx={{ paddingLeft: 0, paddingRight: 0 }}
                name="phontTxt"
              ></PhoneInputRF>
            </Grid>

            <Grid sm={12}>
              <InputRF
                label="First name"
                rules={{ ...vsCheckFirstName("First Name") }}
                name="firstname"
              ></InputRF>
            </Grid>
            <Grid sm={12}>
              <SelectRF
                rules={{ ...vsCheckSelect("Gender") }}
                label="Gender"
                name="gender"
                placeholder="Select a Gender"
              >
                <Option value="male">Male</Option>
                <Option value="female">Female</Option>
              </SelectRF>
            </Grid>
            <Grid sm={12}>
              <SwitchRF
                name="billType"
                startDecorator="IPD"
                endDecorator="OPD"
              ></SwitchRF>
            </Grid>
            <Grid sm={12} justifyContent={"flex-start"}>
              <DOBDatePickerRF
                name="date_of_birth"
                rules={{
                  required: "DOB is required",
                  // validate: {
                  //     checkAge: (value) => CheckGetAge(value, 18, true),
                  // },
                }}
              ></DOBDatePickerRF>
            </Grid>
            <Grid sm={12}>
              <TimePickerRF
                name="time_of_reg"
                label="Registration Time"
              ></TimePickerRF>
            </Grid>

            <Grid sm={12}>
              <DatePickerRF
                name="date_of_reg"
                label="Registration Date"
              ></DatePickerRF>
            </Grid>
            <Grid sm={12}>
              <AutoCompleteRF<Itop100Films>
                name="resident_doc"
                isRequired={true}
                label="Autocomplete RF"
                rules={{ ...vsCheckAutoComplete("Doctor", true) }}
                optionList={top100Films}
                multiple
                getOptionLabel={(option: Itop100Films) => `${option.title}`}
                isOptionEqualToValue={(
                  option: Itop100Films,
                  value: Itop100Films,
                ) => option.title === value.title}
                renderOption={(propss, option) => (
                  <AutocompleteOption {...propss} key={option.title}>
                    {option.title}
                  </AutocompleteOption>
                )}
                defaultValue={null}
              ></AutoCompleteRF>
            </Grid>
            <Grid xs={6}>
              <CityAutoCompleteRF
                name={"atc_city_1"}
                label={"City"}
                state_id={0}
                district_id={0}
              ></CityAutoCompleteRF>
            </Grid>
            <Grid xs={6}>
              <CityAutoCompleteRF
                name={"atc_city_2"}
                label={"City"}
                state_id={11}
                district_id={80}
              ></CityAutoCompleteRF>
            </Grid>
          </Grid>

          <span>LINE</span>
          {/* <AutoCompleteInputBox label="lable"
                        isEditableLabel={false}></AutoCompleteInputBox> */}
        </FormProvider>
        {/* <PatientAdmissionSearchBox handleOnSelect={function (data: JSON, flag: boolean): void {
                    console.log("🚀 ~ file: page.tsx:173 ~ Page ~ JSON:", data);

                }}></PatientAdmissionSearchBox> */}

        <span> Patient Details </span>
        <Grid xs={12}>
          <ImageViewerAT
            imageSx={{
              width: "150px",
              height: "150px",
              borderRadius: "10%",
            }}
          />
        </Grid>
        {/* 
                <AutoCompleteInputBox label="lable"
                    isDateListVisible={true}
                    isEditableLabel={false}></AutoCompleteInputBox> */}

        {/* <ActionButtonWrapper1 ></ActionButtonWrapper1> */}
      </LayoutSet1>
    </Stack>
  );
};
export default Page;
