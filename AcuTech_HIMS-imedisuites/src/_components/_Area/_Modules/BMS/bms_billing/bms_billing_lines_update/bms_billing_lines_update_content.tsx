import * as React from "react";
import { IItemResult, IPatientBillDtDefVal } from "../Ibms_billing";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import { toast } from "react-toastify";
import {
  AutocompleteOption,
  Button,
  Divider,
  Grid,
  Option,
  Stack,
  Typography,
} from "@mui/joy";
import {
  vsCheckAutoComplete,
  vsCheckSelect,
  vsTextFielderequired,
} from "@acutech_utils/validationSchema";
import AutoCompleteRF from "@acutech_lib/AutoCompleteRF";
import SelectRF from "@acutech_lib/SelectRF";
import TextAreaRF from "@acutech_lib/TextAreaRF";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import { IEmployees1 } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/Iems_employeesWEB";
import { useQuery } from "@tanstack/react-query";
import { GetEmployeesAgainstEmpTypeEP } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/ems_employees";
import { IGetBillingPriceListDetailsEP } from "@acutech_WEP_GLOBAL/BMS/bms_item_price_listWEB/Ibms_item_price_listWEB";
import { format } from "date-fns";
import { GetBillingPriceListDetailsEP } from "@acutech_WEP_GLOBAL/BMS/bms_item_price_listWEB/bms_item_price_listWEB";
import InputRF from "@acutech_lib/InputRF";
import { SxProps } from "@mui/joy/styles/types";
import { IBmsBillingItemsColumnDetails } from "../IBmsBillingColumnFormRules";
import DateTimePickerRF from "@acutech_lib/DateTimePickerRF";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import { GetUomEP } from "@acutech_WEP_GLOBAL/SYM/SYM_UomWEB/SYM_UomWEB";
import { IUom } from "@acutech_WEP_GLOBAL/SYM/SYM_UomWEB/ISYM_UomWEB";
import { IQuickCode } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/Isym_quick_codesWEB";

interface CustomTypographyProps {
  label: string;
  value: string | React.ReactNode;
  sxLabel?: SxProps;
  sxValue?: SxProps;
  order?: number;
}

const CustomTypography = React.memo(
  ({ label, value, sxLabel, sxValue, order }: CustomTypographyProps) => {
    return (
      <Stack
        direction="row"
        sx={{
          order: order,
        }}
      >
        <Typography
          sx={{
            fontSize: "11px",
            fontWeight: "bold",
            alignSelf: "left",
            minWidth: "70px",
            ...sxLabel,
          }}
        >
          {label}
        </Typography>

        <Typography
          sx={{
            fontSize: "11px",
            fontWeight: "bold",
            alignSelf: "left",
            minWidth: "10px",
          }}
        >
          {":"}
        </Typography>
        <Typography
          component="div"
          sx={{
            ...sxValue,
            width: "100%",
            fontSize: "11px",
            fontWeight: "500",
            alignSelf: "left",
          }}
        >
          {value}
        </Typography>
      </Stack>
    );
  }
);
CustomTypography.displayName = "CustomTypography";

interface IDefaultValue {
  txt_notes: string;
  txt_price: number | string;
  txt_quantity: number | string;
  atc_employee: IEmployees1 | null;
  dt_service_start_on: Date | string | null,
  dt_service_end_on: Date | string | null;
  ddl_billing_frequency_uom_id: number;
  ddl_service_in_new_line: string
}

const defaultValue: IDefaultValue = {
  txt_notes: "",
  txt_price: "",
  atc_employee: null,
  txt_quantity: "",
  dt_service_start_on: null,
  dt_service_end_on: null,
  ddl_billing_frequency_uom_id: 0,
  ddl_service_in_new_line: "ONCE"
};

interface IProps {
  row: IItemResult;
  handleClose: () => void;
  refreshAfterLineUpdate: (updatedRow: IItemResult) => void;
  billDetails: IPatientBillDtDefVal | undefined;
  columns: IBmsBillingItemsColumnDetails | undefined;
}

const Bms_billing_lines_update_content = ({
  row,
  handleClose,
  refreshAfterLineUpdate,
  billDetails,
  columns,
}: IProps) => {
  const formMethods = useForm<IDefaultValue>({
    mode: "onBlur",
    defaultValues: defaultValue,
  });

  const [isLoading, setIsLoading] = React.useState<boolean>(false);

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

  const isConsultation = React.useMemo(() => row?.bill_category_group?.department_group_code === "Consultation", [row?.bill_category_group?.department_group_code])

  console.log('Consultation-', row?.bill_category_group);

  const { data: employeeList } = useQuery({
    queryKey: ["employeeList", "bms_billing_lines_update_content", row?.ddl_bill_caterory_id],
    queryFn: async () => {
      return await GetEmployeesAgainstEmpTypeEP(
        0,
        "",
        0,
        "DOC",
        row?.ddl_bill_caterory_id ?? 0,
        "",
        "",
        true,
        5,
        1
      );
    },
  });

  const { data: serviceNewLineList } = useQuery({
    queryKey: ["BILLING_SERVICE_IN_NEW_LINE", "Servie New Line"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const res = await GetQuickCodesEP(
        "BILLING_SERVICE_IN_NEW_LINE",
        true,
        5,
        1
      );
      return res?.data;
    },
  });

  const { data: billFreqUomList } = useQuery({
    queryKey: ["BILL_FREQ", "Bill"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const res = await GetUomEP("BILLING_FREQUENCY");
      return res?.data;
    },
  });

  const { data: priceDetails } = useQuery<IGetBillingPriceListDetailsEP>({
    queryKey: [
      "GetBillingPriceListDetailsEP",
      row?.items?.item_id,
      billDetails,
    ],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const billDate = format(
        (billDetails?.dt_billing_date_time as Date) ?? new Date(),
        "yyyy-MM-dd"
      );
      const res = await GetBillingPriceListDetailsEP(
        row?.items?.item_id ?? 0,
        billDetails?.ddl_price_list_id ?? 0,
        billDetails?.atc_customer?.customer_location_id ?? 0,
        billDate,
        true,
        5,
        1
      );
      return res?.data;
    },
  });

  React.useEffect(() => {
    if (row) {
      const empObj = employeeList?.data?.find(
        (x: IEmployees1) => x?.employee_id === row?.atc_employee?.employee_id
      );
      const serviceFromDate =
        row?.dt_service_start_on && row?.dt_service_start_on !== ""
          ? new Date(row?.dt_service_start_on)
          : null;

      reset({
        ...defaultValue,
        txt_price: row?.txt_price,
        txt_notes: row?.txt_notes,
        txt_quantity: row?.txt_quantity,
        atc_employee: empObj ?? null,
        dt_service_start_on: serviceFromDate ?? null,
        // dt_service_end_on: row?.dt_service_end_on ?? null,
        ddl_billing_frequency_uom_id: row?.ddl_billing_frequency_uom_id,
        ddl_service_in_new_line: row?.ddl_service_in_new_line,
      });
    }
  }, [row, employeeList?.data]);

  const onHandleUpdate = React.useCallback(
    (param: IDefaultValue) => {
      if (!row) return;

      const updatedRow = { ...row };

      updatedRow.atc_employee = param.atc_employee as IEmployees1;
      updatedRow.txt_notes = param.txt_notes;

      const startDate = param.dt_service_start_on && param.dt_service_start_on !== "" ?
        format(param?.dt_service_start_on as Date, 'yyyy-MM-dd HH:mm:ss') : null

      updatedRow.dt_service_start_on = startDate as string;
      updatedRow.ddl_billing_frequency_uom_id = param.ddl_billing_frequency_uom_id;
      updatedRow.ddl_service_in_new_line = param.ddl_service_in_new_line;

      const oldPrice = Number(row?.txt_price ?? 0);
      const newPrice = Number(param?.txt_price ?? oldPrice);

      const oldQty = Number(row?.txt_quantity ?? 1);
      const newQty = Number(param?.txt_quantity ?? oldQty);

      if (newPrice !== oldPrice || newQty !== oldQty) {
        const lineAmt = newPrice * newQty;

        let discountAmt = 0;
        let discountPer = 0;

        if (Number(row?.discount_precentage ?? 0) > 0) {
          discountPer = Number(row?.discount_precentage ?? 0);
          discountAmt = (lineAmt * discountPer) / 100;
        } else if (Number(row?.discount_amount ?? 0) > 0) {
          discountAmt = Number(row?.discount_amount ?? 0);
          discountPer = lineAmt > 0 ? (discountAmt / lineAmt) * 100 : 0;
        }

        const payable = lineAmt - discountAmt;

        updatedRow.txt_price = newPrice.toFixed(2);
        updatedRow.txt_quantity = newQty;
        updatedRow.discount_amount = discountAmt.toFixed(2);
        updatedRow.discount_precentage = discountPer.toFixed(2);
        updatedRow.line_amount = lineAmt.toFixed(2);
        updatedRow.payable_amount = payable.toFixed(2);
      }

      if (updatedRow) {
        refreshAfterLineUpdate(updatedRow);
        handleClose();
      }
    },
    [row, refreshAfterLineUpdate, handleClose]
  );

  const onHandleUpdateClick = React.useCallback(async () => {
    await handleSubmit(
      (param: IDefaultValue) => {
        onHandleUpdate(param);
      },
      (param: FieldErrors<IDefaultValue>) => {
        const fieldError = (Object.keys(
          param
        )[0] as unknown) as keyof FieldErrors<IDefaultValue>;
        toast.error(param[fieldError]?.message as string);
      }
    )();
  }, [onHandleUpdate]);

  console.log('row-', row);


  return (
    <FormProvider {...formMethods}>
      <Grid
        container
        sx={{
          ...containerSpacing2CSS,
          maxWidth: "410px",
        }}
      >
        <Grid xs={12}>
          <CustomTypography
            label="Item Name"
            value={row?.items?.item_name ?? ""}
          />
        </Grid>

        <Grid xs={12} md={7}>
          <CustomTypography
            label="Department"
            value={row?.bill_category?.department_name ?? ""}
          />
        </Grid>

        <Grid xs={12} md={5}>
          <CustomTypography
            label="UOM"
            sxLabel={{
              minWidth: "40px",
            }}
            value={`${row?.uom?.display_name ?? ""}`}
          />
        </Grid>

        <Grid xs={12}>
          <Divider></Divider>
        </Grid>

        <Grid xs={12} md={6}>
          <InputRF
            name="txt_quantity"
            label={"Quantity"}
            rules={{ ...vsTextFielderequired("Quantity") }}
            isRequired={true}
            disabled={isConsultation}
            thousand_separator
          ></InputRF>
        </Grid>

        <Grid xs={12} md={6}>
          <InputRF
            name="txt_price"
            label={"Price"}
            rules={{ ...vsTextFielderequired("Price") }}
            isRequired={true}
            thousand_separator
            disabled={!(priceDetails?.overwrite_allowed === "Y")}
          ></InputRF>
        </Grid>

        <Grid xs={12} md={row?.items?.service_item === "Y" ? 6 : 12}>
          <AutoCompleteRF<IEmployees1>
            name="atc_employee"
            label={"Doctor"}
            isRequired={isConsultation}
            optionList={employeeList?.data ?? []}
            getOptionLabel={(option: IEmployees1) => `${option.employee_name}`}
            isOptionEqualToValue={(option: IEmployees1, value: IEmployees1) =>
              option.employee_name === value.employee_name &&
              option?.department_id === value?.department_id
            }
            slotProps={{
              listbox: {
                sx: {
                  padding: 0,
                },
              },
            }}
            renderOption={(propss: any, option: IEmployees1) => (
              <AutocompleteOption {...propss} key={option.employee_id}>
                {option.employee_name}
              </AutocompleteOption>
            )}
            defaultValue={null}
            disabled={
              Number(row?.appointment_details?.calendar_value_id ?? 0) > 0
            }
          ></AutoCompleteRF>
        </Grid>

        {row?.items?.service_item === "Y" && (
          <React.Fragment>
            {columns?.dt_service_start_on?.column_visibility && (
              <Grid
                xs={12}
                md={6}
                sx={{
                  "& .MuiInput-input": {
                    fontSize: "11px",
                    width: "100%",
                  },
                }}
              >
                <DateTimePickerRF
                  name="dt_service_start_on"
                  label={columns?.dt_service_start_on?.column_display_name_1}
                  title={columns?.dt_service_start_on?.column_tool_tip ?? ""}
                  isRequired={columns?.dt_service_start_on?.column_not_null}
                  formControlSx={{
                    "& .MuiInput-root": {
                      width: "100%",
                    },
                  }}
                ></DateTimePickerRF>
              </Grid>
            )}
            {/* {columns?.dt_service_end_on?.column_visibility && (
              <Grid
                xs={6}
                sx={{
                  "& .MuiInput-input": {
                    fontSize: "11px",
                  },
                }}
              >
                <DateTimePickerRF
                  name="dt_service_end_on"
                  label={columns?.dt_service_end_on?.column_display_name_1}
                  title={columns?.dt_service_end_on?.column_tool_tip ?? ""}
                  isRequired={columns?.dt_service_end_on?.column_not_null}
                  formControlSx={{
                    "& .MuiInput-root": {
                      width: "100%",
                    },
                  }}
                ></DateTimePickerRF>
              </Grid>
            )} */}

            {columns?.ddl_billing_frequency_uom_id?.column_visibility && (
              <Grid xs={6}>
                <SelectRF
                  name="ddl_billing_frequency_uom_id"
                  isRequired={
                    columns?.ddl_billing_frequency_uom_id?.column_not_null
                  }
                  label={
                    columns?.ddl_billing_frequency_uom_id?.column_display_name_1
                  }
                >
                  {billFreqUomList?.map((data: IUom) => (
                    <Option key={data.uom_id} value={data.uom_id}>
                      {data.uom_display_name}
                    </Option>
                  ))}
                </SelectRF>
              </Grid>
            )}
            {columns?.ddl_service_in_new_line?.column_visibility && (
              <Grid xs={6} >
                <SelectRF
                  name="ddl_service_in_new_line"
                  isRequired={columns?.ddl_service_in_new_line?.column_not_null}
                  label={
                    columns?.ddl_service_in_new_line?.column_display_name_1
                  }
                >
                  {serviceNewLineList?.map((data: IQuickCode) => (
                    <Option key={data.value} value={data.value}>
                      {data.description}
                    </Option>
                  ))}
                </SelectRF>
              </Grid>
            )}
          </React.Fragment>
        )}

        <Grid xs={12}>
          <TextAreaRF
            name="txt_notes"
            label={"Notes"}
            isRequired={true}
            minRows={3}
          ></TextAreaRF>
        </Grid>

        <Grid
          xs={12}
          sx={{
            display: "flex",
            justifyContent: "center",
            gap: "10px",
            mt: "10px",
          }}
        >
          <Button color="danger" onClick={handleClose}>
            Close
          </Button>

          <Button onClick={onHandleUpdateClick} loading={isLoading}>
            Update
          </Button>
        </Grid>
      </Grid>
    </FormProvider>
  );
};

export default React.memo(Bms_billing_lines_update_content);
