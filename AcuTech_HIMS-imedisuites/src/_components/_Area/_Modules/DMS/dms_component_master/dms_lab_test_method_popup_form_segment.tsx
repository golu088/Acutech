"use client";
import React from "react";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { Button, Grid, Stack } from "@mui/joy";
import InputRF from "@acutech_lib/InputRF";
import SwitchRF from "@acutech_lib/SwitchRF";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import ReactCardFlip from "react-card-flip";
import Dms_lab_test_method_popup_segment from "./dms_lab_test_method_popup_segment";
import {
  IMethodFormType,
  IPLLoadings,
  ITestMethod,
} from "./Idms_components_master";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import { toast } from "react-toastify";
import SaveIcon from "@mui/icons-material/Save";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
interface IProps {
  methodFormData: IMethodFormType;
  buttonCallback: (back: boolean) => void;
}

const Dms_lab_test_method_popup_form = (
  {
    ref,
    ...props
  }: IProps & {
    ref: React.RefObject<unknown>;
  }
) => {
  const [sectionProperty, setSectionProperties] = React.useState<IPLLoadings>(
    {
      isNewLoading: false,
      isSavingLoading: false,
    }
  );

  const initValues: ITestMethod = {
    txt_method_name: "",
    txt_method_code: "",
    swt_method_status: false,
    txt_serial_no: 0,
  };
  const formMethods = useForm<ITestMethod>({
    defaultValues: initValues,
  });
  const {
    handleSubmit,
    watch,
    setValue,
    clearErrors,
    reset,
    getValues,
    formState: { isValid: fromIsValid },
  } = formMethods;

  const formData = props.methodFormData;

  React.useEffect(() => {
    if (formData) {
      setValue("txt_method_name", formData.methodName);
      setValue("txt_method_code", formData.methodCode);
      setValue("swt_method_status", formData.methodStatus);

      clearErrors();
    }
  }, [formData]);

  const handleOnSave = async () => {
    let isValidated = true;
    let param = null;
    await handleSubmit(
      (param1: ITestMethod) => {
        param = {
          txt_method_name: param1.txt_method_name,
          txt_method_code: param1.txt_method_code,
          swt_method_status: param1.swt_method_status,
        };
      },
      (param2: FieldErrors<ITestMethod>) => {
        isValidated = false;
        param = param2;
        const fieldError = (Object.keys(param2)[0] as unknown) as ITestMethod;
        const eProperty = (fieldError as unknown) as keyof FieldErrors<
          ITestMethod
        >;
        toast.error(param2[eProperty]?.message);
      }
    )();
    return { isValidated, param };
  };

  const handleOnClick = async () => {
    setSectionProperties((prev) => ({
      ...prev,
      isSavingLoading: true,
    }));

    const formData = await handleOnSave();

    if (formData === undefined || formData === null) {
      setSectionProperties((prev) => ({
        ...prev,
        isSavingLoading: false,
      }));
      return;
    }
    const request = {
      json_test_method_popup: JSON.stringify([formData.param]),
      location_id: 0,
      session_id: "string",
      installation_id: 1,
      org_id: 5,
      json_filter: "string",
      user_id: 0,
    };

    try {
      console.log("wwww", request);
    } finally {
      setSectionProperties((prev) => ({
        ...prev,
        isSavingLoading: false,
      }));
    }
  };

  const [back, setBack] = React.useState(false);

  React.useEffect(() => {
    props.buttonCallback(back);
  }, [back]);

  const handleClick = (back: boolean) => {
    setBack(back);
  };

  return (
    <FormProvider {...formMethods}>
      <LayoutSet1
        title={"Lab Test Method Entry Form"}
        sx={{ margin: 0, overflow: "hidden" }}
        //       toolbar={
        //         <Button startDecorator={<SaveIcon/>} size="sm" onClick={()=>{handleOnClick()}}>Save</Button>
        // }
      >
        <Grid container sx={containerSpacing2CSS}>
          <Grid xs={12} sm={12} md={12}>
            <InputRF
              name={"txt_method_name"}
              title={"Method Name"}
              label={"Metho Nname"}
              placeholder={"Method Name"}
            ></InputRF>
          </Grid>
          <Grid xs={12} sm={6} md={6}>
            <InputRF
              name={"txt_method_code"}
              title={"Method Code"}
              label={"Method Code"}
              placeholder={"Method Code"}
            ></InputRF>
          </Grid>
          <Grid xs={12} sm={6} md={6}>
            <Stack direction={"column"} display={"flex"}>
              <FormLabelAT>Status</FormLabelAT>
              <SwitchRF
                sx={{ display: "flex", alignSelf: "start" }}
                size="sm"
                name="swt_method_status"
                startDecorator="Deactive"
                endDecorator="Active"
              ></SwitchRF>
            </Stack>
          </Grid>
          <Grid
            sm={6}
            xs={6}
            md={6}
            display={"flex"}
            justifyContent={"end"}
            marginTop={1}
          >
            <Button
              startDecorator={<ArrowBackIcon />}
              size="sm"
              onClick={() => {
                handleClick(!back);
              }}
            ></Button>
          </Grid>
          <Grid
            sm={6}
            xs={6}
            md={6}
            display={"flex"}
            justifyContent={"start"}
            marginTop={1}
          >
            <Button
              startDecorator={<SaveIcon />}
              size="sm"
              onClick={() => {
                handleOnClick();
              }}
            >
              Save
            </Button>
          </Grid>
        </Grid>
      </LayoutSet1>
    </FormProvider>
  );
};
export default React.memo(Dms_lab_test_method_popup_form);
Dms_lab_test_method_popup_form.displayName = "Dms_lab_test_method_popup";
