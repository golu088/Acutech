/*
 * @Author: Pradum Kumar
 * @Date: 2024-05-20 11:03:33
 * @Last Modified by: Pradum Kumar
 * @Last Modified time: 2024-05-21 11:12:15
 */

//@ts-nocheck
import React, { startTransition } from "react";
import {
  Autocomplete,
  AutocompleteOption,
  Avatar,
  Box,
  Chip,
  CircularProgress,
  Divider,
  Grid,
  ListDivider,
  ListItemContent,
  ListItemDecorator,
  Option,
  Select,
  Stack,
  styled,
  Tooltip,
  Typography,
} from "@mui/joy";
import { deepOrange } from "@mui/material/colors";
import {
  colorDangerCSS,
  colorTealCss,
  inputStartDecorator1CSS,
} from "@acutech_appearance/customStyle";
import ManIcon from "@mui/icons-material/Man";
import WomanIcon from "@mui/icons-material/Woman";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import { Close, SearchOff } from "@mui/icons-material";
import { Controller, useFormContext } from "react-hook-form";
import { FormLabelAT } from "./FormLabelAT";
import { SxProps } from "@mui/joy/styles/types";
import { useQuery } from "@tanstack/react-query";
import { AxiosCore } from "@acutech_WEP/Base/baseEndPoints";
import { GetPatientQuickSearchEP } from "@acutech_WEP_GLOBAL/FDS/fds_patient_detailsWEB/fds_patient_detailsWEB";
import { createFilterOptions } from "@mui/material/Autocomplete";
import ListboxComponent from "./ListboxComponent";
import {
  GlobalDateFormat,
  GlobalDateTimeFormat,
  isParseDateFormatter,
} from "@acutech_utils/appConstants";
import AvatarAT from "./AvatarAT/AvatarAT";
import { toast } from "react-toastify";

interface IGroupingConfig {
  is_grouping?: boolean;
  group_key?: string;
  group_name_key?: string;
  option_label_key?: string;
  option_value_key?: string;
}

export interface IPatientResult {
  avtar: string;
  salutation: string;
  casualty_patient_detail_id?: number;
  gender: string;
  age: string;
  registation_no: string;
  reference_number?: string;
  reference_date?: string;
  ssn: string;
  patient_name: string;
  patient_id: number;
  patient_encounter_id: number;
  patient_bed_id?: number;
  admission_number?: string;
  admission_date?: string;
  bed_number?: string;
  opd_bill_number?: string;
  billing_header_id?: number;
  bill_status?: string;
  booking_number?: string;
  advance_booking_number?: string;
  advance_booking_id?: number;
  billing_date?: string;
  booking_id?: number;
}

export interface IRegistrationSearchReasult {
  patient_details?: IPatientResult | null;
  search_flag: string | null;
}

interface AutocompleteProps<TOptionType> {
  optionList?: TOptionType[];
  name: string;
  ApiPath?: string;
  apiFn?;
  sx?: SxProps;
  label?: string;
  endDecorator?: React.ReactNode;
  disabled?: boolean;
  inputVal?: string;
  Flag?: string;
  suggestionData?: boolean;
  onInputChange?;
  startdisabled?: boolean;
  show_opd_bill_no_option?: boolean;
  show_all_option?: boolean;
  showmsg?: string;
  show_booking_no_option?: boolean;
  top?: number;
  groupingConfig?: IGroupingConfig;
  onChange?: (value: TOptionType | null, fieldValue?: any) => void;
  show_adv_booking_no_option?: boolean;
  show_uhid_option?: boolean;
  show_opd_bill_no_credit?: boolean;
  show_credit?: boolean
  show_casualty?: boolaen
  jsonFilter?: string;
}
const filterOptions = createFilterOptions({
  matchFrom: "any",
  stringify: (option) => JSON.stringify(option),
});

const GroupItems = styled("ul")({});

const PatientOptionContent = React.memo(
  ({ option, Flag, show_booking_no_option, show_adv_booking_no_option }) => (
    <Box
      sx={{
        display: "contents",
      }}
    >
      {Flag === "SUPPLIER" ? (
        <ListItemContent>
          <Typography
            level="title-sm"
            fontWeight="lg"
            color="primary"
          >
            {option.supplier_name}
          </Typography>

          <Stack
            direction="row"
            spacing={0.75}
            alignItems="center"
            sx={{ mt: 0.25 }}
          >
            {option.supplier_number && (
              <Tooltip arrow title={"Supplier No."}>
                <Typography
                  level="body-xs"
                  color="primary"
                  sx={{
                    ...colorDangerCSS,
                    fontWeight: "bold",
                    marginLeft: "2px",
                    fontSize: "11px",
                  }}
                >
                  {option.supplier_number}
                </Typography>
              </Tooltip>
            )}

            <Typography level="body-xs" color="neutral">
              |
            </Typography>

            <Typography level="body-xs" color="neutral">
              {option.supplier_location_name}
            </Typography>
          </Stack>
        </ListItemContent>
      ) : (
        <>
          <ListItemDecorator>
            <AvatarAT
              value={option.avtar}
              flag="MONEYRECEIPT"
              reference_id={option?.reference_date}
              uniqueKey={option?.reference_number}
              size={"xs"}
            ></AvatarAT>
          </ListItemDecorator>
          <ListItemContent sx={{ fontSize: "sm" }}>
            <Typography
              level="title-sm"
              sx={{ ...colorTealCss, whiteSpace: "nowrap" }}
              color="primary"
            >
              {option.salutation} {option.patient_name}
              {option.registation_no && (
                <Tooltip arrow title={"Registration No."}>
                  <Typography
                    level="body-xs"
                    color="primary"
                    sx={{
                      ...colorDangerCSS,
                      fontWeight: "bold",
                      marginLeft: "2px",
                      fontSize: "11px",
                    }}
                  >
                    | {option.registation_no}
                  </Typography>
                </Tooltip>
              )}
            </Typography>
            <Stack sx={{ display: "flex", flexDirection: "row" }}>
              <Stack sx={{ display: "flex", flexDirection: "row" }}>
                {option.reference_number && option.reference_date ? (
                  <>
                    {option.reference_number && (
                      <Tooltip arrow title={"Reference No"}>
                        <Typography
                          level="body-xs"
                          color="primary"
                          sx={{
                            ...colorDangerCSS,
                            fontWeight: "bold",
                            marginLeft: "2px",
                            fontSize: "10px",
                          }}
                        >
                          {option.reference_number}
                        </Typography>
                      </Tooltip>
                    )}
                    {option.reference_date && (
                      <Tooltip arrow title={"Reference Date"}>
                        <Typography
                          level="body-sm"
                          color="primary"
                          sx={{
                            fontWeight: "bold",
                            marginLeft: "2px",
                            fontSize: "10px",
                          }}
                        >
                          |{" "}
                          {isParseDateFormatter(
                            option.reference_date,
                            GlobalDateTimeFormat(),
                          )}
                        </Typography>
                      </Tooltip>
                    )}{" "}
                  </>
                ) : show_booking_no_option === true ? (
                  <>
                    <Tooltip arrow title={"Gender"}>
                      <Typography
                        startDecorator={
                          option.gender == "Male" ? (
                            <ManIcon
                              sx={{
                                fontSize: "12px",
                              }}
                            />
                          ) : (
                            <WomanIcon
                              sx={{
                                fontSize: "12px",
                              }}
                            ></WomanIcon>
                          )
                        }
                        sx={{ fontSize: "10px" }}
                        color="primary"
                      >
                        {option.gender} |
                      </Typography>
                    </Tooltip>

                    <Tooltip arrow title={"Age"}>
                      <Typography
                        sx={{ fontSize: "10px" }}
                        startDecorator={
                          <CalendarMonthIcon
                            sx={{
                              fontSize: "12px",
                            }}
                          />
                        }
                        level="body-sm"
                        color="primary"
                      >
                        {option.age} |
                      </Typography>
                    </Tooltip>

                    {option.booking_number && (
                      <Tooltip arrow title={"Booking No"}>
                        <Typography
                          level="body-xs"
                          color="primary"
                          sx={{
                            fontWeight: "bold",
                            marginLeft: "4px",
                            fontSize: "10px",
                          }}
                        >
                          {option.booking_number}
                        </Typography>
                      </Tooltip>
                    )}
                  </>
                ) : Flag === "OPD_BILL_NUMBER" ? (
                  <>
                    <Tooltip arrow title={"Gender"}>
                      <Typography
                        startDecorator={
                          option.gender == "Male" ? (
                            <ManIcon
                              sx={{
                                fontSize: "12px",
                              }}
                            />
                          ) : (
                            <WomanIcon
                              sx={{
                                fontSize: "12px",
                              }}
                            ></WomanIcon>
                          )
                        }
                        sx={{ fontSize: "10px" }}
                        color="primary"
                      >
                        {option.gender} |
                      </Typography>
                    </Tooltip>

                    <Tooltip arrow title={"Age"}>
                      <Typography
                        sx={{ fontSize: "10px" }}
                        startDecorator={
                          <CalendarMonthIcon
                            sx={{
                              fontSize: "12px",
                            }}
                          />
                        }
                        level="body-sm"
                        color="primary"
                      >
                        {option.age} |
                      </Typography>
                    </Tooltip>

                    {option.opd_bill_number && (
                      <Tooltip arrow title={"Billing No."}>
                        <Typography
                          level="body-xs"
                          color="primary"
                          sx={{
                            fontWeight: "bold",
                            marginLeft: "4px",
                            fontSize: "10px",
                          }}
                        >
                          {option.opd_bill_number}
                        </Typography>
                      </Tooltip>
                    )}
                  </>
                ) : (
                  <>
                    <Tooltip arrow title={"Gender"}>
                      <Typography
                        startDecorator={
                          option.gender == "Male" ? (
                            <ManIcon
                              sx={{
                                fontSize: "12px",
                              }}
                            />
                          ) : (
                            <WomanIcon
                              sx={{
                                fontSize: "12px",
                              }}
                            ></WomanIcon>
                          )
                        }
                        sx={{ fontSize: "10px" }}
                        color="primary"
                      >
                        {option.gender} |
                      </Typography>
                    </Tooltip>

                    <Tooltip arrow title={"Age"}>
                      <Typography
                        sx={{ fontSize: "10px" }}
                        startDecorator={
                          <CalendarMonthIcon
                            sx={{
                              fontSize: "12px",
                            }}
                          />
                        }
                        level="body-sm"
                        color="primary"
                      >
                        {option.age}
                      </Typography>
                    </Tooltip>

                    {option.advance_booking_number && (
                      <Tooltip arrow title={"Advance Booking Number"}>
                        <Typography
                          level="body-xs"
                          color="primary"
                          sx={{
                            fontWeight: "bold",
                            marginLeft: "4px",
                            fontSize: "10px",
                          }}
                        >
                          {option.advance_booking_number}
                        </Typography>
                      </Tooltip>
                    )}
                  </>
                )}
              </Stack>

              {option.admission_number && option.admission_number !== "" && (
                <Tooltip arrow title={"Addmission #"}>
                  <Typography
                    level="body-sm"
                    color="primary"
                    sx={{ fontSize: "10px", marginLeft: "4px" }}
                  >
                    | {option.admission_number}
                  </Typography>
                </Tooltip>
              )}


            </Stack>
          </ListItemContent>
          {/* <ListDivider inset="gutter" /> */}
        </>
      )}
    </Box>
  ),
);

// Style for hover-based background change (replaces JS hover state)
const optionEvenStyle = {
  boxSizing: "border-box" as const,
  alignItems: "center",
  display: "flex",
  width: "100%",
  maxWidth: "100%",
  paddingLeft: "0.5rem",
  paddingRight: "0.75rem",
  // backgroundColor: "#ECFAFE",
  // "&:hover": {
  //   background: "var(--Highlighter-Hover-Active-Background)",
  // },
  transition: "background-color 0.15s ease",
};

const optionOddStyle = {
  boxSizing: "border-box" as const,
  alignItems: "center",
  display: "flex",
  width: "100%",
  maxWidth: "100%",
  paddingLeft: "0.5rem",
  paddingRight: "0.75rem",
  // backgroundColor: "transparent",
  // "&:hover": {
  //   background: "var(--Highlighter-Hover-Active-Background)",
  // },
  transition: "background-color 0.15s ease",
};

const PatientSearchRF = <TOptionType extends unknown>({
  optionList,
  name,
  ApiPath,
  apiFn,
  sx,
  label,
  endDecorator,
  disabled,
  inputVal,
  Flag,
  showmsg = "Number",
  onInputChange,
  startdisabled = false,
  suggestionData = true,
  show_all_option = true,
  show_opd_bill_no_option = false,
  show_booking_no_option = false,
  top = 5,
  groupingConfig,
  onChange,
  show_adv_booking_no_option = false,
  show_uhid_option = true,
  show_opd_bill_no_credit = false,
  show_credit = false,
  show_casualty = false,
  jsonFilter,
}: AutocompleteProps<TOptionType>) => {
  const { control } = useFormContext();

  const [value, setValue] = React.useState<TOptionType | null>(null);
  const [inputValue, setInputValue] = React.useState("");
  const [isTyped, setIsTyped] = React.useState(false);

  const [loading, setLoading] = React.useState<boolean>(false);

  const [flag, setFlag] = React.useState<string>("all");
  console.log("flag===1", flag, Flag);
  const {
    isLoading: ispatientListLoading,
    error: error,
    data: suggested_patientList,
    isFetching: isFetching,
    isError: isError,
  } = useQuery({
    queryKey: ["PatientDetailsRF", flag, jsonFilter],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let res = await GetPatientQuickSearchEP(
        "SUGGEST",
        flag ?? Flag,
        0,
        "",
        "",
        0,
        top,
        "",
        true, 1, 5,
        jsonFilter ?? "",
      );
      if (res?.data) {
        return res.data;
      } else {
        return [];
      }
    },
  });
  // const [options, setOptions] = React.useState<TOptionType[]>(
  //   suggested_patientList
  // );
  const [options, setOptions] = React.useState<TOptionType[]>(
    suggestionData ? suggested_patientList : [],
  );

  console.log("suggested_patientList-options", suggested_patientList);
  React.useEffect(() => {
    setLoading(isFetching);
  }, [isFetching]);

  React.useEffect(() => {
    if (inputVal) {
      setInputValue(inputVal);
    }
  }, [inputVal]);

  React.useEffect(() => {
    let active = true;

    if (apiFn) {
      console.log("ApiPath", apiFn());
      ApiPath = apiFn();
    }

    if (ApiPath) {
      // if (inputValue === "") {
      //   setOptions(value ? [value] : suggested_patientList);
      //   return undefined;
      // }
      if (inputValue === "") {
        if (suggestionData) {
          setOptions(
            value ? [value, ...suggested_patientList] : suggested_patientList,
          );
        } else {
          setOptions(value ? [value] : []);
        }
        return undefined;
      }

      setLoading(true);
      let mt = ApiPath + "&top=25";
      let inputKey = "search_key";
      const flagKey = "flag";
      if (mt.includes("?")) {
        mt =
          mt + "&" + inputKey + `=${inputValue}` + "&" + flagKey + `=${flag}`;
      } else {
        mt =
          mt + "?" + inputKey + `=${inputValue}` + "&" + flagKey + `=${flag}`;
      }

      AxiosCore.get(mt).then(function (results) {
        if (active) {
          let newOptions: readonly TOptionType[] = [];

          if (value) {
            newOptions = [value];
          }

          if (results?.data && results?.data?.data) {
            if (typeof results?.data?.data === "string") {
              let vJsonData = JSON.parse(results?.data?.data);
              newOptions = [...newOptions, ...vJsonData];
            } else if (typeof results?.data?.data !== "string") {
              newOptions = [...newOptions, ...results?.data?.data];
            } else {
              newOptions = [...newOptions, ...results?.data];
            }
          } else if (results?.data) {
            newOptions = [...newOptions, ...results?.data];
          }
          console.log("newOptions....", newOptions);
          setOptions(newOptions);
          setLoading(false);
        }
      });
    }
    return () => {
      active = false;
    };
  }, [value, ApiPath, inputValue]);

  React.useEffect(() => {
    if (suggestionData && suggested_patientList) {
      setOptions(suggested_patientList);
    }
  }, [suggested_patientList, suggestionData]);

  const handleValidateAndSelect = (field, showmsg) => {
    // debugger;
    const typed = (inputValue ?? "").trim();
    if (!typed) return;

    const searchType = field.value?.search_flag || "all";

    const vOption = [
      ...(options ?? []),
      ...(suggested_patientList ?? []),
    ];

    let exact: any[] = [];
    // debugger;

    if (searchType === "all") {
      exact = vOption.filter(
        (o) =>
          String(o.registation_no ?? "") === typed ||
          String(o.admission_number ?? "") === typed ||
          String(o.opd_bill_number ?? "") === typed ||
          String(o.booking_number ?? "") === typed ||
          String(o.advance_booking_number ?? "") === typed ||
          String(o.reference_number ?? "") === typed ||
          String(o.supplier_number ?? "") === typed,
      );
    }

    if (searchType === "registration") {
      exact = vOption.filter(
        (o) => String(o.registation_no ?? "") === typed,
      );
    }

    if (searchType === "admission") {
      exact = vOption.filter(
        (o) => String(o.admission_number || o.reference_number ?? "") === typed,
      );
    }

    if (searchType === "OPD_BILL_NUMBER") {
      exact = vOption.filter(
        (o) => String(o.opd_bill_number || o.reference_number ?? "") === typed,
      );
    }
    if (searchType === "FOR_CASUALTY") {
      exact = vOption.filter(
        (o) => String(o.reference_number ?? "") === typed,
      );
    }

    if (searchType === "BOOKING_NUMBER") {
      exact = vOption.filter(
        (o) =>
          String(o.booking_number ?? "") === typed ||
          String(o.opd_bill_number ?? "") === typed,
      );
    }

    if (searchType === "ADV_BOOKING") {
      exact = vOption.filter(
        (o) => String(o.advance_booking_number ?? "") === typed,
      );
    }
    if (searchType === "OPD_BILL_NUMBER_CREDIT") {
      exact = vOption.filter(
        (o) => String(o.reference_number ?? "") === typed,
      );
    }
    if (searchType === "FOR_OPD_MEMO") {
      exact = vOption.filter(
        (o) => String(o.reference_number ?? "") === typed,
      );
    }
    if (searchType === "SUPPLIER" || flag === "SUPPLIER") {
      exact = vOption.filter(
        (o) => String(o.supplier_number ?? "") === typed,
      );
    }

    const isAdmission = vOption.some(
      (o) => String(o.admission_number ?? "") === typed,
    );

    const isRegistration = vOption.some(
      (o) => String(o.registation_no ?? "") === typed,
    );

    const isBill = vOption.some(
      (o) =>
        String(o.opd_bill_number ?? "") === typed ||
        String(o.reference_number ?? "") === typed,
    );
    let errorMsg = "Invalid value";

    if (searchType === "all") {
      errorMsg = `Invalid ${showmsg}`;
    } else {
      errorMsg =
        searchType === "admission"
          ? "Invalid admission number"
          : searchType === "registration"
            ? "Invalid registration number"
            : searchType === "OPD_BILL_NUMBER"
              ? "Invalid bill number"
              : searchType === "BOOKING_NUMBER"
                ? "Invalid booking number or opd billing number"
                : searchType === "ADV_BOOKING"
                  ? "Invalid advance booking number"
                  : searchType === "OPD_BILL_NUMBER_CREDIT"
                    ? "Invalid bill number"
                    : searchType === "FOR_OPD_MEMO"
                      ? "Invalid memo number"
                      : "Invalid registration / admission / bill number";
    }
    if (exact.length === 0) {
      toast.error(errorMsg);
      return;
    }

    // if (exact.length > 1) {
    //   toast.error("Multiple records found");
    //   return;
    // }

    const match = exact[0];

    field.onChange({
      ...field.value,
      patient_details: match,
      search_flag: searchType,
    });

    // setInputValue(getOptionLabel(match));

    if (ApiPath) {
      setOptions((prev) =>
        prev.some((p) => p.id === match.id) ? prev : [match, ...prev],
      );
      setValue(match);
    }
  };

  return (
    <Controller
      render={({ field }) => {
        const searchFlag = field?.value?.search_flag;
        if (searchFlag !== flag) {
          setFlag(searchFlag ?? "all");

        }
        return (
          <React.Fragment>
            <FormLabelAT>{label}</FormLabelAT>
            <Autocomplete
              size="sm"
              disableListWrap
              options={options ? options : []}
              sx={{ padding: 0, paddingRight: "10px", ...sx }}
              disableListWrap={!groupingConfig?.is_grouping}
              groupBy={
                groupingConfig?.is_grouping
                  ? (option: any) => {
                    const groupName =
                      option?.[
                      groupingConfig?.group_name_key ?? ""
                      ];

                    const fallbackGroup =
                      option?.[
                      groupingConfig?.group_key ?? ""
                      ];

                    return String(
                      groupName ?? fallbackGroup ?? "Others",
                    );
                  }
                  : undefined
              }
              renderGroup={(params: AutocompleteRenderGroupParams) => {
                return (
                  <li key={params.key}>
                    <Typography
                      level="title-sm"
                      variant="soft"
                      sx={{
                        position: "sticky",
                        top: "-1px",
                        padding: "4px 10px",
                        color: "var(--Main-Header-Background)",
                        fontWeight: "bold",
                        fontSize: "13px",
                        textTransform: "capitalize",
                        zIndex: 1,
                      }}
                    >
                      {params?.group}
                    </Typography>

                    <GroupItems>{params?.children}</GroupItems>
                  </li>
                );
              }}
              onBlur={() => {
                handleValidateAndSelect(field, showmsg);
              }}
              slotProps={{
                listbox: {
                  sx: {
                    width: "fit-content !important",
                    maxWidth: "100% !important",
                    pl: 0.5,
                    pr: 0.75,
                    "& li": {
                      paddingTop: "0px !important",
                      paddingBottom: "0px !important",
                      minHeight: "20px !important",
                    },
                  },
                  item_size: groupingConfig?.is_grouping ? undefined : 35,
                },
                input: {
                  ref: field.ref,
                },
              }}
              slots={
                groupingConfig?.is_grouping || (inputValue?.length > 0 && !options?.length && !loading)
                  ? undefined
                  : {
                    listbox: ListboxComponent,
                  }
              }
              getOptionLabel={(option: IPatientResult) => {
                if (typeof option === "string") return option;

                const searchFlag = field?.value?.search_flag;

                if (
                  Flag === "FOR_OPD_RECEIPT" ||
                  Flag === "FOR_IPD_RECEIPT" ||
                  Flag === "FOR_OPD_RETURN" ||
                  Flag === "FOR_IPD_RETURN" ||
                  Flag === "FOR_OPD_MEMO" ||
                  Flag === "FOR_CASUALTY" || Flag === "OPD_BILL_NUMBER_CREDIT"
                ) {
                  return option.reference_number;
                } else if (searchFlag === "admission") {
                  return option.admission_number ?? "";
                } else if (searchFlag === "OPD_BILL_NUMBER") {
                  return option.opd_bill_number ?? "";
                } else if (searchFlag === "BOOKING_NUMBER") {
                  return option.booking_number ?? "";
                } else if (searchFlag === "ADV_BOOKING") {
                  return option.advance_booking_number ?? "";
                } else if (searchFlag === "SUPPLIER" || Flag === "SUPPLIER") {
                  return option.supplier_number ?? "";
                } else {
                  return option.registation_no ?? "";
                }
              }}
              loading={loading}
              noOptionsText={
                <Box
                  sx={{
                    display: "flex",
                    minHeight: "40px",
                    alignItems: "center",
                  }}
                >
                  <ListItemDecorator>
                    <SearchOff
                      sx={{
                        fontSize: "20px",
                        color: "neutral.400",
                      }}
                    />
                  </ListItemDecorator>
                  <ListItemContent sx={{ fontSize: "sm" }}>
                    <Typography
                      level="title-sm"
                      fontWeight="bold"
                      color="danger"
                    >
                      No Data Found
                    </Typography>
                    <Typography
                      level="body-xs"
                      color="danger"
                    >
                      No records match your search criteria.
                    </Typography>
                  </ListItemContent>
                </Box>
              }
              filterOptions={filterOptions}
              endDecorator={
                loading ? (
                  <CircularProgress size="sm" sx={{
                    bgcolor: 'background.surface',

                    "--CircularProgress-percent": "25",
                    "--CircularProgress-size": "15px",
                    "--_progress-thickness": "2px"

                  }

                  } />
                ) : endDecorator
              }
              disabled={disabled}
              onChange={(event: any, newValue: TOptionType | null) => {
                const searchFlag = field?.value?.search_flag;
                const patientInput =
                  typeof newValue === "string"
                    ? newValue
                    : newValue?.registation_no ?? "";

                const isOnlyNumbers = /^[0-9]+$/.test(patientInput);
                const isOnlyLetters = /^[a-zA-Z]+$/.test(patientInput);

                if (ApiPath) {
                  setOptions(newValue ? [newValue, ...options] : options);
                  setValue(newValue);
                }

                field.onChange({
                  ...field?.value,
                  patient_details: newValue,
                  search_flag: searchFlag,
                });

                onChange?.(newValue, {
                  ...field?.value,
                  patient_details: newValue,
                  search_flag: searchFlag,
                });
              }}
              onInputChange={(event, newInputValue) => {
                const searchFlag = field?.value?.search_flag;
                const isOnlyNumbers = /^[0-9]+$/.test(newInputValue);
                const isOnlyLetters = /^[a-zA-Z]+$/.test(newInputValue);

                if (onInputChange) {
                  onInputChange(event, newInputValue);
                } else {
                  setInputValue(newInputValue);

                  if (newInputValue && newInputValue?.length > 0) {
                    setIsTyped(true);
                  } else {
                    setIsTyped(false);
                  }
                }
              }}
              inputValue={inputVal ?? undefined}
              renderOption={(propsss, option, { index }) => {


                if (groupingConfig?.is_grouping === true) {
                  const optionLabel =
                    option?.[
                    groupingConfig?.option_label_key ?? ""
                    ];

                  const optionValue =
                    option?.[
                    groupingConfig?.option_value_key ?? ""
                    ];

                  return (
                    <AutocompleteOption
                      {...propsss}
                      key={
                        optionValue ?? propsss["data-option-index"]
                      }

                    >
                      <PatientOptionContent
                        option={option}
                        Flag={Flag}
                        show_booking_no_option={show_booking_no_option}
                        show_adv_booking_no_option={show_adv_booking_no_option}
                      />
                    </AutocompleteOption>
                  );
                }

                const isEven =
                  Number(propsss["data-option-index"]) % 2 === 0;

                const mergedStyle = {
                  ...(isEven ? optionEvenStyle : optionOddStyle),

                };

                const props: IVirtualProps = {
                  options: option,
                  style: mergedStyle,
                  props: propsss,
                  renderOption: (
                    <PatientOptionContent
                      option={option}
                      Flag={Flag}
                      show_booking_no_option={show_booking_no_option}
                      show_adv_booking_no_option={show_adv_booking_no_option}
                    />
                  ),
                };
                return props as unknown as React.ReactNode;
              }}
              value={field?.value?.patient_details}
              startDecorator={
                flag !== "ABHA" && (
                  <Select
                    tabIndex={-1}
                    variant="soft"
                    sx={inputStartDecorator1CSS}
                    size="sm"
                    value={field?.value?.search_flag}
                    onChange={(e, value) => {
                      startTransition(() => {
                        setFlag(value ?? "all");

                        field.onChange({
                          ...field?.value,
                          patient_details: field?.value?.patient_details,
                          search_flag: value ? value : "all",
                        });
                      })


                    }}
                    disabled={startdisabled}
                  >
                    {show_all_option === true && (
                      <Option value={"all"}>All</Option>
                    )}
                    {show_uhid_option === true && (
                      <Option value={"registration"}>UHID</Option>
                    )}
                    <Option value={"admission"}>Admission</Option>
                    {show_opd_bill_no_option === true && (
                      <Option value={"OPD_BILL_NUMBER"}>Bill No.</Option>
                    )}
                    {show_booking_no_option === true && (
                      <Option value={"BOOKING_NUMBER"}>Booking</Option>
                    )}
                    {show_adv_booking_no_option === true && (
                      <Option value={"ADV_BOOKING"}>Adv. Booking</Option>
                    )}
                    {show_opd_bill_no_credit === true && (
                      <Option value={"OPD_BILL_NUMBER_CREDIT"}>Bill No.</Option>
                    )}
                    {show_credit === true && (
                      <Option value={"FOR_OPD_MEMO"}>Credit No.</Option>
                    )}
                    {show_casualty === true && (
                      <Option value={"FOR_CASUALTY"}>Casualty No.</Option>
                    )}
                  </Select>
                )
              }
              defaultValue={null}
            ></Autocomplete>
          </React.Fragment >
        )
      }}
      onChange={([, data]) => data}
      name={name}
      control={control}
    />
  );
};

export default React.memo(PatientSearchRF);
PatientSearchRF.displayName = "PatientSearchRF";