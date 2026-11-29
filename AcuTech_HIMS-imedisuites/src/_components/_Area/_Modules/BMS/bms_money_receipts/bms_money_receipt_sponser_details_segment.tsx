"use client";
import * as React from "react";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import {
  AutocompleteOption,
  Avatar,
  Grid,
  ListItemContent,
  ListItemDecorator,
  Option,
  Stack,
  Typography,
} from "@mui/joy";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import SelectRF from "@acutech_lib/SelectRF";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import { useQuery } from "@tanstack/react-query";
import { GetCommonValueEP } from "@acutech_WEP_GLOBAL/BMS/bms_commonsWEB/bms_commonsWEB";
import { deepOrange } from "@mui/material/colors";
import { GetCustomerLocationsEP } from "@acutech_WEP_GLOBAL/BMS/bms_customer_locationsWEB/bms_customer_locationsWEB";
import AutoCompleteRF from "@acutech_lib/AutoCompleteRF";
import { GetCustomersEP } from "@acutech_WEP_GLOBAL/BMS/bms_customersWEB/bms_customersWEB";
import { ICustomer } from "@acutech_WEP_GLOBAL/BMS/bms_customersWEB/Ibms_customersWEB";
import { toast } from "react-toastify";
import { v4 as uuidv4 } from "uuid";
import * as allVs from "@acutech_utils/validationSchema";
import { SVG_Patients_Sponsor_Icon } from "../../../_Svgs/CustomSvg";
import { IPatientDetailsTabDetails } from "@acutech_modules/HCS/hcs_patient_sponsor_details/Ihcs_patient_sponsor_details_section";
import { ImSponserDetails } from "./bms_money_receipts_section";
import Loader2 from "../../../../_Layouts/Loader2";

type AddtionalFieldType = "TYPE" | "TPA_NAME" | "LOCATION" | "TPA_COMPANY";
export interface ICustomerData {
  tpa_reference_id: string;
  customer_name: string;
  customer_id: number;
  encounter_billed_to_id: number;
}
export interface IUpadate {
  tpa_reference_id: string;
}
export interface ISponsorDetail {
  encounter_billed_to_id?: number;
  ddl_location_id: number;
  ddl_tpa_id: ICustomer | null | string;
  ddl_type_id: string | number;
  ddl_sponsor_name_id: {
    customer_name: string;
    tpa_reference_id: string;
    customer_id: number;
    encounter_billed_to_id: number;
  };
}
export interface IsponsorName {
  customer_name: string;
  tpa_reference_id: string;
  customer_id: number;
  encounter_billed_to_id: number;
  patient_sponsor_detail_reference_id: string;
}
export interface IpatientsSponsorDetail {
  ddl_location_id: number;
  ddl_tpa_id: ICustomer | null | undefined;
  ddl_type_id: string | number;
  ddl_sponsor_name_id: IsponsorName[];
}
const defaultValue: ISponsorDetail = {
  encounter_billed_to_id: 0,
  ddl_tpa_id: null,
  ddl_type_id: "",
  ddl_sponsor_name_id: {
    customer_name: "",
    tpa_reference_id: "",
    customer_id: 0,
    encounter_billed_to_id: 0,
  },
  ddl_location_id: 0,
};
interface IProps {
  isLoading?: boolean;
  receiptId?: number;
  mSponserDetails?: ISponsorDetail;

  CB_SponserDetails: (sponsordetail: {
    customer_id: number;
    customer_location_id: number;
  }) => void;
  tab_patient_sponsor_master_details?: IPatientDetailsTabDetails | undefined;
  updateProperties?: boolean
  // ref: React.RefObject<ISponserRef | null>
}
const Bms_money_receipt_sponser_details_segment = ({
  ref,
  ...props
}: IProps & {
  ref?: React.RefObject<unknown>;
}) => {
  const tab_patient_sponsor_master_details =
    props?.tab_patient_sponsor_master_details;
  const columns = props?.tab_patient_sponsor_master_details?.columns;
  const formMethods = useForm({
    defaultValues: defaultValue,
  });
  const {
    getValues,
    reset,
    handleSubmit,
    getFieldState,
    watch,
    register,
    clearErrors,
    setValue,
    setFocus,
    formState: { isValid: fromIsValid },
  } = formMethods;
  const tpawatch = watch("ddl_tpa_id");
  const location = watch("ddl_location_id");
  const SponsorName = watch("ddl_sponsor_name_id");
  const isTpaAllow = watch("ddl_type_id");

  console.log("SponsorName", location);

  React.useEffect(() => {
    props?.CB_SponserDetails({
      customer_location_id: location ?? 0,
      customer_id: SponsorName?.customer_id ?? 0,
    });
  }, [location, SponsorName]);
  // const handleOnSponsorNameBlur = async () => {
  //     if ((SponsorName && isTpaAllow !== 5) || (SponsorName === null && isTpaAllow !== 5)) {
  //         const customerData: ICustomerData[] = SponsorName ? [{
  //             customer_name: SponsorName?.customer_name,
  //             tpa_reference_id: SponsorName?.tpa_reference_id ?? ' ',
  //             customer_id: SponsorName?.customer_id,
  //             encounter_billed_to_id: SponsorName?.encounter_billed_to_id
  //         }] : []

  //     }
  // }

  const { data: CustomerType } = useQuery({
    queryKey: ["CustomerTypeKey"],
    queryFn: async () => {
      return await GetCommonValueEP("WITHOUT_CASH", true, 5, 1);
    },
  });
  const companyTypeObj: { code: string; id: number } = CustomerType?.data?.find(
    (x: { id: string }) => x.id === isTpaAllow
  );
  // console.log("companyTypeObj", CustomerType);
  let showCorprate;
  if (companyTypeObj?.code === "TPA") {
    showCorprate = true;
  }

  const customerId = isTpaAllow ? Number(isTpaAllow) : 0;
  const Sponsor_id = SponsorName?.customer_id
    ? Number(SponsorName?.customer_id)
    : 0;
  const { data: Customer } = useQuery({
    queryKey: ["CustomerKey", customerId],
    enabled: customerId > 0,
    queryFn: async () => {
      return await GetCustomersEP(0, customerId, "", "", "", "", true, 5, 1);
    },
  });
  const { data: tpadata } = useQuery({
    queryKey: ["TPACompany"],
    queryFn: async () => {
      return await GetCustomersEP(0, 0, "", "TPA_COMPANY", "", "", true, 5, 1);
    },
  });
  const { data: LocationData } = useQuery({
    queryKey: ["Location", Sponsor_id],
    enabled: Sponsor_id > 0,
    queryFn: async () => {
      return await GetCustomerLocationsEP(Sponsor_id, true, 5, 1);
    },
  });
  React.useEffect(() => {
    if (LocationData?.data?.length === 2) {
      const onlyLocation = LocationData?.data[1];
      setValue("ddl_location_id", onlyLocation?.customer_location_id);
    }
  }, [LocationData]);

  const fieldValidations = React.useCallback(
    (flag: AddtionalFieldType) => {
      const defaultReturn = undefined;
      switch (flag) {
        case "TYPE": {
          return columns?.ddl_type_id?.column_visibility &&
            columns?.ddl_type_id?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.ddl_type_id
                  .column_validation_schema_name as "vsCheckLength"
              ](
                columns?.ddl_type_id?.column_display_name_1,
                columns?.ddl_type_id?.column_not_null
              ),
            }
            : defaultReturn;
        }
        case "TPA_NAME": {
          return columns?.ddl_sponsor_name_id?.column_visibility &&
            columns?.ddl_sponsor_name_id?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.ddl_sponsor_name_id
                  .column_validation_schema_name as "vsCheckLength"
              ](
                columns?.ddl_sponsor_name_id?.column_display_name_1,
                columns?.ddl_sponsor_name_id?.column_not_null
              ),
            }
            : defaultReturn;
        }
        case "LOCATION": {
          return columns?.ddl_location_id?.column_visibility &&
            columns?.ddl_location_id?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.ddl_location_id
                  .column_validation_schema_name as "vsCheckLength"
              ](
                columns?.ddl_location_id?.column_display_name_1,
                columns?.ddl_location_id?.column_not_null
              ),
            }
            : defaultReturn;
        }
        case "TPA_COMPANY": {
          return columns?.ddl_tpa_id?.column_visibility &&
            columns?.ddl_tpa_id?.column_validation_schema_name
            ? {
              ...allVs[
                columns?.ddl_tpa_id
                  .column_validation_schema_name as "vsCheckLength"
              ](
                columns?.ddl_tpa_id?.column_display_name_1,
                columns?.ddl_tpa_id?.column_not_null
              ),
            }
            : defaultReturn;
        }
      }
    },
    [columns]
  );
  React.useEffect(() => {
    if (isTpaAllow !== "") {
      setValue("ddl_type_id", isTpaAllow);
      setValue("ddl_location_id", 0);
      setValue("ddl_sponsor_name_id", {
        customer_name: "",
        tpa_reference_id: '',
        customer_id: 0,
        encounter_billed_to_id: 0,
      })
      setValue("ddl_tpa_id", null)

    }

  }, [isTpaAllow])
  React.useEffect(() => {
    if (props?.mSponserDetails && Number(props?.receiptId) > 0) {
      reset({ ...props?.mSponserDetails });
    }
  }, [props?.mSponserDetails]);
  React.useImperativeHandle(ref, () => ({
    getData: async () => {
      let params: ISponsorDetail = {
        encounter_billed_to_id: 0,
        ddl_tpa_id: null,
        ddl_type_id: "",
        ddl_sponsor_name_id: {
          customer_name: "",
          tpa_reference_id: "",
          customer_id: 0,
          encounter_billed_to_id: 0,
        },
        ddl_location_id: 0,
      };
      await handleSubmit(
        (param: ISponsorDetail) => {
          params = param;
        },
        (param: FieldErrors<ISponsorDetail>) => {
          const fieldError = (Object.keys(
            param
          )[0] as unknown) as ISponsorDetail;
          const eProperty = (fieldError as unknown) as keyof FieldErrors<
            ISponsorDetail
          >;
          toast.error(param[eProperty]?.message);
        }
      )();
      return params;
    },
    crearAll: async () => {
      reset({ ...defaultValue });
    },
  }));
  return (
    <FormProvider {...formMethods}>
      <LayoutSet1
        title={tab_patient_sponsor_master_details?.tab_display_name_1}
        widgetIcon={
          <SVG_Patients_Sponsor_Icon fontColor="#077263"></SVG_Patients_Sponsor_Icon>
        }
      >
        {/* <Loader2
          sx={{ display: Boolean(props.isLoading) ? "flex" : "none" }}
          msg={`Loading Patient Sponsor  Master ..`}
        ></Loader2> */}
        <Grid
          container
          sx={{
            ...containerSpacing2CSS,
            // visibility: Boolean(props.isLoading) ? "hidden" : "visible",
          }}
        >
          {columns?.ddl_type_id?.column_visibility && (
            <Grid
              sm={12}
              md={12}
              xs={12}
              sx={{ order: columns?.ddl_type_id?.column_sequence_no }}
            >
              <SelectRF
                label={columns?.ddl_type_id?.column_display_name_1}
                title={columns?.ddl_type_id?.column_tool_tip ?? ""}
                placeholder="Select "
                name="ddl_type_id"
                rules={fieldValidations("TYPE")}
                isRequired={columns?.ddl_type_id?.column_not_null}
                variant="outlined"
                disabled={props?.updateProperties}
              >
                {CustomerType?.data?.map(
                  (data: { id: number; value: string; code: string }) => (
                    <Option key={data.id} value={data.id} label={data.value}>
                      <Avatar
                        sx={{
                          bgcolor: deepOrange[500],
                          color: "#ffffff",
                          width: 30,
                          height: 30,
                          fontSize: "12px",
                          fontWeight: 400,
                          alignItems: "center",
                        }}
                      >
                        {data?.code ? data?.code?.charAt(0).toUpperCase() : ""}
                      </Avatar>
                      <Stack direction={"column"} spacing={0.5}>
                        <Typography
                          fontSize={"12px"}
                          sx={{ color: "#080807", fontWeight: 500 }}
                        >
                          {data.value}
                        </Typography>
                        <Typography fontSize={"10px"}>{data.code}</Typography>
                      </Stack>
                    </Option>
                  )
                )}
              </SelectRF>
            </Grid>
          )}
          {columns?.ddl_sponsor_name_id?.column_visibility && (
            <Grid
              sm={12}
              md={12}
              xs={12}
              sx={{ order: columns?.ddl_sponsor_name_id?.column_sequence_no }}
            >
              <AutoCompleteRF<ICustomer>
                disabled={props?.updateProperties}
                filterSelectedOptions={true}
                // onBlur={() => { handleOnSponsorNameBlur() }}
                name="ddl_sponsor_name_id"
                rules={fieldValidations("TPA_NAME")}
                isRequired={columns?.ddl_sponsor_name_id?.column_not_null}
                label={
                  showCorprate
                    ? columns?.ddl_sponsor_name_id?.column_display_name_1
                    : columns?.ddl_sponsor_name_id?.column_display_name_2
                }
                apiFn={() => { }}
                optionList={
                  Customer?.data?.map((option: ICustomer) => ({
                    ...option,
                    tpa_reference_id: uuidv4(),
                    encounter_billed_to_id: 0,
                  })) || []
                }
                getOptionLabel={(option: ICustomer) =>
                  `${option.customer_name}`
                }
                isOptionEqualToValue={(option: ICustomer, value: ICustomer) =>
                  option.customer_name === value.customer_name
                }
                renderOption={(
                  propss: Omit<React.HTMLAttributes<HTMLLIElement>, "color">,
                  option: ICustomer
                ) => (
                  <AutocompleteOption {...propss} key={option?.customer_id}>
                    <ListItemDecorator>
                      <Avatar
                        sx={{
                          bgcolor: deepOrange[500],
                          color: "#080807",
                          width: 30,
                          height: 30,
                          fontSize: "12px",
                          fontWeight: 400,
                          alignItems: "center",
                        }}
                      >
                        {option?.photo_base64}
                      </Avatar>
                    </ListItemDecorator>
                    <ListItemContent
                      sx={{ fontSize: "sm", color: "#080807", fontWeight: 500 }}
                    >
                      {option.customer_name}
                      <Typography fontSize={"10px"}>
                        {option.customer_type_code}|({option.customer_number})
                      </Typography>
                    </ListItemContent>
                  </AutocompleteOption>
                )}
                defaultValue={{
                  customer_name: "",
                  tpa_reference_id: "",
                  customer_id: 0,
                  encounter_billed_to_id: 0,
                }}
              ></AutoCompleteRF>
            </Grid>
          )}
          {columns?.ddl_location_id?.column_visibility && (
            <Grid
              sm={12}
              md={12}
              xs={12}
              sx={{ order: columns?.ddl_location_id?.column_sequence_no }}
            >
              <SelectRF
                disabled={props?.updateProperties}
                label={columns?.ddl_location_id?.column_display_name_1}
                title={columns?.ddl_location_id?.column_tool_tip ?? ""}
                name="ddl_location_id"
                rules={fieldValidations("LOCATION")}
                isRequired={columns?.ddl_location_id?.column_not_null}
                variant="outlined"
              >
                {LocationData?.data?.map(
                  (data: {
                    customer_location_id: number;
                    customer_location_name: string;
                  }) => (
                    <Option
                      key={data.customer_location_id}
                      value={data.customer_location_id}
                      label={data.customer_location_name}
                    >
                      <Avatar
                        sx={{
                          bgcolor: deepOrange[500],
                          color: "#ffffff",
                          width: 30,
                          height: 30,
                          fontSize: "12px",
                          fontWeight: 400,
                          alignItems: "center",
                        }}
                      >
                        {data?.customer_location_name
                          ? data?.customer_location_name
                            ?.charAt(0)
                            .toUpperCase()
                          : ""}
                      </Avatar>
                      <Typography
                        fontSize={"12px"}
                        sx={{ color: "#080807", fontWeight: 500 }}
                      >
                        {data.customer_location_name}
                      </Typography>
                    </Option>
                  )
                )}
              </SelectRF>
            </Grid>
          )}

          {columns?.ddl_tpa_id?.column_visibility && (
            <Grid
              sm={12}
              md={12}
              xs={12}
              sx={{ order: columns?.ddl_tpa_id?.column_sequence_no }}
            >
              {companyTypeObj?.code === "TPA" && (
                <AutoCompleteRF<ICustomer>
                  disabled={props?.updateProperties}
                  filterSelectedOptions={true}
                  name="ddl_tpa_id"
                  rules={fieldValidations("TPA_COMPANY")}
                  isRequired={columns?.ddl_tpa_id?.column_not_null}
                  label={columns?.ddl_tpa_id?.column_display_name_1}
                  apiFn={() => { }}
                  optionList={
                    tpadata?.data?.map((option: ICustomer) => ({
                      ...option,
                      tpa_reference_id: uuidv4(),
                      encounter_billed_to_id: 0,
                    })) || []
                  }
                  getOptionLabel={(option: ICustomer) =>
                    `${option.customer_name}`
                  }
                  // getOptionDisabled={(option: ICustomer) => (tpawatch && tpawatch?.length > 1 ? true : false)}
                  isOptionEqualToValue={(option: ICustomer, value: ICustomer) =>
                    option.customer_id === value.customer_id
                  }
                  renderOption={(
                    propss: Omit<React.HTMLAttributes<HTMLLIElement>, "color">,
                    option: ICustomer
                  ) => {
                    // const isDisabled = tpawatch && tpawatch?.length > 1;
                    return (
                      <AutocompleteOption
                        {...propss}
                        key={option?.customer_id}
                      // sx={{
                      //     backgroundColor: isDisabled ? '#f0f0f0' : 'transparent',
                      //     '&:hover': {
                      //         backgroundColor: isDisabled ? '#f0f0f0' : '#e0e0e0',
                      //     }
                      // }}
                      >
                        <ListItemDecorator>
                          <Avatar
                            sx={{
                              bgcolor: deepOrange[500],
                              color: "#080807",
                              width: 30,
                              height: 30,
                              fontSize: "12px",
                              fontWeight: 400,
                              alignItems: "center",
                            }}
                          >
                            {option?.photo_base64}
                          </Avatar>
                        </ListItemDecorator>
                        <ListItemContent
                          sx={{
                            fontSize: "sm",
                            color: "#080807",
                            fontWeight: 500,
                          }}
                        >
                          {option.customer_name}
                          <Typography fontSize={"10px"}>
                            {option.customer_number}
                          </Typography>
                        </ListItemContent>
                      </AutocompleteOption>
                    );
                  }}
                  defaultValue={null}
                ></AutoCompleteRF>
              )}
            </Grid>
          )}
        </Grid>
      </LayoutSet1>
    </FormProvider>
  );
};
export default React.memo(Bms_money_receipt_sponser_details_segment);
Bms_money_receipt_sponser_details_segment.displayName =
  "Bms_money_receipt_sponser_details_segment";
