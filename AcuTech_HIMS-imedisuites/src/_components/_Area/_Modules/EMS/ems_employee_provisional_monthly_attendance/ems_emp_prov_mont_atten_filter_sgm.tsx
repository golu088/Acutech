import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import ActionContainer from "@acutech_CONTAINTER/ActionContainer";
import AutoCompleteRF from "@acutech_lib/AutoCompleteRF";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import SelectRF from "@acutech_lib/SelectRF";
import {
  vsCheckAutoComplete,
  vsCheckSelect,
  vsTextFielderequired,
} from "@acutech_utils/validationSchema";
import { GetCommonValuesEP } from "@acutech_WEP_GLOBAL/EMS/ems_commonsWEB/ems_commonsWEB";
import { GetEmployeesAgainstEmpTypeEP } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/ems_employees";
import { IEmployees1 } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/Iems_employeesWEB";
import { IDepartment } from "@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/Isym_departmentsWEB";
import { GetDepartmentsEP } from "@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/sym_departmentsWEB";
import { IStatusValues } from "@acutech_WEP_GLOBAL/SYM/SYM_StatusWEB/ISYM_StatusWEB";
import { GetStatusValueEP } from "@acutech_WEP_GLOBAL/SYM/SYM_StatusWEB/SYM_StatusWEB";
import ClearAllIcon from "@mui/icons-material/ClearAll";
import SearchIcon from "@mui/icons-material/Search";
import {
  AutocompleteOption,
  Avatar,
  Button,
  Divider,
  Grid,
  IconButton,
  ListItemContent,
  ListItemDecorator,
  Option,
  Stack,
  Typography,
} from "@mui/joy";
import { SxProps } from "@mui/joy/styles/types";
import { deepOrange } from "@mui/material/colors";
import { useQuery } from "@tanstack/react-query";
import React from "react";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { v4 as uuidv4 } from "uuid";


const CustomTypography = React.memo(
  ({
    label,
    value,
    sxLabel,
    sxValue,
    order,
  }: {
    label: string;
    value: string | React.ReactNode;
    sxLabel?: SxProps;
    sxValue?: SxProps;
    order?: number;
  }) => {
    return (
      <Stack
        direction={"row"}
        sx={{
          marginLeft: "10px",
          order: order,
          gap: "5px",
        }}
      >
        <FormLabelAT
          sx={{
            fontWeight: "bold",
            alignSelf: "left",
            ...sxLabel,
          }}
        >
          {label}
        </FormLabelAT>
        <FormLabelAT
          sx={{ minWidth: "10px", fontWeight: "bold", alignSelf: "left", justifyContent: "center" }}
        >
          :
        </FormLabelAT>
        <FormLabelAT
          sx={{
            ...sxValue,
            width: "100%",
            fontWeight: "500",
            alignSelf: "left",
          }}
        >
          {value}
        </FormLabelAT>
      </Stack>
    );
  }
);

CustomTypography.displayName = "CustomTypography";

export interface IYearList {
  year_id: number;
  year_name: number;
}

export interface IMonthList {
  month_id: number;
  month_name: string;
}

export interface IProvAttDefaultValue {
  ddl_year: number;
  ddl_month: number;
  atc_employee: IEmployees1 | undefined;
  ddl_department_id: string[];
  ddl_status_codes: string[];
  uuid?: string;
}

const defaultValue: IProvAttDefaultValue = {
  ddl_year: 0,
  ddl_month: 0,
  atc_employee: undefined,
  ddl_department_id: [],
  ddl_status_codes: [],
};

interface IProps {
  isLoading: boolean;
  onHandleFilterClick: (data: IProvAttDefaultValue) => void;
}

const Ems_emp_prov_mont_atten_filter_sgm = ({
  isLoading,
  onHandleFilterClick,
}: IProps) => {
  const formMethods = useForm<IProvAttDefaultValue>({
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

  const monthWatch = watch("ddl_month");
  const yearWatch = watch("ddl_year");
  const departmentId = watch("ddl_department_id");

  const [selectedFilter, setSelectedFilter] = React.useState<
    IProvAttDefaultValue
  >();

  const hasDefaultSearchTriggered = React.useRef(false);

  const { data: yearList } = useQuery({
    queryKey: ["ATTENDANCE_YEAR"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const res = await GetCommonValuesEP("ATTENDANCE_YEAR", true, "");
      return res?.data ?? [];
    },
  });

  const { data: monthList } = useQuery({
    queryKey: ["ATTENDANCE_MONTH"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const res = await GetCommonValuesEP("ATTENDANCE_MONTH", true, "");
      return res?.data ?? [];
    },
  });

  const { data: employeeList } = useQuery({
    queryKey: ["employeeList", "provisional_attendance", monthWatch, yearWatch],
    refetchOnWindowFocus: false,
    enabled: monthWatch !== 0 && yearWatch !== 0,
    queryFn: async () => {
      const fromDate = `${yearWatch}-${monthWatch}-01`;

      const jsonFilter = {
        from_date: fromDate ?? "",
        department_ids: departmentId.toString(),
      };
      return await GetEmployeesAgainstEmpTypeEP(
        0,
        "",
        0,
        "",
        0,
        "",
        "ATTENDANCE_EMPLOYEES",
        true,
        5,
        1,
        JSON.stringify(jsonFilter)
      );
    },
  });

  const { data: departmentList } = useQuery({
    queryKey: ["EMS_HR_DEPARTMENT", "department"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const res = await GetCommonValuesEP("EMS_HR_DEPARTMENT", true, "");
      return res?.data ?? [];
    },
  });

  const { data: statusList } = useQuery<IStatusValues[]>({
    queryKey: ["statusValueKey1"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const res = await GetStatusValueEP("PUNCH_STATUS");
      return res?.data ?? [];
    },
  });

  React.useEffect(() => {
    try {
      const now = new Date();

      const month = now.getMonth() + 1;
      const year = now.getFullYear();

      if (month && month > 0 && monthList?.find((x: IMonthList) => x?.month_id === month)) {
        setValue("ddl_month", month);
      }

      if (year && year > 0) {
        setValue("ddl_year", year);
      }
    } catch { }
  }, [yearList, monthList]);


  React.useEffect(() => {
    if (hasDefaultSearchTriggered.current) return;

    if (
      yearWatch > 0 &&
      monthWatch > 0 &&
      yearList?.length > 0 &&
      monthList?.length > 0
    ) {
      hasDefaultSearchTriggered.current = true;

      const formData = getValues();

      setSelectedFilter(formData);

      onHandleFilterClick?.({
        ...formData,
        uuid: uuidv4(),
      });
    }
  }, [
    yearWatch,
    monthWatch,
    yearList,
    monthList,
    getValues,
    onHandleFilterClick,
  ]);

  const fClearAll = () => {
    reset({ ...defaultValue });
    setSelectedFilter(undefined);
  };

  const onHandleFilterBnClick = async () => {
    await handleSubmit(
      (param: IProvAttDefaultValue) => {
        setSelectedFilter(param);
        console.log("employeeList-", param);
        onHandleFilterClick &&
          onHandleFilterClick({ ...param, uuid: uuidv4() });
      },
      (param: FieldErrors<IProvAttDefaultValue>) => {
        const fieldError = (Object.keys(
          param
        )[0] as unknown) as IProvAttDefaultValue;
        const eProperty = (fieldError as unknown) as keyof FieldErrors<
          IProvAttDefaultValue
        >;
        toast.error(param[eProperty]?.message);
      }
    )();
  };

  const getSelectedFilter = React.useMemo(() => {
    const monthObj: IMonthList =
      monthList &&
      (monthList?.find(
        (x: IMonthList) => x?.month_id === selectedFilter?.ddl_month
      ) as IMonthList);
    return {
      year: selectedFilter?.ddl_year ?? "",
      month: monthObj?.month_name,
      employee_name:
        selectedFilter?.atc_employee?.employee_name &&
          selectedFilter?.atc_employee?.employee_name !== ""
          ? `${selectedFilter?.atc_employee?.employee_name ??
          ""}( ${selectedFilter?.atc_employee?.employee_code ?? ""} )`
          : "",
    };
  }, [selectedFilter]);

  return (
    <FormProvider {...formMethods}>
      <ActionContainer>
        <Grid container sx={containerSpacing2CSS} xs={12}>
          <Grid xs={6} sm={2} md={1}>
            <SelectRF
              name="ddl_year"
              label={"Year"}
              isRequired
              rules={{ ...vsCheckSelect("Year") }}
            >
              <Option value={0}>- Select -</Option>
              {yearList &&
                yearList?.map((x: IYearList) => (
                  <Option key={x?.year_id} value={x?.year_id}>
                    {x?.year_name}
                  </Option>
                ))}
            </SelectRF>
          </Grid>

          <Grid xs={6} sm={2.5} md={1}>
            <SelectRF
              name="ddl_month"
              label={"Month"}
              placeholder="- Select -"
              rules={{ ...vsCheckSelect("Month") }}
              isRequired
            >
              <Option value={0}>- Select -</Option>
              {monthList &&
                monthList?.map((x: IMonthList) => (
                  <Option key={x?.month_id} value={x?.month_id}>
                    {x?.month_name}
                  </Option>
                ))}
            </SelectRF>
          </Grid>

          <Grid xs={12} sm={2} md={3}>
            <SelectRF name="ddl_department_id" label={"Department"} multiple>
              <Option value={0}>-Select-</Option>
              {departmentList &&
                departmentList?.map((dep: IDepartment) => (
                  <Option key={dep.department_id} value={dep.department_id}>
                    {dep.department_name}
                  </Option>
                ))}
            </SelectRF>
          </Grid>

          <Grid xs={12} sm={6} md={2}>
            <AutoCompleteRF<IEmployees1>
              name="atc_employee"
              label={"Employee"}
              isRequired
              optionList={employeeList?.data ?? []}
              getOptionLabel={(option: IEmployees1) =>
                `${option.employee_name}`
              }
              isOptionEqualToValue={(option: IEmployees1, value: IEmployees1) =>
                option.employee_name === value.employee_name
              }
              renderOption={(
                propss: React.ComponentProps<typeof AutocompleteOption>,
                option: IEmployees1
              ) => {
                const { key, ...rest } = propss as any;

                return (
                  <AutocompleteOption key={key} {...rest}>
                    <ListItemDecorator>
                      <Avatar
                        sx={{
                          bgcolor: deepOrange[500],
                          "--Icon-color": "white",
                          width: 30,
                          height: 30,
                          fontSize: "11px",
                          fontWeight: 400,
                          alignItems: "center",
                        }}
                      >
                        {option?.avtar}
                      </Avatar>
                    </ListItemDecorator>
                    <ListItemContent
                      sx={{ fontSize: "sm", color: "#080807", fontWeight: 500 }}
                    >
                      {option?.employee_name}
                      <Typography fontSize={"10px"}>
                        {option.employee_code}
                        {option.department_code
                          ? ` | ${option.department_code}`
                          : ""}
                        {option.card_number ? ` | ${option.card_number}` : ""}
                      </Typography>
                    </ListItemContent>
                  </AutocompleteOption>
                );
              }}
              defaultValue={null}
              placeholder={'-All-'}
            ></AutoCompleteRF>
          </Grid>

          <Grid xs={12} sm={2} md={2.5}>
            <SelectRF
              placeholder="-Select-"
              label={"Status"}
              name="ddl_status_codes"
              multiple
            >
              {statusList?.map((data: IStatusValues) => (
                <Option key={data.id} value={data.code}>
                  {data.description}
                </Option>
              ))}
            </SelectRF>
          </Grid>

          <Grid
            xs={12}
            sm={3}
            lg={2}
            sx={{
              display: "flex",
              justifyContent: { xs: "center", md: "left" },
              alignItems: "end"
            }}
          >
            <Stack
              spacing={{ xs: 5, sm: 2 }}
              direction={"row"}
              sx={{
                justifyContent: { xs: "center", sm: "left" },
              }}
            >
              <Button
                title={"Search"}
                size="sm"
                color="primary"
                startDecorator={<SearchIcon fontSize="small"></SearchIcon>}
                loading={isLoading ?? false}
                onClick={onHandleFilterBnClick}
              >
                Search
              </Button>

              <IconButton
                title={"Clear Search"}
                variant="soft"
                color="danger"
                onClick={fClearAll}
              >
                <ClearAllIcon ></ClearAllIcon>
              </IconButton>
            </Stack>
          </Grid>

          {true && (
            <Grid xs={12} container>

              <Grid
                xs={12}
                md={1}
                sx={{
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <FormLabelAT color="error">Attendance For :</FormLabelAT>
              </Grid>

              <Grid xs={6} sm={2} md={1}>
                <CustomTypography
                  label="Year"
                  value={getSelectedFilter?.year}
                ></CustomTypography>
              </Grid>

              <Grid xs={6} sm={2} md={1}>
                <CustomTypography
                  label="Month"
                  value={getSelectedFilter?.month}
                ></CustomTypography>
              </Grid>

              {getSelectedFilter?.employee_name &&
                getSelectedFilter?.employee_name !== "" && (
                  <Grid xs={12} sm={2} md={6}>
                    <CustomTypography
                      sxLabel={{ minWidth: "85px" }}
                      label="Employee Name"
                      value={getSelectedFilter?.employee_name}
                    ></CustomTypography>
                  </Grid>
                )}
            </Grid>
          )}
        </Grid>
      </ActionContainer>
    </FormProvider>
  );
};

export default React.memo(Ems_emp_prov_mont_atten_filter_sgm);
