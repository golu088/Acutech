"use client";
import * as React from "react";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import InputRF from "@acutech_lib/InputRF";
import { Button, Grid, IconButton, Option, Stack, Typography } from "@mui/joy";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import { toast } from "react-toastify";
import { vsCheckDate, vsCheckSelect } from "@acutech_utils/validationSchema";
import { v4 as uuidv4 } from "uuid";
import { isValid, subDays } from "date-fns";
import ClearAllIcon from "@mui/icons-material/ClearAll";
import SearchIcon from "@mui/icons-material/Search";
import { SxProps } from "@mui/joy/styles/types";
import {
  IGetPatientCountForResearchEP,
  IReFilterColDetails,
  IReSearchFilterDefaultValue,
} from "./Iemr_patient_research_entry";
import ActionContainer from "@acutech_CONTAINTER/ActionContainer";
import { useQuery } from "@tanstack/react-query";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import { IQuickCode } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/Isym_quick_codesWEB";
import ButtonContainer, {
  buttonCodes,
} from "@acutech_CONTAINTER/ButtonContainer";
import SelectRF from "@acutech_lib/SelectRF";
import { AnimatePresence, motion } from "framer-motion";

const buttonSx: SxProps = {
  minHeight: "24.8px",
  height: "24.8px",
};

const commonSx: SxProps = {
  display: "flex",
  alignItems: "center",
};

interface ICustomLabel {
  label: string;
  value: number | string;
}

const CustomLabel = React.memo(({ label, value }: ICustomLabel) => {
  return (
    <Stack
      direction={"row"}
      sx={{
        columnGap: "5px",
        flexGrow: 1,
      }}
    >
      <Typography
        sx={{
          fontSize: "12px",
          fontWeight: "bold",
          alignSelf: "flex-end",
        }}
      >
        {label} {" : "}
      </Typography>

      <Typography
        sx={{
          fontSize: "12px",
          fontWeight: "bold",
          color: "red",
          alignSelf: "flex-end",
        }}
      >
        {value}
      </Typography>
    </Stack>
  );
});

const defaultValue: IReSearchFilterDefaultValue = {
  tbl_btn_date_range: "",
  txt_search_key: "",
  uid: "",
  dt_from_date: null,
  dt_to_date: null,
  dt_entry_date: new Date(),
};
interface IProps {
  onHandleFilterBn: (data: IReSearchFilterDefaultValue) => void;
  isLoading: boolean;
  clearAll?: () => void;
  isSaving: boolean;
  onHandleSubmit?: () => void;
  columns?: IReFilterColDetails | undefined;
  selectedCount: number;
  totalRows: number;
  countDetails: IGetPatientCountForResearchEP;
}

const Emr_patient_research_entry_filter = ({
  onHandleFilterBn,
  isLoading,
  clearAll,
  isSaving = false,
  onHandleSubmit,
  columns,
  selectedCount = 0,
  totalRows = 0,
  countDetails,
}: IProps) => {
  const formMethods = useForm<IReSearchFilterDefaultValue>({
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

  const daterRangeWatch = watch("tbl_btn_date_range");
  const entryDateWatch = watch("dt_entry_date");
  const toDateWatch = watch("dt_to_date");
  const [dateProps, setDateProps] = React.useState({
    maxdate: new Date(),
  });
  const { isLoading: isdateRangeLoading, data: dateRange } = useQuery<
    IQuickCode[]
  >({
    queryKey: ["EMR_RESEARCH_DATE_RANGE", "REASEARCH"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const res = await GetQuickCodesEP("EMR_RESEARCH_DATE_RANGE", true, 5, 1);
      return res?.data;
    },
  });

  const onHandleFilterClick = async () => {
    await handleSubmit(
      (param: IReSearchFilterDefaultValue) => {
        if (!param?.tbl_btn_date_range || param?.tbl_btn_date_range === "") {
          toast.error("Please Select Date Range");
          return;
        }

        onHandleFilterBn &&
          onHandleFilterBn({
            ...param,
            uid: uuidv4(),
          });
      },
      (param: FieldErrors<IReSearchFilterDefaultValue>) => {
        const fieldError = (Object.keys(
          param
        )[0] as unknown) as IReSearchFilterDefaultValue;
        const eProperty = (fieldError as unknown) as keyof FieldErrors<
          IReSearchFilterDefaultValue
        >;
        toast.error(param[eProperty]?.message);
      }
    )();
  };

  const fClearAll = () => {
    reset({ ...defaultValue });
    clearAll && clearAll();
    onHandleFilterBn({
      ...defaultValue,
      uid: uuidv4(),
    });
  };

  React.useEffect(() => {
    if (daterRangeWatch) {
     // const today = new Date();
      const [beforeDollar, afterDollar] = daterRangeWatch
        ?.split("$")
        .map(Number);

      const toDate = subDays(entryDateWatch, afterDollar);
      const fromDate = subDays(toDate, beforeDollar );//Remove -1

      if (isValid(fromDate) && isValid(toDate)) {
        setValue("dt_from_date", fromDate ?? null);
        setValue("dt_to_date", toDate ?? null);
      } else {
        setFromAndToDate();
      }
    }
  }, [daterRangeWatch,entryDateWatch]);

  React.useEffect(() => {
    if (entryDateWatch && daterRangeWatch === "CUSTOM") {
      setFromAndToDate();
    }
  }, [entryDateWatch]);

  const setFromAndToDate = () => {
    const toDate = subDays(entryDateWatch, 1);
    if (isValid(toDate)) {
      setDateProps((prev) => ({ ...prev, maxdate: toDate }));
      setValue("dt_from_date", toDate ?? null);
      setValue("dt_to_date", toDate ?? null);
    } else {
      setValue("dt_from_date", null);
      setValue("dt_to_date", null);
    }
  };

  const handleOnSubheaderButtonClick = async (
    flag: buttonCodes,
    value: string
  ) => {
    if (flag === "SAVE") {
      onHandleSubmit && onHandleSubmit();
    }
  };
  return (
    <FormProvider {...formMethods}>
      <ActionContainer>
        <Grid container sx={containerSpacing2CSS} xs={12}>
          {columns?.lbl_entry_date?.column_visibility && (
            <Grid
              xs={6}
              sm={2.5}
              md={2.5}
              lg={1.5}
              order={columns?.lbl_entry_date?.column_sequence_no}
            >
              <DatePickerRF
                name="dt_entry_date"
                label={columns?.lbl_entry_date?.column_display_name_1}
                rules={{ ...vsCheckDate("From Date") }}
                maxDate={new Date()}
              ></DatePickerRF>
            </Grid>
          )}

          {columns?.tbl_btn_date_range?.column_visibility && (
            <Grid
              xs={6}
              sm={2.3}
              md={1.8}
              lg={1.3}
              order={columns?.tbl_btn_date_range?.column_sequence_no}
            >
              <SelectRF
                name="tbl_btn_date_range"
                label={columns?.tbl_btn_date_range?.column_display_name_1}
                rules={{ ...vsCheckSelect("Date Range") }}
              >
                <Option value="" disabled hidden>
                  --Select--
                </Option>
                {dateRange &&
                  dateRange?.map((x: IQuickCode) => {
                    return (
                      <Option key={x?.quick_code_value_id} value={x?.value}>
                        {x?.description}
                      </Option>
                    );
                  })}
              </SelectRF>
            </Grid>
          )}

          {columns?.dt_from_date?.column_visibility && (
            <Grid
              xs={6}
              sm={2.5}
              md={2.5}
              lg={1.5}
              order={columns?.dt_from_date?.column_sequence_no}
            >
              <DatePickerRF
                name="dt_from_date"
                label={columns?.dt_from_date?.column_display_name_1}
                rules={{ ...vsCheckDate("From Date") }}
                disabled={daterRangeWatch !== "CUSTOM"}
                maxDate={toDateWatch}
              ></DatePickerRF>
            </Grid>
          )}

          {columns?.dt_to_date?.column_visibility && (
            <Grid
              xs={6}
              sm={2.5}
              md={2.5}
              lg={1.5}
              order={columns?.dt_to_date?.column_sequence_no}
            >
              <DatePickerRF
                name="dt_to_date"
                label={columns?.dt_to_date?.column_display_name_1}
                rules={{ ...vsCheckDate("To Date") }}
                disabled={daterRangeWatch !== "CUSTOM"}
                maxDate={dateProps?.maxdate}
              ></DatePickerRF>
            </Grid>
          )}

          {columns?.txt_search_key?.column_visibility && (
            <Grid
              xs={12}
              sm={2.5}
              md={2.5}
              lg={2}
              order={columns?.txt_search_key?.column_sequence_no}
            >
              <InputRF
                name="txt_search_key"
                label={columns?.txt_search_key?.column_display_name_1}
              ></InputRF>
            </Grid>
          )}

          <Grid
            xs={12}
            sm={3}
            md={6}
            lg={1.8}
            sx={{
              display: "flex",
              justifyContent: { xs: "center" },
            }}
            order={columns?.btn_search?.column_sequence_no}
          >
            <Stack
              spacing={{ xs: 5, sm: 2 }}
              direction={"row"}
              sx={{
                justifyContent: { xs: "center", sm: "left" },
                alignItems: "flex-end",
              }}
            >
              {columns?.btn_search?.column_visibility && (
                <Button
                  title="Search"
                  size="sm"
                  color="primary"
                  startDecorator={<SearchIcon></SearchIcon>}
                  sx={{
                    ...buttonSx,
                    order: columns?.btn_search?.column_sequence_no,
                  }}
                  loading={isLoading ?? false}
                  onClick={onHandleFilterClick}
                >
                  {columns?.btn_search?.column_display_name_1}
                </Button>
              )}

              {columns?.btn_clear_all?.column_visibility && (
                <IconButton
                  title="Clear All"
                  variant="soft"
                  color="danger"
                  sx={{
                    ...buttonSx,
                    order: columns?.btn_clear_all?.column_sequence_no,
                  }}
                  onClick={fClearAll}
                >
                  <ClearAllIcon></ClearAllIcon>
                </IconButton>
              )}
            </Stack>
          </Grid>

          <Grid
            xs={12}
            sm={2.4}
            md={6}
            lg={2.3}
            sx={{
              display: "flex",
              alignItems: "flex-end",
              marginTop: { xs: "20px", sm: "0px" },
            }}
            order={1000}
          >
            <ButtonContainer
              P_ButtonSet={{
                isNewVisible: false,
                isSaveVisible: true,
                isSaveLoading: isSaving,
              }}
              handleOnSubheaderButtonClick={handleOnSubheaderButtonClick}
            ></ButtonContainer>
          </Grid>

          <Grid
            xs={12}
            container
            sx={{
              ...containerSpacing2CSS,
              display: "flex",
              order: 9999,
            }}
          >
            {columns?.lbl_row_count?.column_visibility && (
              <Grid
                xs={6}
                sm={2}
                md={1.5}
                lg={1}
                sx={commonSx}
                order={columns?.lbl_row_count?.column_sequence_no}
              >
                <CustomLabel
                  label={columns?.lbl_row_count?.column_display_name_1}
                  value={totalRows ?? 0}
                ></CustomLabel>
              </Grid>
            )}

            {columns?.lbl_selected_count?.column_visibility && (
              <Grid
                xs={6}
                sm={2}
                md={2.5}
                lg={1.6}
                sx={commonSx}
                order={columns?.lbl_selected_count?.column_sequence_no}
              >
                <CustomLabel
                  label={columns?.lbl_selected_count?.column_display_name_1}
                  value={selectedCount ?? 0}
                ></CustomLabel>
              </Grid>
            )}

            {columns?.lbl_normal_count?.column_visibility && (
              <Grid
                xs={12}
                md={3}
                lg={2}
                sx={commonSx}
                order={columns?.lbl_normal_count?.column_sequence_no}
              >
                <CustomLabel
                  label={columns?.lbl_normal_count?.column_display_name_1}
                  value={countDetails?.normal_count ?? 0}
                ></CustomLabel>
              </Grid>
            )}

            {columns?.lbl_re_count?.column_visibility && (
              <Grid
                xs={6}
                md={2}
                sx={commonSx}
                order={columns?.lbl_re_count?.column_sequence_no}
              >
                <CustomLabel
                  label={columns?.lbl_re_count?.column_display_name_1}
                  value={countDetails?.re_count ?? 0}
                ></CustomLabel>
              </Grid>
            )}

            {columns?.lbl_total_count?.column_visibility && (
              <Grid
                xs={6}
                md={2}
                sx={commonSx}
                order={columns?.lbl_total_count?.column_sequence_no}
              >
                <CustomLabel
                  label={columns?.lbl_total_count?.column_display_name_1}
                  value={
                    (countDetails?.normal_count ?? 0) +
                    (countDetails?.re_count ?? 0)
                  }
                ></CustomLabel>
              </Grid>
            )}
          </Grid>
        </Grid>
      </ActionContainer>
    </FormProvider>
  );
};

export default React.memo(Emr_patient_research_entry_filter);
Emr_patient_research_entry_filter.displayName =
  "Emr_patient_research_entry_filter";
CustomLabel.displayName = "CustomLabel";