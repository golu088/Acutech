"use client";
import { GetSalutationsEP } from "@acutech_WEP_GLOBAL/SYM/sym_salutatationsWEB/sym_salutatationsWEB";
import {
  containerSpacing2CSS,
  inputStartDecorator1CSS,
} from "@acutech_appearance/customStyle";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import InputRF from "@acutech_lib/InputRF";
import PhoneInputRF from "@acutech_lib/PhoneInputRF";
import SelectRF from "@acutech_lib/SelectRF";
import SwitchRF from "@acutech_lib/SwitchRF";
import TextAreaRF from "@acutech_lib/TextAreaRF";
import {
  Card,
  CardActions,
  CardContent,
  Grid,
  Option,
  Stack,
  Tooltip,
  Typography,
  Button,
  Link,
} from "@mui/joy";
import { useQuery } from "@tanstack/react-query";
import * as React from "react";
import {
  IProps,
  ISponsorMasterDetailsDefault,
} from "./Ibms_sponsor_master_section";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { v4 as uuidv4 } from "uuid";
import {
  IcontactList,
  useSponsorSection,
} from "./bms_sponsor_master_section_store";
import { iconSize_16px } from "@acutech_appearance/iconSize";
import Loader2 from "../../../../_Layouts/Loader2";
import * as allVs from "@acutech_utils/validationSchema";
import AddCircleOutlineRoundedIcon from "@mui/icons-material/AddCircleOutlineRounded";
import SaveRoundedIcon from "@mui/icons-material/SaveRounded";
import AddIcon from "@mui/icons-material/Add";

type AddtionalFieldType =
  | "CONTACT_NAME"
  | "DESIGNATION"
  | "JOB_TITLE"
  | "CONTACT_NO"
  | "ALTERNATE_CONTACT_NO"
  | "FAX_NO"
  | "EMAIL"
  | "ROLE_DESCRIPTION"
  | "SALUTATION";
interface Icontactinfo {
  btnUpdate: boolean;
  index: number;
}

const defaultValue: ISponsorMasterDetailsDefault = {
  reference_id: uuidv4(),
  sponsor_location_contact_id: 0,
  ddl_contact_name_salutation_id: null,
  swt_contact_for_all_location: true,
  txt_contact_name: "",
  txt_designation: "",
  txt_job_title: "",
  txt_contact_number: {
    value: "",
    type: "PHONE",
    dialingCode: "",
  },
  txt_alternate_contact_number: {
    value: "",
    type: "PHONE",
    dialingCode: "",
  },
  txt_fax_number: "",
  txt_contactinfo_email: "",
  txt_role_discription: "",
  swt_contactinfo_status: true,
  sponsor_reference_id: "",
  sponsor_id: 0,
  location_reference_id: "",
  sponsor_location_contact_card_id: 0,
};
const BMS_sponsor_master_location_tab_contactinfo_segment = ({
  ref,
  ...props
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  const sponsorSectionstore = useSponsorSection();
  const mContactListFromStore = React.useMemo(
    () =>
      sponsorSectionstore.getContactList(
        props.locationData?.reference_id as string
      ),
    [
      sponsorSectionstore.getContactList(
        props.locationData?.reference_id as string
      ),
      props.locationData?.reference_id,
      props.cIndex,
    ]
  );
  console.log("mContactListFromStore1", mContactListFromStore);
  const pIndex = props?.pIndex;
  const columns = props?.tab_sponsor_location_contactinfo?.columns;
  const [btnvisible, setbtnvisible] = React.useState<Icontactinfo>({
    btnUpdate: false,
    index: 0,
  });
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
    setValue,
    formState: { isValid: fromIsValid },
  } = formMethods;

  const { isLoading: isSalutationLoading, data: SalutationList } = useQuery({
    queryKey: ["ddl_contactinfo_salutation"],
    refetchOnWindowFocus: false,
    queryFn: async () => await GetSalutationsEP("general", true, 5, 1),
  });

  const fieldValidations = React.useCallback(
    (flag: AddtionalFieldType) => {
      const defaultReturn = undefined;
      switch (flag) {
        case "CONTACT_NAME": {
          return columns?.txt_contact_name?.column_visibility &&
            columns?.txt_contact_name?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_contact_name
                    .column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_contact_name?.column_display_name_1,
                  columns?.txt_contact_name?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "DESIGNATION": {
          return columns?.txt_designation?.column_visibility &&
            columns?.txt_designation?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_designation
                    .column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_designation?.column_display_name_1,
                  columns?.txt_designation?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "JOB_TITLE": {
          return columns?.txt_job_title?.column_visibility &&
            columns?.txt_job_title?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_job_title
                    .column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_job_title?.column_display_name_1,
                  columns?.txt_job_title?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "CONTACT_NO": {
          return columns?.txt_contact_number?.column_visibility &&
            columns?.txt_contact_number?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_contact_number
                    .column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_contact_number?.column_display_name_1,
                  columns?.txt_contact_number?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "ALTERNATE_CONTACT_NO": {
          return columns?.txt_alternate_contact_number?.column_visibility &&
            columns?.txt_alternate_contact_number?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_alternate_contact_number
                    .column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_alternate_contact_number?.column_display_name_1,
                  columns?.txt_alternate_contact_number?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "FAX_NO": {
          return columns?.txt_fax_number?.column_visibility &&
            columns?.txt_fax_number?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_fax_number
                    .column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_fax_number?.column_display_name_1,
                  columns?.txt_fax_number?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "EMAIL": {
          return columns?.txt_contactinfo_email?.column_visibility &&
            columns?.txt_contactinfo_email?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_contactinfo_email
                    .column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_contactinfo_email?.column_display_name_1,
                  columns?.txt_contactinfo_email?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "ROLE_DESCRIPTION": {
          return columns?.txt_role_discription?.column_visibility &&
            columns?.txt_role_discription?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_role_discription
                    .column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_role_discription?.column_display_name_1,
                  columns?.txt_role_discription?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "SALUTATION": {
          return columns?.ddl_contact_name_salutation_id?.column_visibility &&
            columns?.ddl_contact_name_salutation_id
              ?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_contact_name_salutation_id
                    .column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_contact_name_salutation_id
                    ?.column_display_name_1,
                  columns?.ddl_contact_name_salutation_id?.column_not_null
                ),
              }
            : defaultReturn;
        }
      }
    },
    [columns]
  );

  // React.useImperativeHandle(ref, () => ({
  //     getData: async () => {
  //         var param = { data: defaultValue, isValidated: false };
  //         await handleSubmit(
  //             (param1: ISponsorMasterDetailsDefault) => {
  //                 param = {
  //                     data: param1,
  //                     isValidated: true
  //                 }
  //             },
  //             (param: FieldErrors<ISponsorMasterDetailsDefault>) => {
  //                 const fieldError = Object.keys(param)[0] as unknown as ISponsorMasterDetailsDefault;
  //                 const eProperty = fieldError as unknown as keyof FieldErrors<ISponsorMasterDetailsDefault>;
  //                 toast.error(param[eProperty]?.message);
  //             }
  //         )();
  //         return param;
  //     },
  //     clearAll: async () => {
  //         reset({ ...defaultValue });
  //     }

  // }), [props.handleOnTabChange]);
  const cReferenceId = watch("location_reference_id");
  const cName = watch("txt_contact_name");
  const handleOnNewContactClick = () => {
    reset({ ...defaultValue });
  };
  const handelonaddclick = async () => {
    await handleSubmit(
      (param1: ISponsorMasterDetailsDefault) => {
        let Vdatacard = param1;
        const vCardFinal = {
          sponsor_location_contact_card_id: +new Date(),
          sponsor_id: Vdatacard.sponsor_id,
          sponsor_location_contact_id:
            Vdatacard.sponsor_location_contact_id ?? 0,
          location_reference_id: Vdatacard.location_reference_id,
          sponsor_reference_id: Vdatacard.sponsor_reference_id,
          swt_contact_for_all_location: Vdatacard.swt_contact_for_all_location,
          ddl_contact_name_salutation_id:
            Vdatacard.ddl_contact_name_salutation_id,
          txt_contact_name: Vdatacard.txt_contact_name,
          txt_designation: Vdatacard.txt_designation,
          txt_job_title: Vdatacard.txt_job_title,
          txt_contact_number: Vdatacard.txt_contact_number,
          txt_alternate_contact_number: Vdatacard.txt_alternate_contact_number,
          txt_fax_number: Vdatacard.txt_fax_number,
          txt_contactinfo_email: Vdatacard.txt_contactinfo_email,
          txt_role_discription: Vdatacard.txt_role_discription,
          swt_contactinfo_status: Vdatacard.swt_contactinfo_status,
          txt_status: Vdatacard.swt_contactinfo_status ? "Active" : "Inactive",
        };
        sponsorSectionstore.addjson_bms_contact_info_list(
          Number(pIndex),
          vCardFinal as IcontactList
        );
        reset();
      },
      (param: FieldErrors<ISponsorMasterDetailsDefault>) => {
        const fieldError = (Object.keys(
          param
        )[0] as unknown) as ISponsorMasterDetailsDefault;
        const eProperty = (fieldError as unknown) as keyof FieldErrors<
          ISponsorMasterDetailsDefault
        >;
        toast.error(param[eProperty]?.message);
      }
    )();
  };

  const handleOnCard = (index: number) => {
    const Vdatacard =
      mContactListFromStore !== null
        ? mContactListFromStore[index]
        : defaultValue;
    reset({
      sponsor_location_contact_card_id:
        Vdatacard.sponsor_location_contact_card_id,
      sponsor_id: Vdatacard.sponsor_id,
      sponsor_location_contact_id: Vdatacard.sponsor_location_contact_id,
      location_reference_id: Vdatacard.location_reference_id,
      sponsor_reference_id: Vdatacard.sponsor_reference_id,
      reference_id: Vdatacard.reference_id,
      swt_contact_for_all_location: Vdatacard.swt_contact_for_all_location,
      ddl_contact_name_salutation_id: 1,
      txt_contact_name: Vdatacard.txt_contact_name,
      txt_designation: Vdatacard.txt_designation,
      txt_job_title: Vdatacard.txt_job_title,
      txt_contact_number: Vdatacard.txt_contact_number,
      txt_alternate_contact_number: Vdatacard.txt_alternate_contact_number,
      txt_fax_number: Vdatacard.txt_fax_number,
      txt_contactinfo_email: Vdatacard.txt_contactinfo_email,
      txt_role_discription: Vdatacard.txt_role_discription,
      swt_contactinfo_status: Vdatacard.swt_contactinfo_status,
    });
    setbtnvisible({
      ...btnvisible,

      btnUpdate: true,
      index: index,
    });
  };
  const handleOnUpdate = () => {
    let Vdatacard = getValues();
    sponsorSectionstore.setjson_bms_contact_info_list(
      props.locationData?.reference_id as string,
      Vdatacard.reference_id as string,
      Vdatacard as IcontactList
    );
    setbtnvisible({
      ...btnvisible,
      btnUpdate: false,
      index: 0,
    });
    reset({ ...defaultValue });
  };

  return (
    <FormProvider {...formMethods}>
      <Loader2
        sx={{ display: Boolean(props.isLoading) ? "flex" : "none" }}
        msg={`Loading ${props.locationData?.txt_location}'s data ..`}
      ></Loader2>
      <Grid
        container
        sx={{
          ...containerSpacing2CSS,
          visibility: Boolean(props.isLoading) ? "hidden" : "visible",
        }}
      >
        {columns?.swt_contact_for_all_location?.column_visibility && (
          <Grid
            sm={12}
            md={6}
            xs={12}
            sx={{
              order: columns?.swt_contact_for_all_location?.column_sequence_no,
            }}
          >
            <Stack direction={"column"} display={"flex"}>
              <FormLabelAT>
                {columns?.swt_contact_for_all_location?.column_display_name_1}
              </FormLabelAT>
              <SwitchRF
                sx={{ display: "flex", alignSelf: "start" }}
                size="sm"
                name="swt_contact_for_all_location"
                endDecorator={
                  columns?.swt_contact_for_all_location?.column_display_name_2
                }
                startDecorator={
                  columns?.swt_contact_for_all_location?.column_display_name_3
                }
              ></SwitchRF>
            </Stack>
          </Grid>
        )}

        {columns?.txt_contact_name?.column_visibility && (
          <Grid
            sm={12}
            md={6}
            xs={12}
            sx={{ order: columns?.txt_contact_name?.column_sequence_no }}
          >
            <InputRF
              label={columns?.txt_contact_name?.column_display_name_1}
              title={columns?.txt_contact_name?.column_tool_tip ?? ""}
              isRequired={columns?.txt_contact_name?.column_not_null}
              rules={fieldValidations("CONTACT_NAME")}
              name="txt_contact_name"
              variant="outlined"
              autoComplete="off"
              sx={{ padding: "0px" }}
              startDecorator={
                <SelectRF
                  name="ddl_contact_name_salutation_id"
                  isRequired={
                    columns?.ddl_contact_name_salutation_id?.column_not_null
                  }
                  rules={fieldValidations("SALUTATION")}
                  sx={inputStartDecorator1CSS}
                  size="sm"
                >
                  {!isSalutationLoading && SalutationList?.data
                    ? SalutationList?.data.map(
                        (data: {
                          salutation_id: number;
                          salutation_value: string;
                        }) => (
                          <Option
                            key={data?.salutation_id}
                            value={data?.salutation_id}
                          >
                            {data.salutation_value}
                          </Option>
                        )
                      )
                    : null}
                </SelectRF>
              }
            />
          </Grid>
        )}

        {columns?.txt_designation?.column_visibility && (
          <Grid
            sm={12}
            md={6}
            xs={12}
            sx={{ order: columns?.txt_designation?.column_sequence_no }}
          >
            <InputRF
              label={columns?.txt_designation?.column_display_name_1}
              title={columns?.txt_designation?.column_tool_tip ?? ""}
              name="txt_designation"
              variant="outlined"
              autoComplete="off"
            ></InputRF>
          </Grid>
        )}

        {columns?.txt_job_title?.column_visibility && (
          <Grid
            sm={12}
            md={6}
            xs={12}
            sx={{ order: columns?.txt_job_title?.column_sequence_no }}
          >
            <InputRF
              label={columns?.txt_job_title?.column_display_name_1}
              title={columns?.txt_job_title?.column_tool_tip ?? ""}
              name="txt_job_title"
              variant="outlined"
              autoComplete="off"
            />
          </Grid>
        )}

        {columns?.txt_contact_number?.column_visibility && (
          <Grid
            sm={12}
            md={6}
            xs={12}
            sx={{ order: columns?.txt_contact_number?.column_sequence_no }}
          >
            <PhoneInputRF
              label={columns?.txt_contact_number?.column_display_name_1}
              title={columns?.txt_contact_number?.column_tool_tip ?? ""}
              name="txt_contact_number"
              variant="outlined"
              autoComplete="off"
              // rules={{ ...allVs.vsCheckPhoneInput("Contact number", false) }}
            />
          </Grid>
        )}

        {columns?.txt_alternate_contact_number?.column_visibility && (
          <Grid
            sm={12}
            md={6}
            xs={12}
            sx={{
              order: columns?.txt_alternate_contact_number?.column_sequence_no,
            }}
          >
            <PhoneInputRF
              label={
                columns?.txt_alternate_contact_number?.column_display_name_1
              }
              title={
                columns?.txt_alternate_contact_number?.column_tool_tip ?? ""
              }
              name="txt_alternate_contact_number"
              variant="outlined"
              autoComplete="off"
              // rules={{ ...allVs.vsCheckPhoneInput("Alternate Contact number", false) }}
            />
          </Grid>
        )}

        {columns?.txt_fax_number?.column_visibility && (
          <Grid
            sm={12}
            md={4}
            xs={12}
            sx={{ order: columns?.txt_fax_number?.column_sequence_no }}
          >
            <InputRF
              label={columns?.txt_fax_number?.column_display_name_1}
              title={columns?.txt_fax_number?.column_tool_tip ?? ""}
              name="txt_fax_number"
              variant="outlined"
              autoComplete="off"
            />
          </Grid>
        )}

        {columns?.txt_contactinfo_email?.column_visibility && (
          <Grid
            sm={12}
            md={4}
            xs={12}
            sx={{ order: columns?.txt_contactinfo_email?.column_sequence_no }}
          >
            <InputRF
              label={columns?.txt_contactinfo_email?.column_display_name_1}
              title={columns?.txt_contactinfo_email?.column_tool_tip ?? ""}
              name="txt_contactinfo_email"
              variant="outlined"
              autoComplete="off"
            />
          </Grid>
        )}

        {columns?.swt_contactinfo_status?.column_visibility && (
          <Grid
            sm={12}
            md={4}
            xs={12}
            sx={{ order: columns?.swt_contactinfo_status?.column_sequence_no }}
          >
            <Stack direction={"column"} display={"flex"}>
              <FormLabelAT>
                {columns?.swt_contactinfo_status?.column_display_name_1}
              </FormLabelAT>
              <SwitchRF
                sx={{ display: "flex", alignSelf: "start" }}
                size="sm"
                name="swt_contactinfo_status"
                endDecorator={
                  columns?.swt_contactinfo_status?.column_display_name_2
                }
                startDecorator={
                  columns?.swt_contactinfo_status?.column_display_name_3
                }
              ></SwitchRF>
            </Stack>
          </Grid>
        )}

        {columns?.txt_role_discription?.column_visibility && (
          <Grid
            sm={12}
            md={12}
            xs={12}
            sx={{ order: columns?.txt_role_discription?.column_sequence_no }}
          >
            <TextAreaRF
              label={columns?.txt_role_discription?.column_display_name_1}
              title={columns?.txt_role_discription?.column_tool_tip ?? ""}
              name="txt_role_discription"
              variant="outlined"
              autoComplete="off"
            />
          </Grid>
        )}
        <Grid
          sm={12}
          sx={{
            display: "flex",
            justifyContent: "flex-end",
            order: columns?.contactinfo_btn_add?.column_sequence_no,
          }}
        >
          {cReferenceId ? (
            <Button
              variant="soft"
              onClick={handleOnUpdate}
              size="sm"
              startDecorator={
                <SaveRoundedIcon sx={{ ...iconSize_16px }}></SaveRoundedIcon>
              }
            >
              Update {cName}
            </Button>
          ) : (
            <Button
              onClick={handelonaddclick}
              variant="soft"
              size="sm"
              startDecorator={<AddIcon sx={{ ...iconSize_16px }}></AddIcon>}
            >
              Add {cName}
            </Button>
          )}
        </Grid>
      </Grid>
      <Stack
        about="Contact Card"
        sx={{ gap: 1, py: 1, flexWrap: "wrap", flexDirection: "row" }}
      >
        {mContactListFromStore &&
          mContactListFromStore.map((cItem, index) => (
            <Card
              variant="soft"
              color="neutral"
              key={cItem?.sponsor_location_contact_id}
              sx={{
                flex: "1 0 300px",
                alignItems: "stretch",
                maxWidth: "300px",
                minWidth: "300px",
              }}
            >
              <CardContent>
                <Stack direction="column">
                  <Stack direction="row" alignItems="center" spacing={1}>
                    {cItem.txt_contact_name && (
                      <Typography
                        component="div"
                        sx={{ minWidth: "100px" }}
                        fontSize={"small"}
                      >
                        {`${columns?.lbl_contact_name?.column_display_name_1}`}{" "}
                        :
                      </Typography>
                    )}
                    <Typography fontSize={"small"}>
                      {cItem.txt_contact_name}
                    </Typography>
                  </Stack>
                  <Stack direction="row" alignItems="center" spacing={1}>
                    {cItem.txt_designation && (
                      <Typography
                        component="div"
                        sx={{ minWidth: "100px" }}
                        fontSize={"small"}
                      >
                        {`${columns?.lbl_designation?.column_display_name_1}`} :
                      </Typography>
                    )}
                    <Typography fontSize={"small"}>
                      {cItem.txt_designation}
                    </Typography>
                  </Stack>
                  <Stack direction="row" alignItems="center" spacing={1}>
                    {cItem.txt_job_title && (
                      <Typography
                        component="div"
                        sx={{ minWidth: "100px" }}
                        fontSize={"small"}
                      >
                        {`${columns?.lbl_job_titile?.column_display_name_1}`} :
                      </Typography>
                    )}
                    <Typography fontSize={"small"}>
                      {" "}
                      {cItem.txt_job_title}
                    </Typography>
                  </Stack>
                  <Stack direction="row" alignItems="center" spacing={1}>
                    {cItem?.txt_contact_number?.value && (
                      <Typography
                        component="div"
                        sx={{ minWidth: "100px" }}
                        fontSize={"small"}
                      >
                        {`${columns?.lbl_contact_no?.column_display_name_1}`} :
                      </Typography>
                    )}
                    <Typography fontSize={"small"}>
                      {" "}
                      {cItem?.txt_contact_number?.value}
                    </Typography>
                  </Stack>
                  <Stack direction="row" alignItems="center" spacing={1}>
                    {cItem?.txt_alternate_contact_number?.value && (
                      <Typography
                        component="div"
                        sx={{ minWidth: "100px" }}
                        fontSize={"small"}
                      >
                        {`${columns?.lbl_alternate_contact_no?.column_display_name_1}`}{" "}
                        :
                      </Typography>
                    )}
                    <Typography fontSize={"small"}>
                      {" "}
                      {cItem?.txt_alternate_contact_number?.value}
                    </Typography>
                  </Stack>
                  <Stack direction="row" alignItems="center" spacing={1}>
                    {cItem.txt_fax_number && (
                      <Typography
                        component="div"
                        sx={{ minWidth: "100px" }}
                        fontSize={"small"}
                      >
                        {`${columns?.lbl_fax_no?.column_display_name_1}`} :
                      </Typography>
                    )}
                    <Typography fontSize={"small"}>
                      {cItem.txt_fax_number}
                    </Typography>
                  </Stack>
                  {/* <Stack direction='row' alignItems='center' spacing={1}>
                                    <Typography component="div" sx={{ minWidth: '100px', }} fontSize={'small'}>Role Discription</Typography>:
                                    <Typography fontSize={'small'}> {cItem.txt_role_discription}</Typography>
                                </Stack> */}
                  <Stack direction="row" alignItems="center" spacing={1}>
                    {cItem.txt_status && (
                      <Typography
                        component="div"
                        sx={{ minWidth: "100px" }}
                        fontSize={"small"}
                      >
                        {`${columns?.lbl_contact_status?.column_display_name_1}`}{" "}
                        :
                      </Typography>
                    )}
                    <Typography fontSize={"small"}>
                      {cItem.txt_status}
                    </Typography>
                  </Stack>
                </Stack>
              </CardContent>
              <CardActions>
                <Button
                  variant="soft"
                  color="primary"
                  onClick={() => handleOnCard(index)}
                >
                  View
                </Button>
              </CardActions>
            </Card>
          ))}
        {mContactListFromStore && mContactListFromStore.length > 0 && (
          <Tooltip title="Add New Contact">
            <Card
              variant="soft"
              color="primary"
              sx={{
                flex: "1 0 300px",
                alignItems: "stretch",
                maxHeight: "300px",
                minHeight: "200px",
                maxWidth: "300px",
                minWidth: "300px",
                p: 0,
                "&:hover": {
                  boxShadow: "md",
                  borderColor: "primary.outlinedHoverBorder",
                },
              }}
            >
              <CardContent
                sx={{ alignItems: "center", justifyContent: "center" }}
              >
                <Typography>
                  <Link
                    underline="none"
                    onClick={handleOnNewContactClick}
                    overlay
                    sx={{ display: "flex", flexDirection: "column" }}
                  >
                    <AddCircleOutlineRoundedIcon fontSize="large" />
                    <Typography>
                      {columns?.lbl_btn_add?.column_display_name_1}
                    </Typography>
                  </Link>
                </Typography>
              </CardContent>
            </Card>
          </Tooltip>
        )}
      </Stack>
    </FormProvider>
  );
};
export default React.memo(BMS_sponsor_master_location_tab_contactinfo_segment);
BMS_sponsor_master_location_tab_contactinfo_segment.displayName =
  "BMS_sponsor_master_location_tab_contactinfo_segment";
