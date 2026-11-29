/*
 * @Author: Pradum Kumar
 * @Date: 2024-05-02 13:20:01
 * @Last Modified by: Sandeep Kumar
 * @Last Modified time: 2025-04-16 17:02:06
 */

import * as React from "react";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import { Box, Button, Grid, Option, Tooltip, Typography } from "@mui/joy";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import InputRF from "@acutech_lib/InputRF";
import TextAreaRF from "@acutech_lib/TextAreaRF";
import { inputStartDecorator1CSS } from "@acutech_appearance/customStyle";
import { toast } from "react-toastify";
import DateTimePickerRF from "@acutech_lib/DateTimePickerRF";
import { IMoneyReceiptFormTabDetails } from "../bms_money_receipts/Ibms_money_receipts_segment";
import SelectRF from "@acutech_lib/SelectRF";
import * as allVs from "@acutech_utils/validationSchema";
import { IMReceiptDetails } from "../bms_money_receipts/bms_money_receipts_section";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import { useQuery } from "@tanstack/react-query";
import ClickAwayListener from "react-click-away-listener";
import { error } from "console";
type AdditionalFieldType = "RECEIVEDAMOUNT" | "DATETIME" | "AUTHORIZEDAMT";
export interface IPaymentReceivedDefaultValue {
  txt_received_amount?: number | null | undefined;
  txt_authorized_bill_amt?: number | null | undefined;
  txt_tds?: number | null;
  ddl_tds?: string;
  txt_actual_received?: number | null;
  txt_disallow_amount?: number | null;
  txt_tax_on_tds?: number | null;
  ddl_tax_on_tds?: string;
  txt_adjust_amt?: number | null;
  txt_onAccount_amount?: number | null;
  dt_received_date_time?: null | string | Date;
  txt_remarks?: string;
  txt_tds_in_percent?: number | null;
  txt_tds_in_amount?: number | null;
  txt_tds_service_tax_in_percent?: number | null;
  txt_tds_service_tax_in_amount?: number | null;
}

const defaultValue: IPaymentReceivedDefaultValue = {
  txt_received_amount: null,
  txt_authorized_bill_amt: null,
  txt_tds: null,
  ddl_tds: "",
  txt_actual_received: null,
  txt_disallow_amount: null,
  txt_tax_on_tds: null,
  ddl_tax_on_tds: "",
  txt_adjust_amt: null,
  txt_onAccount_amount: null,
  dt_received_date_time: new Date(),
  txt_remarks: "",
  txt_tds_in_percent: null,
  txt_tds_in_amount: null,
  txt_tds_service_tax_in_percent: null,
  txt_tds_service_tax_in_amount: null,
};

interface IProps {
  receiptId: number;
  handleOnProceedClick: (
    data: IPaymentReceivedDefaultValue | undefined
  ) => void;
  payableAmount: number;
  tab_payment_details?: IMoneyReceiptFormTabDetails;
  toggle?: string;
  mReceiptDetails?: IMReceiptDetails;
  editReceipt?: boolean;
}

const BMS_payment_entry_segment = React.forwardRef(
  (
    {
      editReceipt,
      receiptId,
      mReceiptDetails,
      toggle,
      tab_payment_details,
      handleOnProceedClick,
      payableAmount = 0,
    }: IProps,
    ref
  ) => {
    const columns = tab_payment_details?.columns;
    const formMethods = useForm<IPaymentReceivedDefaultValue>({
      // mode: "onBlur",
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
      setFocus,
      formState: { isValid: fromIsValid },
    } = formMethods;

    const menuDetails = {
      isMenuLoaded: false,
      menuList: [
        { id: 1, value: "1" },
        { id: 2, value: "context" },
      ],
    };

    const menuList = menuDetails.menuList;
    const objIndex = menuList.findIndex((x) => x.id == 2);
    menuList[objIndex] = { ...menuList[objIndex], value: "contexts" };

    const handleProceedClick = async () => {
      let params: IPaymentReceivedDefaultValue = {};
      let isValid: boolean = true;
      await handleSubmit(
        (param: IPaymentReceivedDefaultValue) => {
          params = param;
          isValid = true;
        },
        (param: FieldErrors<IPaymentReceivedDefaultValue>) => {
          isValid = false;
          const fieldError = (Object.keys(
            param
          )[0] as unknown) as IPaymentReceivedDefaultValue;
          const eProperty = (fieldError as unknown) as keyof FieldErrors<
            IPaymentReceivedDefaultValue
          >;
          toast.error(param[eProperty]?.message);
        }
      )();

      if (!isValid) {
        return;
      }
      if (
        Number(params?.txt_received_amount) >
        Number(mReceiptDetails?.dues_amt) &&
        toggle !== "IPD" &&
        toggle !== "reg" &&
        toggle !== "corporate"
      ) {
        toast.error("Received Amount Can't Greater Than Dues Amount");
      }
      if (Number(params?.txt_received_amount) === 0 && toggle !== "corporate") {
        toast.error("Please Enter Valid Amount");
        return;
      }

      if (isValid) {
        handleOnProceedClick(params);
      }
      // if (isValid && toggle === "reg") {
      //     handleOnProceedClick(params);

      // }
      if (
        toggle === "corporate" &&
        Number(params?.txt_tds_in_amount) >
        Number(params?.txt_authorized_bill_amt)
      ) {
        setFocus("txt_tds");
        toast.error("TDS Amt Can't Greater Than Authorize Amount");
        return;
      }
      if (
        toggle === "corporate" &&
        Number(params?.txt_tds_service_tax_in_amount) >
        Number(params?.txt_tds_in_amount)
      ) {
        setFocus("txt_tax_on_tds");
        toast.error("Tax On TDS Amt Can't Greater Than TDS Amount");
        return;
      } else if (isValid && toggle === "corporate") {
        handleOnProceedClick(params);
      }
      console.log("tax_on_tds_amount", getValues());
    };

    React.useImperativeHandle(ref, () => ({
      getData: async () => {
        let isValidated = true;
        let params: IPaymentReceivedDefaultValue = defaultValue;

        await handleSubmit(
          (params1: IPaymentReceivedDefaultValue) => {
            params = {
              ...params1,
            };
          },
          (params: FieldErrors<IPaymentReceivedDefaultValue>) => {
            isValidated = false;
            const fieldError = (Object.keys(
              params
            )[0] as unknown) as IPaymentReceivedDefaultValue;
            const eProperty = (fieldError as unknown) as keyof FieldErrors<
              IPaymentReceivedDefaultValue
            >;
            toast.error(params[eProperty]?.message);
          }
        )();
        //  }

        return params;
      },
      clearAll: async () => {
        reset({ ...defaultValue });
      },
    }));
    console.log("mReceiptDetails>>", mReceiptDetails);

    React.useEffect(() => {
      if (mReceiptDetails && receiptId > 0) {
        const vData = mReceiptDetails;
        setFocus("txt_received_amount");
        reset({
          txt_received_amount: Number(receiptId === 0)
            ? vData?.dues_amt
            : vData?.txt_received_amount,
          dt_received_date_time: vData?.dt_received_date_time
            ? new Date(vData?.dt_received_date_time)
            : new Date(),
          txt_remarks: vData?.txt_remarks,
        });
      }
      if (!mReceiptDetails) {
        reset({
          txt_received_amount: null,
          dt_received_date_time: new Date(),
          txt_remarks: "",
        });
      }
    }, [mReceiptDetails]);

    const { data: getTdsType } = useQuery({
      queryKey: ["getTDSTypeKey"],
      queryFn: async () => {
        return await GetQuickCodesEP("FMS_TDS_APPLIED_TYPE", true, 5, 1);
      },
    });

    const fieldValidations = React.useCallback(
      (Flag: AdditionalFieldType) => {
        const defaultReturn = undefined;
        switch (Flag) {
          case "RECEIVEDAMOUNT": {
            return columns?.txt_received_amount?.column_visibility
              ? {
                ...allVs[
                  columns?.txt_received_amount
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_received_amount?.column_display_name_1,
                  columns?.txt_received_amount?.column_not_null
                ),
              }
              : defaultReturn;
          }
          case "AUTHORIZEDAMT": {
            return columns?.txt_authorized_bill_amt?.column_visibility
              ? {
                ...allVs[
                  columns?.txt_authorized_bill_amt
                    ?.column_validation_schema_name as "vsCheckLength"
                ](
                  columns?.txt_authorized_bill_amt?.column_display_name_1,
                  columns?.txt_authorized_bill_amt?.column_not_null
                ),
              }
              : defaultReturn;
          }
        }
      },
      [columns]
    );

    const onClickAway = async () => {
      React.startTransition(() => {
        console.time("setLocationList");
        const vValues = getValues();
        if (vValues?.txt_authorized_bill_amt) {
          const tsdPercent =
            vValues?.ddl_tds === "PERCENT" ? vValues?.txt_tds : null;
          const tdsAmounts =
            tsdPercent && vValues?.ddl_tds === "PERCENT"
              ? (vValues?.txt_authorized_bill_amt * tsdPercent) / 100
              : vValues?.ddl_tds === "AMOUNT"
                ? vValues?.txt_tds
                : null;

          const actualReceived = tdsAmounts
            ? vValues?.txt_authorized_bill_amt - tdsAmounts
            : vValues?.txt_authorized_bill_amt;

          setValue("txt_actual_received", Number(actualReceived));
          setValue("txt_tds_in_amount", tdsAmounts);
          setValue("txt_tds_in_percent", tsdPercent);
          const taxOnTdsPercent =
            vValues?.ddl_tax_on_tds === "PERCENT"
              ? vValues?.txt_tax_on_tds
              : null;
          const taxOnTdsAmount =
            vValues?.ddl_tax_on_tds === "PERCENT"
              ? (Number(tdsAmounts) * Number(taxOnTdsPercent)) / 100
              : vValues?.ddl_tax_on_tds === "AMOUNT"
                ? vValues?.txt_tax_on_tds
                : null;
          setValue("txt_tds_service_tax_in_percent", taxOnTdsPercent);
          setValue("txt_tds_service_tax_in_amount", taxOnTdsAmount);
        }
      });
    };

    return (
      <React.Fragment>
        <FormProvider {...formMethods}>
          <Grid container spacing={1}>
            <Grid
              xs={12}
              sx={{
                display: "flex",
                justifyContent: "center",
              }}
            >
              {toggle !== "corporate" && (
                <FormLabelAT
                  sx={{ fontWeight: "bold", fontSize: "18px", color: "teal" }}
                >
                  ₹ {payableAmount}
                </FormLabelAT>
              )}
            </Grid>
            {columns?.txt_received_amount?.column_visibility &&
              toggle !== "corporate" && (
                <Grid xs={12}>
                  <InputRF
                    // disabled={editReceipt === true ? true : false}
                    thousand_separator
                    label={columns?.txt_received_amount?.column_display_name_1}
                    name="txt_received_amount"
                    isRequired={columns?.txt_received_amount?.column_not_null}
                    rules={fieldValidations("RECEIVEDAMOUNT")}
                  ></InputRF>
                </Grid>
              )}
            {toggle === "corporate" && (
              <ClickAwayListener onClickAway={onClickAway}>
                <>
                  {columns?.txt_authorized_bill_amt?.column_visibility && (
                    <Tooltip
                      title="Authorized Bill Amount : The amount on which TDS will be calculated. Enter value including TDS if any."
                      placement="bottom"
                      arrow
                      size="sm"
                      variant="soft"
                      sx={{
                        maxWidth: 200,
                        whiteSpace: "normal",
                        fontSize: "sm",
                      }}
                    >
                      <Grid xs={12} sm={6} md={6}>
                        <InputRF
                          name="txt_authorized_bill_amt"
                          autoComplete="off"
                          thousand_separator
                          isRequired={
                            columns?.txt_authorized_bill_amt?.column_not_null
                          }
                          rules={fieldValidations("AUTHORIZEDAMT")}
                          label={
                            columns?.txt_authorized_bill_amt
                              ?.column_display_name_1
                          }
                        ></InputRF>
                      </Grid>
                    </Tooltip>
                  )}

                  <Grid xs={12} sm={6} md={6}>
                    <InputRF
                      name="txt_tds"
                      label="TDS"
                      // error={wtc ? true : false}
                      // helperText={searchBillLoading || searchBillAgainstFeching === true ? 'Searching...' : (GetSearchBillAgainstReceiptType?.action !== "success" ? GetSearchBillAgainstReceiptType?.title : null)}

                      startDecorator={
                        <SelectRF
                          label=""
                          name="ddl_tds"
                          sx={inputStartDecorator1CSS}
                        >
                          {getTdsType?.data?.map(
                            (
                              x: { code: string; description: string },
                              index: number
                            ) => (
                              <Option key={x?.code} value={x?.code}>
                                {x?.description}
                              </Option>
                            )
                          )}
                        </SelectRF>
                      }
                    ></InputRF>
                  </Grid>
                  <Tooltip
                    title="Actual Recived Amount : Enter amount without TDS and without disallowed"
                    placement="bottom"
                    arrow
                    size="sm"
                    variant="soft"
                    sx={{
                      maxWidth: 200,
                      whiteSpace: "normal",
                      fontSize: "sm",
                    }}
                  >
                    <Grid xs={12} sm={6} md={6}>
                      <InputRF
                        name="txt_actual_received"
                        label="Actual Received"
                        autoComplete="off"
                        thousand_separator
                      ></InputRF>
                    </Grid>
                  </Tooltip>
                  <Grid xs={12} sm={6} md={6}>
                    <InputRF
                      name="txt_disallow_amount"
                      label="Disallow Amount"
                      thousand_separator
                    ></InputRF>
                  </Grid>
                  <Grid xs={12} sm={6} md={6}>
                    <InputRF
                      name="txt_tax_on_tds"
                      label="Tax On TDS % / Amount"
                      thousand_separator
                      startDecorator={
                        <SelectRF
                          label=""
                          name="ddl_tax_on_tds"
                          sx={inputStartDecorator1CSS}
                        >
                          {getTdsType?.data?.map(
                            (
                              x: { code: string; description: string },
                              index: number
                            ) => (
                              <Option key={x?.code} value={x?.code}>
                                {x?.description}
                              </Option>
                            )
                          )}
                        </SelectRF>
                      }
                    ></InputRF>
                  </Grid>
                  <Grid xs={12} sm={6} md={6}>
                    <InputRF
                      name="txt_adjust_amt"
                      label="Adjust Amt"
                      disabled={true}
                      thousand_separator
                    ></InputRF>
                  </Grid>
                  <Grid xs={12} sm={6} md={6}>
                    <InputRF
                      name="txt_onAccount_amount"
                      label="OnAccount Amt"
                      disabled={true}
                      thousand_separator
                    ></InputRF>
                  </Grid>
                  {columns?.dt_received_date?.column_visibility && (
                    <Grid xs={12} md={6} sm={6}>
                      <FormLabelAT>
                        {columns?.dt_received_date?.column_display_name_1}
                      </FormLabelAT>
                      <DateTimePickerRF
                        name="dt_received_date_time"
                        formControlSx={{
                          "& .MuiInput-root": {
                            width: "100%",
                          },
                        }}
                      ></DateTimePickerRF>
                    </Grid>
                  )}
                </>
              </ClickAwayListener>
            )}

            {toggle !== "corporate" &&
              columns?.dt_received_date?.column_visibility && (
                <Grid xs={12} md={12} sm={12}>
                  <FormLabelAT>
                    {columns?.dt_received_date?.column_display_name_1}
                  </FormLabelAT>
                  <DateTimePickerRF
                    name="dt_received_date_time"
                    // disabled={editReceipt === true ? true : false}
                    formControlSx={{
                      "& .MuiInput-root": {
                        width: "100%",
                      },
                    }}
                  ></DateTimePickerRF>
                </Grid>
              )}
            {columns?.txt_payment_remark?.column_visibility && (
              <Grid xs={12}>
                <TextAreaRF
                  // disabled={editReceipt === true ? true : false}
                  minRows={2}
                  label={columns?.txt_payment_remark?.column_display_name_1}
                  name="txt_remarks"
                ></TextAreaRF>
              </Grid>
            )}
            {columns?.btn_proceed?.column_visibility && (
              <Grid xs={12}>
                <Button
                  fullWidth
                  variant="solid"
                  color="primary"
                  size="sm"
                  onClick={() => {
                    handleProceedClick();
                  }}
                  sx={{ marginBottom: "15px" }}
                >
                  {columns?.btn_proceed?.column_display_name_1}
                </Button>
              </Grid>
            )}
          </Grid>
        </FormProvider>
      </React.Fragment>
    );
  }
);

export default React.memo(BMS_payment_entry_segment);
BMS_payment_entry_segment.displayName = "BMS_payment_entry_segment";
