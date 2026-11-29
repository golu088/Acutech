import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import AutoCompleteRF from "@acutech_lib/AutoCompleteRF";
import SelectRF from "@acutech_lib/SelectRF";
import TextAreaRF from "@acutech_lib/TextAreaRF";
import {
  vsCheckAutoComplete,
  vsCheckSelect,
  vsTextFielderequired,
} from "@acutech_utils/validationSchema";
import { CancelBillingByHeaderIdEP, GetBillingHeaderDetailsEP } from "@acutech_WEP_GLOBAL/BMS/bms_billingWEB/bms_billingWEB";
import { GetEmployeesAgainstEmpTypeEP } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/ems_employees";
import { IEmployees1 } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/Iems_employeesWEB";
import { IQuickCode } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/Isym_quick_codesWEB";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import { AutocompleteOption, Button, Grid, Option } from "@mui/joy";
import { useQuery } from "@tanstack/react-query";
import * as React from "react";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { IBillAmt } from "../bms_billing_amount_sgm";
import { toastAT } from "@acutech_lib/ToastAT";

interface IDefaultValue {
  ddl_cancellation_reason_codes: string;
  atc_approved_by: IEmployees1 | null;
  txt_cancel_remark: string;
}

const defaultValue: IDefaultValue = {
  ddl_cancellation_reason_codes: "",
  atc_approved_by: null,
  txt_cancel_remark: "",
};

interface IProps {
  onClickClose: () => void;
  refreshAfterBillCancel: (isReturnAmountAvailable: boolean) => void;
  billingHeaderId: number
}

const Bms_billing_cancellation_content = ({
  onClickClose,
  billingHeaderId,
  refreshAfterBillCancel,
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

  const { data: reasonList } = useQuery({
    queryKey: ["BMS_BILLING_CANCELATION_REASON"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const res = await GetQuickCodesEP(
        "BMS_BILLING_CANCELATION_REASON",
        true,
        5,
        1
      );
      return res?.data;
    },
  });

  const { data: employeeList } = useQuery({
    queryKey: ["employeeList", "Bms_billing_cancellation_content"],
    queryFn: async () => {
      return await GetEmployeesAgainstEmpTypeEP(
        0,
        "",
        0,
        "DOC",
        0,
        "",
        "",
        true,
        5,
        1
      );
    },
  });

  const onHandleCancel = React.useCallback(
    async (data: IDefaultValue) => {
      try {
        setIsLoading(true);

        const vObj = {
          billing_header_id: billingHeaderId,
          ddl_approved_by_id: data?.atc_approved_by?.employee_id,
          cancelation_reason_codes: data?.ddl_cancellation_reason_codes,
          status: "Cancel",
          remarks: data?.txt_cancel_remark,
        };

        const res = await CancelBillingByHeaderIdEP(
          JSON.stringify([vObj]),
          "",
          true,
          5,
          1
        );
        if (res) {
          const action = res?.action;

          toastAT[action as "success"]({
            title: res?.title,
            description: res?.message?.description,
          });
          
          if (action === "success") {
            const amountRes = await GetBillingHeaderDetailsEP(
              billingHeaderId,
              "AMOUNT_DETAILS",
              true,
              5,
              1
            );
            const amountData: IBillAmt = amountRes?.data;
            const duesAmount = Number(amountData?.dues_amt ?? 0);
            const hasReturnAmount = (duesAmount < 0);
            onClickClose();
            refreshAfterBillCancel?.(hasReturnAmount);
          }
        }
      } catch (error) {
        toast.error("Something went wrong. Please try again.");
      } finally {
        setIsLoading(false);
      }
    },
    [billingHeaderId, refreshAfterBillCancel]
  );

  const onHandleSubmitClick = React.useCallback(async () => {
    await handleSubmit(
      (param: IDefaultValue) => {
        onHandleCancel(param);
      },
      (param: FieldErrors<IDefaultValue>) => {
        const fieldError = (Object.keys(
          param
        )[0] as unknown) as keyof FieldErrors<IDefaultValue>;
        toast.error(param[fieldError]?.message as string);
      }
    )();
  }, [onHandleCancel]);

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
          <AutoCompleteRF<IEmployees1>
            name="atc_approved_by"
            label={"Approved By"}
            rules={{ ...vsCheckAutoComplete("Approved By", true) }}
            isRequired={true}
            optionList={employeeList?.data ?? []}
            getOptionLabel={(option: IEmployees1) => `${option.employee_name}`}
            isOptionEqualToValue={(option: IEmployees1, value: IEmployees1) =>
              option.employee_name === value.employee_name &&
              option?.department_id === value?.department_id
            }
            // isVirtualization={true}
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
          ></AutoCompleteRF>
        </Grid>

        <Grid xs={12}>
          <SelectRF
            name="ddl_cancellation_reason_codes"
            label={"Cancel Reason"}
            rules={{ ...vsCheckSelect("Cancel Reason") }}
            isRequired={true}
          >
            {reasonList?.map((data: IQuickCode) => (
              <Option key={data.value} value={data.value}>
                {data.description}
              </Option>
            ))}
          </SelectRF>
        </Grid>

        <Grid xs={12}>
          <TextAreaRF
            name="txt_cancel_remark"
            label="Cancel Remark"
            rules={{ ...vsTextFielderequired("Cancel Remark") }}
            minRows={3}
            isRequired={true}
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
          <Button color="danger" onClick={onClickClose}>
            Close
          </Button>
          <Button onClick={onHandleSubmitClick} loading={isLoading}>Submit</Button>
        </Grid>
      </Grid>
    </FormProvider>
  );
};

export default React.memo(Bms_billing_cancellation_content);
