"use client";
import * as React from "react";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import {
  AutocompleteOption,
  Box,
  Button,
  Grid,
  IconButton,
  Option,
  Sheet,
  Stack,
  Table,
  Tooltip,
  Typography,
} from "@mui/joy";
import {
  containerSpacing2CSS,
  CSSListTextStyleTitle1,
  CSSTableHeader1,
  inputEndDecorator2CSS,
} from "@acutech_appearance/customStyle";
import SelectRF from "@acutech_lib/SelectRF";
import AutoCompleteRF from "@acutech_lib/AutoCompleteRF";
import Ems_provider_clinical_opd_fee_setup_seg from "./ems_provider_clinical_opd_fee_setup_seg";
import Ems_provider_clinical_ipd_fee_setup_seg from "./ems_provider_clinical_ipd_fee_setup_seg";
import InputRF from "@acutech_lib/InputRF";
import Slider from "@mui/joy/Slider";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import SwitchRF from "@acutech_lib/SwitchRF";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import { toast } from "react-toastify";
import "@acutech_appearance/responsive_tabel.css";
import {
  GlobalDateFormat,
  isParseDateFormatter,
} from "@acutech_utils/appConstants";
import { iconSize_15px } from "@acutech_appearance/iconSize";
import EditIcon from "@mui/icons-material/Edit";
import SaveRoundedIcon from "@mui/icons-material/SaveRounded";
import { v4 as uuidv4 } from "uuid";
import Avatar from "@mui/joy/Avatar";
import ListItemDecorator from "@mui/joy/ListItemDecorator";
import ListDivider from "@mui/joy/ListDivider";
import * as allVs from "@acutech_utils/validationSchema";
import {
  IHealthCareServiceTabDetails,
  IHealthCareTableTabDetails,
} from "./Iems_provider_fee_setup_sec";
import ColumnTH1 from "@acutech_lib/ColumnTH1";
import ColumnAT1 from "@acutech_lib/ColumnAT1";
interface IProps {
  tab_healthcare_services?: IHealthCareServiceTabDetails;
  tab_healthcare_service_table?: IHealthCareTableTabDetails;
}
interface IHCareBtns {
  btnUpdate: boolean;
  index: number;
}
interface IHomeCareDetails {
  reference_id: string | undefined;
  ddl_location: string;
  ddl_service: string;
  ddl_provider_type: string;
  ddl_gender: string;
  ddl_degree: string;
  ddl_experience: string;
  ddl_price: string;
  txt_quantity: string;
  ddl_service_type: string;
  txt_minimum_order_quantity: number;
  ddl_minimum_booking_on: string;
  txt_first_booking: string | number;
  swt_choose_from_time: boolean;
  swt_choose_to_time: boolean;
  swt_duration_calculate: boolean;
  dt_effective_from: Date | null | string;
  dt_effective_to: Date | null | string;
}

type AdditionalFieldType =
  | "LOCATION"
  | "SERVICE"
  | "PROVIDER_TYPE"
  | "GENDER"
  | "DEGREE"
  | "EXPERIENCE"
  | "PRICE"
  | "QUANTITY"
  | "SERVICE_TYPE"
  | "MINIMUM_ORDER_QUANTITY"
  | "MINIMUM_BOOKING_ON"
  | "FIRST_BOOKING"
  | "CHOOSE_FROM_TIME"
  | "CHOOSE_TO_TIME"
  | "DURATION_CALCULATE"
  | "EFFECTIVE_FROM"
  | "EFFECTIVE_TO";
const Ems_provider_homecare_services_seg = ({
  ref,
  ...props
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  const initValues: IHomeCareDetails = {
    reference_id: uuidv4(),
    ddl_location: "",
    ddl_service: "",
    ddl_provider_type: "",
    ddl_gender: "",
    ddl_degree: "",
    ddl_experience: "",
    ddl_price: "",
    txt_quantity: "",
    ddl_service_type: "",
    txt_minimum_order_quantity: 1,
    ddl_minimum_booking_on: "",
    txt_first_booking: "",
    swt_choose_from_time: false,
    swt_choose_to_time: false,
    swt_duration_calculate: false,
    dt_effective_from: null,
    dt_effective_to: null,
  };
  const columns = props?.tab_healthcare_services?.columns;
  console.log("tableData", props);
  const formMethods = useForm<IHomeCareDetails>({
    defaultValues: initValues,
  });
  const [sValue, setSValue] = React.useState<number>(0);

  const handleChange = (event: Event, newValue: number | number[]) => {
    setSValue(newValue as number);
  };
  const {
    handleSubmit,
    watch,
    setValue,
    clearErrors,
    reset,
    getValues,
    formState: { isValid: fromIsValid },
    setFocus,
  } = formMethods;

  const fieldValidations = React.useCallback(
    (flag: AdditionalFieldType) => {
      let defaultReturn = undefined;
      switch (flag) {
        case "LOCATION": {
          return columns?.ddl_location?.column_visibility &&
            columns?.ddl_location?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_location
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_location?.column_display_name_1,
                  columns?.ddl_location?.column_not_null
                ),
              }
            : defaultReturn;
        }

        case "SERVICE": {
          return columns?.ddl_service?.column_visibility &&
            columns?.ddl_service?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_service
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_service?.column_display_name_1,
                  columns?.ddl_service?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "PROVIDER_TYPE": {
          return columns?.ddl_provider_type?.column_visibility &&
            columns?.ddl_provider_type?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_provider_type
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_provider_type?.column_display_name_1,
                  columns?.ddl_provider_type?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "GENDER": {
          return columns?.ddl_gender?.column_visibility &&
            columns?.ddl_gender?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_gender
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_gender?.column_display_name_1,
                  columns?.ddl_gender?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "DEGREE": {
          return columns?.ddl_degree?.column_visibility &&
            columns?.ddl_degree?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_degree
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_degree?.column_display_name_1,
                  columns?.ddl_degree?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "EXPERIENCE": {
          return columns?.ddl_experience?.column_visibility &&
            columns?.ddl_experience?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_experience
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_experience?.column_display_name_1,
                  columns?.ddl_experience?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "PRICE": {
          return columns?.ddl_price?.column_visibility &&
            columns?.ddl_price?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_price
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_price?.column_display_name_1,
                  columns?.ddl_price?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "QUANTITY": {
          return columns?.txt_quantity?.column_visibility &&
            columns?.txt_quantity?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_quantity
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_quantity?.column_display_name_1,
                  columns?.txt_quantity?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "SERVICE_TYPE": {
          return columns?.ddl_service_type?.column_visibility &&
            columns?.ddl_service_type?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_service_type
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_service_type?.column_display_name_1,
                  columns?.ddl_service_type?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "MINIMUM_ORDER_QUANTITY": {
          return columns?.txt_minimum_quantity_order?.column_visibility &&
            columns?.txt_minimum_quantity_order?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.txt_minimum_quantity_order
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_minimum_quantity_order?.column_display_name_1,
                  columns?.txt_minimum_quantity_order?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "MINIMUM_BOOKING_ON": {
          return columns?.ddl_minimum_booking_on?.column_visibility &&
            columns?.ddl_minimum_booking_on?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.ddl_minimum_booking_on
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.ddl_minimum_booking_on?.column_display_name_1,
                  columns?.ddl_minimum_booking_on?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "FIRST_BOOKING": {
          return columns?.first_booking?.column_visibility &&
            columns?.first_booking?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.first_booking
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.first_booking?.column_display_name_1,
                  columns?.first_booking?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "CHOOSE_FROM_TIME": {
          return columns?.swt_choose_from_time?.column_visibility &&
            columns?.swt_choose_from_time?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.swt_choose_from_time
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.swt_choose_from_time?.column_display_name_1,
                  columns?.swt_choose_from_time?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "CHOOSE_TO_TIME": {
          return columns?.swt_choose_to_time?.column_visibility &&
            columns?.swt_choose_to_time?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.swt_choose_to_time
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.swt_choose_to_time?.column_display_name_1,
                  columns?.swt_choose_to_time?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "DURATION_CALCULATE": {
          return columns?.swt_duration_calculate?.column_visibility &&
            columns?.swt_duration_calculate?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.swt_duration_calculate
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.swt_duration_calculate?.column_display_name_1,
                  columns?.swt_duration_calculate?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "EFFECTIVE_FROM": {
          return columns?.dt_effective_from?.column_visibility &&
            columns?.dt_effective_from?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.dt_effective_from
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.dt_effective_from?.column_display_name_1,
                  columns?.dt_effective_from?.column_not_null
                ),
              }
            : defaultReturn;
        }
        case "EFFECTIVE_TO": {
          return columns?.dt_effective_to?.column_visibility &&
            columns?.dt_effective_to?.column_validation_schema_name
            ? {
                ...allVs[
                  columns?.dt_effective_to
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.dt_effective_to?.column_display_name_1,
                  columns?.dt_effective_to?.column_not_null
                ),
              }
            : defaultReturn;
        }
        default:
          defaultReturn;
      }
    },
    [columns]
  );

  const disTypeData = [
    { value: "Amount", label: "Amount" },
    { value: "Percent", label: "Percent" },
  ];
  const locationData = [
    { value: "Omkar Hospitals", label: "Omkar Hospitals" },
    { value: "Pal Hospitals", label: "Pal Hospitals" },
    { value: "Krishna Hospitals", label: "Krishna Hospitals" },
  ];

  const degreeData = [
    { value: "MBBS", label: "MBBS" },
    { value: "BAMS", label: "BAMS" },
    { value: "BHMS", label: "BHMS" },
  ];

  const genderData = [
    { value: "Male", label: "Male" },
    { value: "Female", label: "Female" },
  ];
  const experienceData = [
    { value: "6 Months", label: "6 Months" },
    { value: "1 Yr", label: "1 Yr" },
    { value: "2 Yrs", label: "2 Yrs" },
  ];
  const serviceData = [
    { value: "Dental care", label: "Dental care" },
    {
      value: "Laboratory and diagnostic care",
      label: "Laboratory and diagnostic care",
    },
    { value: "Mental health care", label: "Mental health care" },
  ];
  const providerData = [
    { value: "Physician", label: "Physician" },
    { value: "Health professional", label: "Health professional" },
  ];

  const [tableData, setTableData] = React.useState<IHomeCareDetails[]>([]);
  const [btnvisible, setbtnvisible] = React.useState<IHCareBtns>({
    btnUpdate: false,
    index: 0,
  });
  const handleOnSave = async () => {
    let param: IHomeCareDetails[] = [];
    await handleSubmit(
      (param1: IHomeCareDetails) => {
        param = [
          {
            reference_id: uuidv4(),
            ddl_location: param1?.ddl_location,
            ddl_service: param1?.ddl_service,
            ddl_provider_type: param1?.ddl_provider_type,
            ddl_gender: param1?.ddl_gender,
            ddl_degree: param1?.ddl_degree,
            ddl_experience: param1?.ddl_experience,
            ddl_price: param1?.ddl_price,
            txt_quantity: param1?.txt_quantity,
            ddl_service_type: param1.ddl_service_type,
            txt_minimum_order_quantity: param1?.txt_minimum_order_quantity,
            ddl_minimum_booking_on: param1?.ddl_minimum_booking_on,
            txt_first_booking: sValue,
            swt_choose_from_time: param1?.swt_choose_from_time,
            swt_choose_to_time: param1?.swt_choose_to_time,
            swt_duration_calculate: param1?.swt_duration_calculate,
            dt_effective_from: param1?.dt_effective_from,
            dt_effective_to: param1?.dt_effective_to,
          },
        ];
        setTableData((prev) => (prev ? [...prev, ...param] : [...param]));
        reset(initValues);
        setSValue(0);
      },
      (param: FieldErrors<IHomeCareDetails>) => {
        const fieldError = (Object.keys(
          param
        )[0] as unknown) as IHomeCareDetails;
        const eProperty = (fieldError as unknown) as keyof FieldErrors<
          IHomeCareDetails
        >;
        toast.error(param[eProperty]?.message);
      }
    )();
  };
  const handleOnEdit = (index: number) => {
    const listdata = tableData[index];
    reset({
      reference_id: listdata?.reference_id,
      ddl_location: listdata?.ddl_location,
      ddl_service: listdata?.ddl_service,
      ddl_provider_type: listdata?.ddl_provider_type,
      ddl_gender: listdata?.ddl_gender,
      ddl_degree: listdata?.ddl_degree,
      ddl_experience: listdata?.ddl_experience,
      ddl_price: listdata?.ddl_price,
      txt_quantity: listdata?.txt_quantity,
      ddl_service_type: listdata.ddl_service_type,
      txt_minimum_order_quantity: listdata?.txt_minimum_order_quantity,
      ddl_minimum_booking_on: listdata?.ddl_minimum_booking_on,
      txt_first_booking: listdata?.txt_first_booking,
      swt_choose_from_time: listdata?.swt_choose_from_time,
      swt_choose_to_time: listdata?.swt_choose_to_time,
      swt_duration_calculate: listdata?.swt_duration_calculate,
      dt_effective_from: listdata?.dt_effective_from,
      dt_effective_to: listdata?.dt_effective_to,
    });
    setSValue(listdata?.txt_first_booking as number);
    setbtnvisible({
      ...btnvisible,

      btnUpdate: true,
      index: index,
    });
  };

  const handleOnUpdate = () => {
    let Vdatalist = getValues();

    const selectdata = tableData.findIndex(
      (x) => x.reference_id === Vdatalist.reference_id
    );

    const vselectdata = tableData[selectdata];
    vselectdata.reference_id = Vdatalist.reference_id;
    (vselectdata.ddl_location = Vdatalist.ddl_location),
      (vselectdata.ddl_service = Vdatalist.ddl_service),
      (vselectdata.ddl_provider_type = Vdatalist.ddl_provider_type),
      (vselectdata.ddl_gender = Vdatalist.ddl_gender),
      (vselectdata.ddl_degree = Vdatalist.ddl_degree),
      (vselectdata.ddl_experience = Vdatalist.ddl_experience),
      (vselectdata.ddl_price = Vdatalist.ddl_price),
      (vselectdata.txt_quantity = Vdatalist.txt_quantity),
      (vselectdata.ddl_service_type = Vdatalist.ddl_service_type),
      (vselectdata.txt_minimum_order_quantity =
        Vdatalist.txt_minimum_order_quantity),
      (vselectdata.ddl_minimum_booking_on = Vdatalist.ddl_minimum_booking_on),
      (vselectdata.txt_first_booking = sValue),
      (vselectdata.swt_choose_from_time = Vdatalist.swt_choose_from_time),
      (vselectdata.swt_choose_to_time = Vdatalist.swt_choose_to_time),
      (vselectdata.swt_duration_calculate = Vdatalist.swt_duration_calculate),
      (vselectdata.dt_effective_from = Vdatalist.dt_effective_from),
      (vselectdata.dt_effective_to = Vdatalist.dt_effective_to),
      setTableData((prev) => [...tableData]);

    setbtnvisible({
      ...btnvisible,

      btnUpdate: false,
      index: 0,
    });
    reset(initValues);
    setSValue(0);
  };
  const options = [
    {
      value: "1",
      label: "Eric",
      src: "/static/images/avatar/1.jpg",
      item_name: "Item-1",
      price: "121",
      item_code: "I213",
    },
    {
      value: "2",
      label: "Smith",
      src: "/static/images/avatar/2.jpg",
      item_name: "Item-2",
      price: "123",
      item_code: "I324",
    },
    {
      value: "3",
      label: "Erika",
      src: "/static/images/avatar/3.jpg",
      item_name: "Item-3",
      price: "124",
      item_code: "I456",
    },
  ];

  return (
    <FormProvider {...formMethods}>
      <Grid container sx={containerSpacing2CSS}>
        {columns?.ddl_location?.column_visibility && (
          <Grid
            xs={12}
            sm={4}
            md={4}
            sx={{ order: columns?.ddl_location?.column_sequence_no + 1 }}
          >
            <SelectRF
              name="ddl_location"
              title={columns?.ddl_location?.column_tool_tip}
              label={columns?.ddl_location?.column_display_name_1}
              placeholder={columns?.ddl_location?.column_place_holder}
              rules={fieldValidations("LOCATION")}
              isRequired={columns?.ddl_location?.column_not_null}
            >
              {locationData?.map((item, index) => (
                <Option key={index} value={item?.value}>
                  {item?.label}
                </Option>
              ))}
            </SelectRF>
          </Grid>
        )}
        {columns?.ddl_service?.column_visibility && (
          <Grid
            xs={12}
            sm={4}
            md={4}
            sx={{ order: columns?.ddl_service?.column_sequence_no + 1 }}
          >
            <SelectRF
              name="ddl_service"
              title={columns?.ddl_service?.column_tool_tip}
              label={columns?.ddl_service?.column_display_name_1}
              placeholder={columns?.ddl_service?.column_place_holder}
              rules={fieldValidations("SERVICE")}
              isRequired={columns?.ddl_service?.column_not_null}
            >
              {serviceData?.map((item, index) => (
                <Option key={index} value={item?.value}>
                  {item?.label}
                </Option>
              ))}
            </SelectRF>
          </Grid>
        )}
        {columns?.ddl_provider_type?.column_visibility && (
          <Grid
            xs={12}
            sm={4}
            md={4}
            sx={{ order: columns?.ddl_provider_type?.column_sequence_no + 1 }}
          >
            <SelectRF
              name="ddl_provider_type"
              title={columns?.ddl_provider_type?.column_tool_tip}
              label={columns?.ddl_provider_type?.column_display_name_1}
              placeholder={columns?.ddl_provider_type?.column_place_holder}
              rules={fieldValidations("PROVIDER_TYPE")}
              isRequired={columns?.ddl_provider_type?.column_not_null}
            >
              {providerData?.map((item, index) => (
                <Option key={index} value={item?.value}>
                  {item?.label}
                </Option>
              ))}
            </SelectRF>
          </Grid>
        )}
        {columns?.ddl_gender?.column_visibility && (
          <Grid
            xs={12}
            sm={4}
            md={4}
            sx={{ order: columns?.ddl_gender?.column_sequence_no + 1 }}
          >
            <SelectRF
              name="ddl_gender"
              title={columns?.ddl_gender?.column_tool_tip}
              label={columns?.ddl_gender?.column_display_name_1}
              placeholder={columns?.ddl_gender?.column_place_holder}
              rules={fieldValidations("GENDER")}
              isRequired={columns?.ddl_gender?.column_not_null}
            >
              {genderData?.map((item, index) => (
                <Option key={index} value={item?.value}>
                  {item?.label}
                </Option>
              ))}
            </SelectRF>
          </Grid>
        )}
        {columns?.ddl_degree?.column_visibility && (
          <Grid
            xs={12}
            sm={4}
            md={4}
            sx={{ order: columns?.ddl_degree?.column_sequence_no + 1 }}
          >
            <SelectRF
              name="ddl_degree"
              title={columns?.ddl_degree?.column_tool_tip}
              label={columns?.ddl_degree?.column_display_name_1}
              placeholder={columns?.ddl_degree?.column_place_holder}
              rules={fieldValidations("DEGREE")}
              isRequired={columns?.ddl_degree?.column_not_null}
            >
              {degreeData?.map((item, index) => (
                <Option key={index} value={item?.value}>
                  {item?.label}
                </Option>
              ))}
            </SelectRF>
          </Grid>
        )}
        {columns?.ddl_experience?.column_visibility && (
          <Grid
            xs={12}
            sm={4}
            md={4}
            sx={{ order: columns?.ddl_experience?.column_sequence_no + 1 }}
          >
            <SelectRF
              name="ddl_experience"
              title={columns?.ddl_experience?.column_tool_tip}
              label={columns?.ddl_experience?.column_display_name_1}
              placeholder={columns?.ddl_experience?.column_place_holder}
              rules={fieldValidations("EXPERIENCE")}
              isRequired={columns?.ddl_experience?.column_not_null}
            >
              {experienceData?.map((item, index) => (
                <Option key={index} value={item?.value}>
                  {item?.label}
                </Option>
              ))}
            </SelectRF>
          </Grid>
        )}
        {columns?.ddl_price?.column_visibility && (
          <Grid
            xs={12}
            sm={4}
            md={4}
            sx={{ order: columns?.ddl_price?.column_sequence_no + 1 }}
          >
            <SelectRF
              name="ddl_price"
              title={columns?.ddl_price?.column_tool_tip}
              label={columns?.ddl_price?.column_display_name_1}
              placeholder={columns?.ddl_price?.column_place_holder}
              rules={fieldValidations("PRICE")}
              isRequired={columns?.ddl_price?.column_not_null}
            >
              {options.map((option, index) => (
                <Option
                  key={option.value}
                  value={option.price}
                  label={option.price}
                >
                  <ListItemDecorator>
                    <Avatar
                      sx={{
                        bgcolor: "teal",
                        color: "#ffffff",
                        width: 24,
                        height: 24,
                        fontWeight: 400,
                        alignItems: "center",
                      }}
                      size="sm"
                    >
                      {option.label.charAt(0).toUpperCase()}
                    </Avatar>
                  </ListItemDecorator>
                  <Stack
                    display="flex"
                    pl={0.5}
                    alignItems="flex-start"
                    spacing={0.2}
                  >
                    <Typography
                      color="danger"
                      sx={{
                        fontSize: { xs: "0.715rem", sm: "0.715rem" },
                        fontWeight: "bold",
                      }}
                      lineHeight={1.3}
                    >
                      {option.item_name}
                    </Typography>

                    <Box lineHeight={0.5}>
                      <Typography
                        color="neutral"
                        lineHeight={0.5}
                        level="title-md"
                        sx={{ fontSize: { xs: "0.685rem", sm: "0.685rem" } }}
                      >
                        {"Price :"} {option.price} | {"Item Code :"}
                        {option.item_code}
                      </Typography>
                    </Box>
                  </Stack>
                </Option>
              ))}
            </SelectRF>
          </Grid>
        )}
        {columns?.txt_quantity?.column_visibility && (
          <Grid
            xs={12}
            sm={4}
            md={4}
            sx={{ order: columns?.txt_quantity?.column_sequence_no + 1 }}
          >
            <InputRF
              name="txt_quantity"
              title={columns?.txt_quantity?.column_tool_tip ?? ""}
              label={columns?.txt_quantity?.column_display_name_1}
              placeholder={columns?.txt_quantity?.column_place_holder ?? ""}
              rules={fieldValidations("QUANTITY")}
              isRequired={columns?.txt_quantity?.column_not_null}
              endDecorator={
                columns?.ddl_service_type && (
                  <SelectRF
                    name={"ddl_service_type"}
                    placeholder={columns?.ddl_service_type?.column_place_holder}
                    rules={fieldValidations("SERVICE_TYPE")}
                    isRequired={columns?.ddl_service_type?.column_not_null}
                  >
                    {disTypeData?.map((item, index) => (
                      <Option key={index} value={item?.value}>
                        {item?.label}
                      </Option>
                    ))}
                  </SelectRF>
                )
              }
            ></InputRF>
          </Grid>
        )}
        {columns?.txt_minimum_quantity_order?.column_visibility && (
          <Grid
            xs={12}
            sm={4}
            md={4}
            sx={{
              order:
                columns?.txt_minimum_quantity_order?.column_sequence_no + 1,
            }}
          >
            <InputRF
              name="txt_minimum_order_quantity"
              title={columns?.txt_minimum_quantity_order?.column_tool_tip ?? ""}
              label={columns?.txt_minimum_quantity_order?.column_display_name_1}
              placeholder={
                columns?.txt_minimum_quantity_order?.column_place_holder ?? ""
              }
              rules={fieldValidations("MINIMUM_ORDER_QUANTITY")}
              isRequired={columns?.txt_minimum_quantity_order?.column_not_null}
            ></InputRF>
          </Grid>
        )}
        {columns?.ddl_minimum_booking_on?.column_visibility && (
          <Grid
            xs={12}
            sm={4}
            md={4}
            sx={{
              order: columns?.ddl_minimum_booking_on?.column_sequence_no + 1,
            }}
          >
            <SelectRF
              name="ddl_minimum_booking_on"
              title={columns?.ddl_minimum_booking_on?.column_tool_tip ?? ""}
              label={columns?.ddl_minimum_booking_on?.column_display_name_1}
              placeholder={
                columns?.ddl_minimum_booking_on?.column_place_holder ?? ""
              }
              rules={fieldValidations("MINIMUM_BOOKING_ON")}
              isRequired={columns?.ddl_minimum_booking_on?.column_not_null}
            >
              {disTypeData?.map((item, index) => (
                <Option key={index} value={item?.value}>
                  {item?.label}
                </Option>
              ))}
            </SelectRF>
          </Grid>
        )}
        {columns?.first_booking?.column_visibility && (
          <Grid
            xs={12}
            sm={4}
            md={4}
            sx={{ order: columns?.first_booking?.column_sequence_no + 1 }}
          >
            <Stack
              direction={"column"}
              sx={{
                display: "flex",
              }}
            >
              <FormLabelAT>
                {columns?.first_booking?.column_display_name_1}
              </FormLabelAT>
              <Slider
                name="txt_first_booking"
                aria-label="Small steps"
                defaultValue={0}
                value={sValue}
                onChange={handleChange}
                step={10}
                marks
                min={0}
                max={100}
                valueLabelDisplay="auto"
                sx={{ width: "90%", marginLeft: "10px" }}
              />
            </Stack>
          </Grid>
        )}
        <Grid
          xs={12}
          container
          sx={{
            ...containerSpacing2CSS,
            order: columns?.swt_choose_from_time?.column_sequence_no,
          }}
        >
          {columns?.swt_choose_from_time.column_visibility && (
            <Grid
              xs={12}
              sm={4}
              md={4}
              sx={{
                order: columns?.swt_choose_from_time?.column_sequence_no + 1,
              }}
            >
              <Stack
                direction={"column"}
                sx={{
                  display: "flex",
                }}
              >
                <FormLabelAT>
                  {columns?.swt_choose_from_time?.column_display_name_1}
                </FormLabelAT>
                <SwitchRF
                  sx={{ display: "flex", alignSelf: "start" }}
                  size="sm"
                  name="swt_choose_from_time"
                  startDecorator={
                    columns?.swt_choose_from_time?.column_display_name_2
                  }
                  endDecorator={
                    columns?.swt_choose_from_time?.column_display_name_3
                  }
                  // rules={fieldValidations("CHOOSE_FROM_TIME")}
                  // isRequired={columns?.swt_choose_from_time?.column_not_null}
                />
              </Stack>
            </Grid>
          )}
          {columns?.swt_choose_to_time?.column_visibility && (
            <Grid
              xs={12}
              sm={4}
              md={4}
              sx={{
                order: columns?.swt_choose_to_time?.column_sequence_no + 1,
              }}
            >
              <Stack
                direction={"column"}
                sx={{
                  display: "flex",
                }}
              >
                <FormLabelAT>
                  {columns?.swt_choose_to_time?.column_display_name_1}
                </FormLabelAT>
                <SwitchRF
                  sx={{ display: "flex", alignSelf: "start" }}
                  size="sm"
                  name="swt_choose_to_time"
                  startDecorator={
                    columns?.swt_choose_to_time?.column_display_name_2
                  }
                  endDecorator={
                    columns?.swt_choose_to_time?.column_display_name_3
                  }
                  // rules={fieldValidations("CHOOSE_TO_TIME")}
                  // isRequired={columns?.swt_choose_to_time?.column_not_null}
                />
              </Stack>
            </Grid>
          )}
          {columns?.swt_duration_calculate?.column_visibility && (
            <Grid
              xs={12}
              sm={4}
              md={4}
              sx={{
                order: columns?.swt_duration_calculate?.column_sequence_no + 1,
              }}
            >
              <Stack
                direction={"column"}
                sx={{
                  display: "flex",
                }}
              >
                <FormLabelAT>
                  {columns?.swt_duration_calculate?.column_display_name_1}
                </FormLabelAT>
                <SwitchRF
                  sx={{ display: "flex", alignSelf: "start" }}
                  size="sm"
                  name="swt_duration_calculate"
                  startDecorator={
                    columns?.swt_duration_calculate?.column_display_name_2
                  }
                  endDecorator={
                    columns?.swt_duration_calculate?.column_display_name_3
                  }
                  // rules={fieldValidations("DURATION_CALCULATE")}
                  // isRequired={columns?.swt_duration_calculate?.column_not_null}
                />
              </Stack>
            </Grid>
          )}
        </Grid>
        {columns?.dt_effective_from?.column_visibility && (
          <Grid
            xs={12}
            sm={5}
            md={4}
            sx={{ order: columns?.dt_effective_from?.column_sequence_no + 1 }}
          >
            <DatePickerRF
              name="dt_effective_from"
              label={columns?.dt_effective_from?.column_display_name_1}
              rules={fieldValidations("EFFECTIVE_FROM")}
              isRequired={columns?.dt_effective_from?.column_not_null}
            ></DatePickerRF>
          </Grid>
        )}
        {columns?.dt_effective_to?.column_visibility && (
          <Grid
            xs={12}
            sm={5}
            md={4}
            sx={{ order: columns?.dt_effective_to?.column_sequence_no + 1 }}
          >
            <DatePickerRF
              name="dt_effective_to"
              label={columns?.dt_effective_to?.column_display_name_1}
              rules={fieldValidations("EFFECTIVE_TO")}
              isRequired={columns?.dt_effective_to?.column_not_null}
            ></DatePickerRF>
          </Grid>
        )}
        {columns?.btn_save?.column_visibility && (
          <Grid
            xs={12}
            sm={2}
            md={4}
            display={"flex"}
            justifyContent={"flex-start"}
            alignItems={"flex-end"}
            sx={{ order: columns?.btn_save?.column_sequence_no + 1 }}
          >
            {btnvisible.btnUpdate ? (
              <Button
                size="sm"
                variant="soft"
                title={columns?.btn_save?.column_tool_tip ?? ""}
                color="primary"
                startDecorator={<SaveRoundedIcon sx={{ ...iconSize_15px }} />}
                onClick={handleOnUpdate}
              >
                {columns?.btn_update?.column_display_name_1}
              </Button>
            ) : (
              <Button
                title={columns?.btn_save?.column_tool_tip ?? ""}
                startDecorator={<SaveRoundedIcon sx={{ ...iconSize_15px }} />}
                onClick={handleOnSave}
              >
                {columns?.btn_save?.column_display_name_1}
              </Button>
            )}
          </Grid>
        )}

        {props?.tab_healthcare_service_table?.tab_visibility && (
          <Grid
            xs={12}
            sx={{ order: Number(columns?.btn_save?.column_sequence_no) + 2 }}
          >
            <Box className="box" display={"grid"}>
              {tableData?.length > 0 && (
                <Sheet sx={{ overflow: "auto" }}>
                  <Table
                    stickyHeader
                    className="list_table"
                    size="sm"
                    aria-label="striped table"
                    stripe={"odd"}
                    borderAxis="xBetween"
                    sx={CSSTableHeader1}
                  >
                    <thead>
                      <tr>
                        {props?.tab_healthcare_service_table?.columns?.sl_no
                          ?.column_visibility && (
                          <ColumnTH1 scope="col" sx={{ width: "50px" }}>
                            {
                              props?.tab_healthcare_service_table?.columns
                                ?.sl_no?.column_display_name_1
                            }
                          </ColumnTH1>
                        )}
                        {props?.tab_healthcare_service_table?.columns?.location
                          ?.column_visibility && (
                          <ColumnTH1 scope="col" sx={{ width: "100px" }}>
                            {
                              props?.tab_healthcare_service_table?.columns
                                ?.location?.column_display_name_1
                            }
                          </ColumnTH1>
                        )}
                        {props?.tab_healthcare_service_table?.columns?.service
                          ?.column_visibility && (
                          <ColumnTH1 scope="col" sx={{ width: "100px" }}>
                            {
                              props?.tab_healthcare_service_table?.columns
                                ?.service?.column_display_name_1
                            }
                          </ColumnTH1>
                        )}
                        {props?.tab_healthcare_service_table?.columns
                          ?.provider_type?.column_visibility && (
                          <ColumnTH1 scope="col" sx={{ width: "100px" }}>
                            {
                              props?.tab_healthcare_service_table?.columns
                                ?.provider_type?.column_display_name_1
                            }
                          </ColumnTH1>
                        )}
                        {/* {props?.tab_healthcare_service_table?.columns?.gender?.column_visibility &&(

              <th scope="col" style={{width:'100px'}}>{props?.tab_healthcare_service_table?.columns?.gender?.column_display_name_1}</th>
              )}
              {props?.tab_healthcare_service_table?.columns?.degree?.column_visibility &&(
              <th scope="col" style={{width:'100px'}}>{props?.tab_healthcare_service_table?.columns?.degree?.column_display_name_1}</th>
              )}
              {props?.tab_healthcare_service_table?.columns?.experience?.column_visibility &&(

              <th scope="col" style={{width:'100px'}}>{props?.tab_healthcare_service_table?.columns?.experience?.column_display_name_1}</th>
              )} */}
                        {props?.tab_healthcare_service_table?.columns?.price
                          ?.column_visibility && (
                          <ColumnTH1 scope="col" sx={{ width: "100px" }}>
                            {
                              props?.tab_healthcare_service_table?.columns
                                ?.price?.column_display_name_1
                            }
                          </ColumnTH1>
                        )}
                        {props?.tab_healthcare_service_table?.columns?.quantity
                          ?.column_visibility && (
                          <ColumnTH1 scope="col" sx={{ width: "100px" }}>
                            {
                              props?.tab_healthcare_service_table?.columns
                                ?.quantity?.column_display_name_1
                            }
                          </ColumnTH1>
                        )}

                        {props?.tab_healthcare_service_table?.columns
                          ?.service_type?.column_visibility && (
                          <ColumnTH1 scope="col" sx={{ width: "100px" }}>
                            {
                              props?.tab_healthcare_service_table?.columns
                                ?.service_type?.column_display_name_1
                            }
                          </ColumnTH1>
                        )}
                        {/* {props?.tab_healthcare_service_table?.columns?.minimum_order_quantity?.column_visibility &&(
              <th scope="col" style={{width:'100px'}}>{props?.tab_healthcare_service_table?.columns?.minimum_order_quantity?.column_display_name_1}</th>
              )}
               {props?.tab_healthcare_service_table?.columns?.minimum_booking_on?.column_visibility &&(
              <th scope="col" style={{width:'100px'}}>{props?.tab_healthcare_service_table?.columns?.minimum_booking_on?.column_display_name_1}</th>
              )}
              {props?.tab_healthcare_service_table?.columns?.first_booking?.column_visibility &&(
              <th scope="col" style={{width:'100px'}}>{props?.tab_healthcare_service_table?.columns?.first_booking?.column_display_name_1}</th>
              )} */}

                        {props?.tab_healthcare_service_table?.columns
                          ?.choose_from_time?.column_visibility && (
                          <ColumnTH1 scope="col" sx={{ width: "100px" }}>
                            {
                              props?.tab_healthcare_service_table?.columns
                                ?.choose_from_time?.column_display_name_1
                            }
                          </ColumnTH1>
                        )}
                        {props?.tab_healthcare_service_table?.columns
                          ?.choose_to_time?.column_visibility && (
                          <ColumnTH1 scope="col" sx={{ width: "100px" }}>
                            {
                              props?.tab_healthcare_service_table?.columns
                                ?.choose_to_time?.column_display_name_1
                            }
                          </ColumnTH1>
                        )}
                        {props?.tab_healthcare_service_table?.columns
                          ?.duration_calculate?.column_visibility && (
                          <ColumnTH1 scope="col" sx={{ width: "100px" }}>
                            {
                              props?.tab_healthcare_service_table?.columns
                                ?.duration_calculate?.column_display_name_1
                            }
                          </ColumnTH1>
                        )}

                        {props?.tab_healthcare_service_table?.columns
                          ?.effective_from?.column_visibility && (
                          <ColumnTH1 scope="col" sx={{ width: "100px" }}>
                            {
                              props?.tab_healthcare_service_table?.columns
                                ?.effective_from?.column_display_name_1
                            }
                          </ColumnTH1>
                        )}

                        {props?.tab_healthcare_service_table?.columns
                          ?.effective_to?.column_visibility && (
                          <ColumnTH1 scope="col" sx={{ width: "100px" }}>
                            {
                              props?.tab_healthcare_service_table?.columns
                                ?.effective_to?.column_display_name_1
                            }
                          </ColumnTH1>
                        )}
                        {props?.tab_healthcare_service_table?.columns?.action
                          ?.column_visibility && (
                          <ColumnTH1 scope="col" sx={{ width: "100px" }}>
                            {
                              props?.tab_healthcare_service_table?.columns
                                ?.action?.column_display_name_1
                            }
                          </ColumnTH1>
                        )}
                      </tr>
                    </thead>
                    <tbody>
                      {tableData?.map(
                        (data: IHomeCareDetails, index: number) => (
                          <tr key={index}>
                            {props?.tab_healthcare_service_table?.columns?.sl_no
                              ?.column_visibility && (
                              <ColumnAT1
                                data-label={
                                  props?.tab_healthcare_service_table?.columns
                                    ?.sl_no?.column_display_name_1
                                }
                              >
                                {index + 1}
                              </ColumnAT1>
                            )}
                            {props?.tab_healthcare_service_table?.columns
                              ?.location?.column_visibility && (
                              <ColumnAT1
                                data-label={
                                  props?.tab_healthcare_service_table?.columns
                                    ?.location?.column_display_name_1
                                }
                              >
                                {data?.ddl_location}
                              </ColumnAT1>
                            )}
                            {props?.tab_healthcare_service_table?.columns
                              ?.service?.column_visibility && (
                              <ColumnAT1
                                data-label={
                                  props?.tab_healthcare_service_table?.columns
                                    ?.service?.column_display_name_1
                                }
                              >
                                {data?.ddl_service}
                              </ColumnAT1>
                            )}
                            {props?.tab_healthcare_service_table?.columns
                              ?.provider_type?.column_visibility && (
                              <ColumnAT1
                                data-label={
                                  props?.tab_healthcare_service_table?.columns
                                    ?.provider_type?.column_display_name_1
                                }
                              >
                                {data?.ddl_provider_type}
                              </ColumnAT1>
                            )}
                            {/* {props?.tab_healthcare_service_table?.columns?.gender?.column_visibility &&(
<td>{data?.ddl_gender}</td>)}
{props?.tab_healthcare_service_table?.columns?.degree?.column_visibility &&(
<td>{data?.ddl_degree}</td>)}
{props?.tab_healthcare_service_table?.columns?.experience?.column_visibility &&(
<td>{data?.ddl_experience}</td>)} */}
                            {props?.tab_healthcare_service_table?.columns?.price
                              ?.column_visibility && (
                              <ColumnAT1
                                data-label={
                                  props?.tab_healthcare_service_table?.columns
                                    ?.price?.column_display_name_1
                                }
                              >
                                {data?.ddl_price}
                              </ColumnAT1>
                            )}
                            {props?.tab_healthcare_service_table?.columns
                              ?.quantity?.column_visibility && (
                              <ColumnAT1
                                data-label={
                                  props?.tab_healthcare_service_table?.columns
                                    ?.quantity?.column_display_name_1
                                }
                              >
                                {data?.txt_quantity}
                              </ColumnAT1>
                            )}
                            {props?.tab_healthcare_service_table?.columns
                              ?.service_type?.column_visibility && (
                              <ColumnAT1
                                data-label={
                                  props?.tab_healthcare_service_table?.columns
                                    ?.service_type?.column_display_name_1
                                }
                              >
                                {data?.ddl_service_type}
                              </ColumnAT1>
                            )}
                            {/* {props?.tab_healthcare_service_table?.columns?.minimum_order_quantity?.column_visibility &&(
<td>{data?.txt_minimum_order_quantity}</td>)}
{props?.tab_healthcare_service_table?.columns?.minimum_booking_on?.column_visibility &&(
<td>{data?.ddl_minimum_booking_on}</td>)}
{props?.tab_healthcare_service_table?.columns?.first_booking?.column_visibility &&(
<td>{data?.txt_first_booking}</td>)} */}

                            {props?.tab_healthcare_service_table?.columns
                              ?.choose_from_time?.column_visibility && (
                              <ColumnAT1
                                data-label={
                                  props?.tab_healthcare_service_table?.columns
                                    ?.choose_from_time?.column_display_name_1
                                }
                              >
                                {data?.swt_choose_from_time === true
                                  ? "Active"
                                  : "Inactive"}
                              </ColumnAT1>
                            )}
                            {props?.tab_healthcare_service_table?.columns
                              ?.choose_to_time?.column_visibility && (
                              <ColumnAT1
                                data-label={
                                  props?.tab_healthcare_service_table?.columns
                                    ?.choose_to_time?.column_display_name_1
                                }
                              >
                                {data?.swt_choose_to_time === true
                                  ? "Active"
                                  : "Inactive"}
                              </ColumnAT1>
                            )}
                            {props?.tab_healthcare_service_table?.columns
                              ?.duration_calculate?.column_visibility && (
                              <ColumnAT1
                                data-label={
                                  props?.tab_healthcare_service_table?.columns
                                    ?.duration_calculate?.column_display_name_1
                                }
                              >
                                {data?.swt_duration_calculate === true
                                  ? "Active"
                                  : "Inactive"}
                              </ColumnAT1>
                            )}

                            {props?.tab_healthcare_service_table?.columns
                              ?.effective_from?.column_visibility && (
                              <ColumnAT1
                                data-label={
                                  props?.tab_healthcare_service_table?.columns
                                    ?.effective_from?.column_display_name_1
                                }
                              >
                                {data?.dt_effective_from
                                  ? isParseDateFormatter(
                                      data?.dt_effective_from,
                                      GlobalDateFormat()
                                    )
                                  : ""}
                              </ColumnAT1>
                            )}
                            {props?.tab_healthcare_service_table?.columns
                              ?.effective_to?.column_visibility && (
                              <ColumnAT1
                                data-label={
                                  props?.tab_healthcare_service_table?.columns
                                    ?.effective_to?.column_display_name_1
                                }
                              >
                                {data?.dt_effective_to
                                  ? isParseDateFormatter(
                                      data?.dt_effective_to,
                                      GlobalDateFormat()
                                    )
                                  : ""}
                              </ColumnAT1>
                            )}
                            {props?.tab_healthcare_service_table?.columns
                              ?.action?.column_visibility && (
                              <ColumnAT1
                                data-label={
                                  props?.tab_healthcare_service_table?.columns
                                    ?.action?.column_display_name_1
                                }
                              >
                                <Tooltip arrow title="Edit" sx={{ mx: 0.5 }}>
                                  <IconButton
                                    onClick={() => handleOnEdit(index)}
                                    variant="solid"
                                    color="neutral"
                                    sx={{
                                      minWidth: "25px",
                                      minHeight: "27px",
                                    }}
                                  >
                                    <EditIcon sx={{ ...iconSize_15px }} />
                                  </IconButton>
                                </Tooltip>
                              </ColumnAT1>
                            )}
                          </tr>
                        )
                      )}
                    </tbody>
                  </Table>
                </Sheet>
              )}
            </Box>
          </Grid>
        )}
      </Grid>
    </FormProvider>
  );
};
export default React.memo(Ems_provider_homecare_services_seg);
Ems_provider_homecare_services_seg.displayName =
  "Ems_provider_homecare_services_seg";
