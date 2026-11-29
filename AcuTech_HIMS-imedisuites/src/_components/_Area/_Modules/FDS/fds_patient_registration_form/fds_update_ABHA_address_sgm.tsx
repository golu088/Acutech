"use client";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import InputRF from "@acutech_lib/InputRF";
import { Button, Card, Chip, Grid, Stack, Typography } from "@mui/joy";
import * as React from "react";
import { FormProvider, useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { IABDMForm } from "./fds_patient_abdm_details_form_seg";
import ChangeCircleIcon from "@mui/icons-material/ChangeCircle";
import SaveIcon from "@mui/icons-material/Save";
import CloseIcon from "@mui/icons-material/Close";
import { CreateCustomAbhaAddressEP } from "@acutech_WEP/Abdmcon/ABDM/abha_profilesWEB/create_abha_numberWEB";

import ABDMLabelAT from "@acutech_lib/ABDMLabelAT";
interface IDefault {
  txt_custom_abha_address: string;
}
interface IProps {
  SuggestionData?: any;
  transactionId?: string;
  patientdata?: IABDMForm;
  handleABDMData: (data: IABDMForm) => void;
  handleAbhaClose: () => void;
}
const Fds_update_ABHA_address_sgm = (props: IProps) => {
  const [verifyLoading, setVerifyLoading] = React.useState(false);
  const [AbhaAdd, setAbhaAdd] = React.useState();

  const defaultData: IDefault = {
    txt_custom_abha_address: "",
  };
  const formMethods = useForm<IDefault>({
    defaultValues: defaultData,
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

  const addressList = props?.SuggestionData?.abhaAddressList;
  const address = props?.patientdata?.txt_preferred_abha_address;
  const handleChipClick = (item: string) => {
    setValue("txt_custom_abha_address", item);
  };
  // React.useEffect(() => {
  //   if (address) {
  //     const maskedAddress = address.slice(0, -4);
  //     setValue("txt_custom_abha_address", maskedAddress);
  //   }
  // }, [address]);
  const handleInputChange = (event: { target: HTMLInputElement }) => {
    const target = event.target as HTMLInputElement;
    setValue("txt_custom_abha_address", target.value);
  };
  const vsCheckABHAAddressRequired = (abhaAddress: string) => {
    if (!abhaAddress) return false;

    const abhaRegex = /^(?=.{8,18}$)[a-zA-Z0-9]+([._][a-zA-Z0-9]+)?$/;
    // /^(?=.{8,18}@)(?![._])(?!.*[._]{2})(?!.*[._]@)[a-z0-9]+([._]?[a-z0-9]+)?@(abdm|sbx|ndhm)$/;

    return abhaRegex.test(abhaAddress);
  };
  const handleOnsubmit = async () => {
    const vValues = getValues();
    if (vValues.txt_custom_abha_address === "") {
      toast.error("Please enter Abha Address!");
      setFocus("txt_custom_abha_address");
      return;
    }
    if (!vsCheckABHAAddressRequired(vValues?.txt_custom_abha_address)) {
      toast.error("Invalid ABHA Address!");
      setFocus("txt_custom_abha_address");
      return;
    }
    const request = {
      transaction_id: props?.transactionId,
      customAbhaAddress: vValues?.txt_custom_abha_address,
      preferred: 1,
    };

    try {
      if (
        vValues?.txt_custom_abha_address !==
        props?.patientdata?.txt_preferred_abha_address
      ) {
        setVerifyLoading(true);
        await CreateCustomAbhaAddressEP(request).then(async (res) => {
          if (res.action === "success") {
            const result = JSON.parse(res?.data);
            setAbhaAdd(result?.preferredAbhaAddress);
            toast.success(res?.title);
          } else if (res.action === "error") {
            toast.error(res.title);
          } else {
            toast.error("Something went wrong!");
          }
          setVerifyLoading(false);
        });
      } else {
        props?.handleABDMData(props?.patientdata);
      }
    } catch (error) {
      toast.error("An error occurred while processing your request.");
      setVerifyLoading(false);
    } finally {
      setVerifyLoading(false);
    }
  };
  const HandleOnsave = () => {
    if (AbhaAdd) {
      props?.handleABDMData({
        ...props.patientdata,
        txt_preferred_abha_address: AbhaAdd,
      });

      props?.handleAbhaClose();
    } else {
      props?.handleABDMData({ ...props?.patientdata });
      props?.handleAbhaClose();
    }
  };
  return (
    <FormProvider {...formMethods}>
      <Grid container sx={containerSpacing2CSS}>
        <Grid xs={6}>
          <Typography level="title-sm">
            ABHA Number :{" "}
            <ABDMLabelAT
              maskType="abha"
              maskedValue={props?.patientdata?.txt_abha_num ?? ""}
            />
          </Typography>
        </Grid>
        <Grid xs={6}>
          <Typography level="title-sm">
            ABHA Address :{" "}
            {props?.patientdata?.txt_preferred_abha_address ?? ""}
          </Typography>
        </Grid>
        <Grid xs={6}>
          <InputRF
            name={"txt_custom_abha_address"}
            label={"Custom ABHA Address"}
            title={"Custom ABHA Address"}
            placeholder={"Custom ABHA Address"}
            onChange={() => handleInputChange}
            endDecorator={
              <Typography level="body-xs">{address?.slice(-4)}</Typography>
            }
          ></InputRF>
        </Grid>
        <Grid xs={6}>
          <Stack marginTop={2} spacing={2} direction="row" height={"28px"}>
            <Button
              sx={{ padding: "5px 10px" }}
              size="sm"
              title={"Submit"}
              variant="soft"
              color="warning"
              loading={verifyLoading}
              onClick={() => handleOnsubmit()}
              disabled={watch("txt_custom_abha_address")?.length < 8}
              startDecorator={<ChangeCircleIcon />}
            >
              Change Abha Address
            </Button>
          </Stack>
        </Grid>
        <Grid container>
          <Grid xs={12} sx={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            {addressList?.map((item: string, index: number) => (
              <Chip
                key={item}
                color="primary"
                onClick={() => handleChipClick(item)}
              >
                {item}
              </Chip>
            ))}
          </Grid>
          <Grid xs={12}>
            <Card>
              <Typography level="title-sm">
                Validation rules on ABHA Address to be set at the API level:
              </Typography>
              <Typography level="body-xs">
                1. Minimum length - 8 characters.
              </Typography>{" "}
              <Typography level="body-xs">
                2. Maximum length - 18 characters.{" "}
              </Typography>{" "}
              <Typography level="body-xs">
                3. Special characters allowed - 1 dot (.) and/or 1
                underscore(_).{" "}
              </Typography>{" "}
              <Typography level="body-xs">
                4. Special character dot and underscore should be in between.
                Special characters cannot be in the beginning or at the end.{" "}
              </Typography>{" "}
              <Typography level="body-xs">
                5. Alphanumeric - only numbers, only letters or any combination
                of numbers and letters is allowed.
              </Typography>
            </Card>
          </Grid>

          <Grid xs={6}>
            <Button
              fullWidth
              variant="soft"
              color="danger"
              startDecorator={<CloseIcon fontSize="small" />}
              title={"Close"}
              onClick={() => props?.handleAbhaClose()}
            >
              Close
            </Button>
          </Grid>

          <Grid xs={6}>
            <Button
              fullWidth
              startDecorator={<SaveIcon fontSize="small" />}
              // loading={verifyLoading}
              title={"Save"}
              onClick={() => {
                HandleOnsave();
              }}
            >
              Save
            </Button>
          </Grid>
        </Grid>
      </Grid>
    </FormProvider>
  );
};
export default React.memo(Fds_update_ABHA_address_sgm);
Fds_update_ABHA_address_sgm.displayName = "Fds_update_ABHA_address_sgm";
