"use client";

import React from "react";
import {
  Box,
  Button,
  DialogActions,
  DialogContent,
  Grid,
  Option,
  Stack,
  Tooltip,
  Typography,
} from "@mui/joy";
import { useQuery } from "@tanstack/react-query";
import { GetReceiptModesEP } from "@acutech_WEP_GLOBAL/BMS/bms_receipt_modesWEB/bms_receipt_modesWEB";
import {
  containerSpacing1CSS,
  containerSpacing2CSS,
} from "@acutech_appearance/customStyle";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import SelectRF from "@acutech_lib/SelectRF";
import {
  FormProvider,
  useForm,
  useFieldArray,
  useWatch,
  FieldErrors,
  useFormContext,
} from "react-hook-form";
import InputRF from "@acutech_lib/InputRF";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import { GetAllBanksEP } from "@acutech_WEP_GLOBAL/SYM/sym_banksWEB/sym_banksWEB";
import {
  IBank,
  IBankAccount,
} from "@acutech_WEP_GLOBAL/SYM/sym_banksWEB/Isym_banksWEB";
import { toast } from "react-toastify";
import {
  vsCheckDate,
  vsCheckSelect,
  vsTextFielderequired,
} from "@acutech_utils/validationSchema";
import { IBillingReceiptDetails } from "./Ibms_billing";
import TextAreaRF from "@acutech_lib/TextAreaRF";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import { SxProps } from "@mui/joy/styles/types";



export const makeRequired = (
  validatorFn: (label: string, isRequired?: boolean) => any,
  label: string,
  isRequired: boolean
) => ({
  isRequired: isRequired ?? true,
  rules: { ...validatorFn(label, isRequired ?? true) },
});

export const makeOptional = () => ({
  isRequired: false,
  rules: {},
});

const InputLabel = React.memo(
  ({ label, labelSx }: { label?: string; labelSx?: SxProps }) => {
    return (
      <Stack direction={"row"}>
        <FormLabelAT
          sx={{ minWidth: "49px", justifyContent: "flex-end", ...labelSx }}
        >
          {label}
        </FormLabelAT>
        <FormLabelAT sx={{ margin: "0px 3px" }}>:</FormLabelAT>
      </Stack>
    );
  }
);
InputLabel.displayName = "InputLabel";


export interface IGetReceiptModesEP {
  receipt_mode_id: number;
  receipt_mode_code: string;
  name: string | null;
  display_name: string;
  sequence_number: number | null;
  avtar: string;
  logo: string;
  status: boolean | string | null;
}

interface IDefaultValue {
  receipt_list: IBillingReceiptDetails[];
}

interface PaymentModeFormProps {
  modeIndex: number;
  receiptModeList: IGetReceiptModesEP[];
  baseName: `receipt_list.${number}`;
}

const PaymentModeForm = ({
  modeIndex,
  receiptModeList,
  baseName,
}: PaymentModeFormProps) => {

    const { setValue } = useFormContext<IDefaultValue>();


  const receivedAmtWatch = useWatch({
    name: `${baseName}.txt_received_amount`,
    defaultValue: "0",
  });
  const receiptModeWatch = useWatch({
    name: `${baseName}.ddl_receipt_mode_id`,
    defaultValue: "0",
  });

  const getReceiptModes = React.useMemo(() => {
    if (receiptModeList) {
      const mode = receiptModeList?.find(
        (x: IGetReceiptModesEP) => x?.receipt_mode_id === receiptModeWatch
      );
      return mode?.receipt_mode_code;
    }
  }, [receiptModeWatch, receiptModeList]);

  const isReceivedAmtEnterd = React.useMemo(
    () => Number(receivedAmtWatch ?? 0) > 0,
    [receivedAmtWatch]
  );

  const isCash = React.useMemo(() => {
    return getReceiptModes === "Cash";
  }, [getReceiptModes]);

  const isCard = React.useMemo(() => {
    return (
      getReceiptModes === "Credit Card" || getReceiptModes === "Debit Card"
    );
  }, [getReceiptModes]);

  const isChequeUpi = React.useMemo(() => {
    return (
      getReceiptModes?.toUpperCase() === "CHEQUE" ||
      getReceiptModes?.toUpperCase() === "UPI"
    );
  }, [getReceiptModes]);

  const { data: GetAllBanks } = useQuery({
    queryKey: ["Allbank", getReceiptModes],
    enabled: getReceiptModes !== undefined && getReceiptModes !== "",
    staleTime: 4 * 60 * 1000,
    queryFn: async () => {
      const res = await GetAllBanksEP(
        0,
        true,
        5,
        1,
        JSON.stringify({
          used_for: "BILL",
          account_type:
            getReceiptModes?.toUpperCase() === "CASH" ? "cash" : "cashless",
        })
      );

      return res?.data;
    },
  });

  React.useEffect(() => {
    if (isCash && Array.isArray(GetAllBanks)) {
      const firstAccount = GetAllBanks
        ?.flatMap((bank: IBank) =>
          Array.isArray(bank?.account_lists) ? bank.account_lists : []
        )
        ?.find((account: IBankAccount) => account?.bank_account_id);

      if (firstAccount?.bank_account_id) {
        setValue(
          `${baseName}.ddl_deposit_to_id`,
          firstAccount.bank_account_id
        );
      }
    }
  }, [isCash, GetAllBanks, baseName, setValue]);

  return (
    <LayoutSet1 title={`Payment Mode ${modeIndex}`}

      sx={{ margin: 0, }}

      titleContainerSx={{
        padding: '0px',
        paddingTop: '2px !important'
      }}

    >
      <Grid container spacing={0.7} sx={{ paddingTop: '5px' }}>
        <Grid xs={12} sm={6}>
          <SelectRF
            name={`${baseName}.ddl_receipt_mode_id`}
            label="Mode Type"
            placeholder="Select Mode"
            {...makeRequired(vsCheckSelect, "Mode Type", isReceivedAmtEnterd)}
          >
            {receiptModeList?.map((m) => (
              <Option key={m.receipt_mode_id} value={m.receipt_mode_id}>
                {m.display_name}
              </Option>
            ))}
          </SelectRF>
        </Grid>

        <Grid xs={12} sm={6}>
          <InputRF
            name={`${baseName}.txt_received_amount`}
            label="Amount"
            placeholder="Enter amount"
            thousand_separator
            {...(isCash || isChequeUpi
              ? makeRequired(vsTextFielderequired, "Amount", false)
              : makeOptional())}
          />
        </Grid>

        {!isCash && (
          <>
            <Grid xs={12} md={6}>
              <InputRF
                name={`${baseName}.txt_instrument_no`}
                label={isCard ? "Transaction No." : "Instrument No."}
                // {...(isChequeUpi || isCard
                //   ? makeRequired(
                //     vsTextFielderequired,
                //     isCard ? "Transaction No." : "Instrument No.",
                //     isReceivedAmtEnterd
                //   )
                //   : makeOptional())}
              />
            </Grid>

            <Grid
              xs={12}
              md={6}
              sx={{
                "& .MuiInput-root": {
                  width: "100%",
                },
              }}
            >
              <DatePickerRF
                name={`${baseName}.dt_instrument_date`}
                label={isCard ? "Transaction Date" : "Instrument Date"}
                {...(isChequeUpi || isCard
                  ? makeRequired(
                    vsCheckDate,
                    isCard ? "Transaction Date" : "Instrument Date",
                    isReceivedAmtEnterd
                  )
                  : makeOptional())}
              />
            </Grid>
          </>
        )}

        {isCard && (
          <>
            <Grid xs={12}>
              <InputRF
                name={`${baseName}.txt_card_holder_name`}
                label="Card Holder"
                {...makeRequired(
                  vsTextFielderequired,
                  "Card Holder",
                  isReceivedAmtEnterd
                )}
              />
            </Grid>

            <Grid xs={12}>
              <InputRF
                name={`${baseName}.txt_card_no`}
                label="Card No."
                {...makeRequired(
                  vsTextFielderequired,
                  "Card #",
                  isReceivedAmtEnterd
                )}
              />
            </Grid>
          </>
        )}

        {!isCash && (
          <Grid xs={12}>
            <InputRF
              name={`${baseName}.txt_bank_name`}
              label="Bank/UPI/Wallet Name"
              placeholder="Enter bank name"
              // {...makeRequired(
              //   vsTextFielderequired,
              //   "Bank / UPI / Wallet",
              //   isReceivedAmtEnterd
              // )}
            />
          </Grid>
        )}

        {!isCash && (
          <Grid xs={12}>
            <InputRF
              name={`${baseName}.txt_branch_name`}
              label="Branch"
              placeholder="Enter branch name"
            />
          </Grid>
        )}

        {!isCash && (
          <Grid xs={12}>
            <TextAreaRF
              minRows={2}
              name={`${baseName}.txt_bank_address`}
              label="Bank Address"
              placeholder="Enter bank address"
            // {...makeRequired(
            //   vsTextFielderequired,
            //   "Bank Address",
            //   isReceivedAmtEnterd
            // )}
            />
          </Grid>
        )}
        <Grid xs={12}>
          <SelectRF
            name={`${baseName}.ddl_deposit_to_id`}
            label="Deposit To"
            placeholder="Select account"
            {...(isCash
              ? makeOptional()
              : makeRequired(
                vsCheckSelect,
                "Deposit To",
                isReceivedAmtEnterd
              ))}
          >
            <Option value={0}>-Select-</Option>
            {Array.isArray(GetAllBanks) &&
              GetAllBanks?.map((bank: IBank, index: number) => {
                if (!Array.isArray(bank?.account_lists)) return null;

                return bank.account_lists.map((account: IBankAccount) => {
                  if (!account?.bank_account_id) return null;
                  return (
                    <Option
                      key={`${bank.bank_name ?? index}-${account.bank_account_id}`}
                      value={account.bank_account_id}
                    >
                      {bank?.bank_name ?? ""}{" - "}
                      {account?.branch_name ?? ""}{" - "}
                      {account?.account_number ?? ""}
                    </Option>
                  );
                });
              })}
          </SelectRF>
        </Grid>
      </Grid>
    </LayoutSet1>
  );
};

export interface IBillingReceipt {
  receipt_mode_id: number;
  deposite_to_id: number;
  selected_receipt_mode_id: number;
  selected_deposite_to_id: number;
  total_payable: number;
  received_amount: number | string;
}
const defaultValueEmpty: IDefaultValue = {
  receipt_list: [],
};

interface IProps {
  onHandleClose: () => void;
  defaultData: IBillingReceipt;
  onHandleSubmit: (data: IBillingReceiptDetails[]) => void;
  selectedData: IBillingReceiptDetails[]
}

const Bms_billing_money_receipt = ({
  onHandleClose,
  defaultData,
  onHandleSubmit,
  selectedData
}: IProps) => {
  const formMethods = useForm<IDefaultValue>({
    defaultValues: defaultValueEmpty,
  });

  const { control, handleSubmit, setValue, watch } = formMethods;

  const { fields, append, remove } = useFieldArray({
    control,
    name: "receipt_list",
  });

  const { data: receiptModeList = [] } = useQuery<IGetReceiptModesEP[]>({
    queryKey: ["Billing"],
    queryFn: async () => {
      const res = await GetReceiptModesEP(0, "", "", true, 5, 1);
      return res?.data;
    },
  });

  console.log("defaultData--", defaultData);

  React.useEffect(() => {

    if (selectedData && selectedData?.length > 0) {
      let defData = selectedData ? [...selectedData] : [];

      if (selectedData?.length === 1) {

        if (selectedData[0].type === "PAYMENT_1") {
          defData?.push({
            ddl_receipt_mode_id: defaultData?.receipt_mode_id ?? 0,
            ddl_deposit_to_id: 0,
            txt_received_amount: "",
            type: "PAYMENT_2",
            dt_instrument_date: new Date()
          });
        } else {
          defData?.push({
            ddl_receipt_mode_id: defaultData?.selected_receipt_mode_id ?? 0,
            ddl_deposit_to_id: 0,
            txt_received_amount: defaultData?.received_amount as string ?? "",
            type: "PAYMENT_1",
            dt_instrument_date: new Date()
          });
        }

      }
      defData.sort((a, b) => {
        const numA = parseInt(a.type?.split("_")[1] || "0", 10);
        const numB = parseInt(b.type?.split("_")[1] || "0", 10);
        return numA - numB;
      });
      setValue("receipt_list", defData);
    } else {
      if (defaultData) {
        setValue("receipt_list", [
          {
            ddl_receipt_mode_id: defaultData?.selected_receipt_mode_id ?? 0,
            ddl_deposit_to_id: 0,
            txt_received_amount: defaultData?.received_amount as string ?? "",
            type: "PAYMENT_1",
            dt_instrument_date: new Date()
          },

          {
            ddl_receipt_mode_id: defaultData?.receipt_mode_id ?? 0,
            ddl_deposit_to_id: 0,
            txt_received_amount: "",
            type: "PAYMENT_2",
            dt_instrument_date: new Date()
          },
        ]);
      }
    }
  }, [defaultData]);



  const totalPayable = defaultData?.total_payable ?? 0;

  const receiptList = useWatch({
    control,
    name: "receipt_list",
  });

  const totalEntered = React.useMemo(() => {
    return (
      receiptList?.reduce(
        (sum, item) => sum + (Number(item?.txt_received_amount ?? 0)),
        0
      ) ?? 0
    );
  }, [receiptList]);

  const onHandleSubmitClick = React.useCallback(async () => {
    await handleSubmit(
      (param: IDefaultValue) => {
        const filteredList = param.receipt_list?.filter(
          (x) => Number(x?.txt_received_amount ?? 0) > 0
        );



        const modes = filteredList?.map((x) => x.ddl_receipt_mode_id);

        const hasDuplicate =
          new Set(modes.filter((m) => m !== 0)).size !==
          modes.filter((m) => m !== 0).length;

        if (hasDuplicate) {
          toast.error("Payment mode 2 should not be same as payment mode 1.");
          return;
        }

        const total = filteredList.reduce(
          (sum, x) => sum + (parseFloat(x.txt_received_amount) || 0),
          0
        );

        if (total > (defaultData?.total_payable ?? 0)) {
          toast.error("Sum of received amount cannot be greater than total payable amount.");
          return;
        }

        onHandleSubmit && onHandleSubmit(filteredList);
      },
      (param: FieldErrors<IDefaultValue>) => {
        const fieldError = (Object.keys(
          param
        )[0] as unknown) as keyof FieldErrors<IDefaultValue>;
        toast.error(param[fieldError]?.message as string);
      }
    )();
  }, [handleSubmit]);

  return (

    <LayoutSet1
      title={"Money Receipt"}
      toolbarSx={{ flex: 1 }}
      sx={{
        borderRadius: "16px",
        margin: 0,
        boxShadow: "none",
        borderColor: "divider",
      }}
      toolbar={

        <Grid container sx={{
          alignItems: "flex-end",
          width: '100%'
        }}>

          <Grid xs={6} sm={4} sx={{
            display: "flex",
            justifyContent: "flex-end"
          }}>

            <Stack direction={"row"} spacing={0.5}>

              <Tooltip title="Total Receivable Amount">
                <InputLabel
                  label={"Tot. Receivable Amt."}
                ></InputLabel>
              </Tooltip>

              <Typography component="span" fontWeight={700} color="success" level="body-sm">
                ₹{totalPayable.toFixed(2)}
              </Typography>

            </Stack>

          </Grid>

          <Grid xs={6} sm={4} sx={{
            display: "flex",
            justifyContent: "flex-end"
          }}>

            <Stack direction={"row"} spacing={0.5}>
              <Tooltip title="Sum Of Received Amount">
                <InputLabel
                  label={"Sum Of Rcvd. Amt."}
                ></InputLabel>
              </Tooltip>

              <Typography
                component="span"
                fontWeight={700}
                color={totalEntered > totalPayable ? "danger" : "success"}
                level="body-sm"
              >
                ₹{totalEntered.toFixed(2)}
              </Typography>
            </Stack>
          </Grid>

          <Grid xs={6} sm={4} sx={{
            display: "flex",
            justifyContent: "flex-end"
          }}>
            {(() => {
              const difference = totalPayable - totalEntered;
              return (
                <Stack direction={"row"} spacing={0.5}>
                  <Tooltip title="Difference Amount.">

                    <InputLabel
                      label={"Diff. Amount."}
                    ></InputLabel>
                  </Tooltip>

                  <Typography component="span" fontWeight={700}
                    color={difference < 0 ? "danger" : difference === 0 ? "neutral" : "success"} level="body-sm">
                    ₹{difference.toFixed(2)}
                  </Typography>
                </Stack>

              );
            })()}
          </Grid>


        </Grid>


      }
    >


      <FormProvider {...formMethods}>
        <DialogContent
          sx={{
            width: {
              xs: "97vw",
              md: "55vw",
              lg: "50vw",
            },
            overflow: "hidden",
            mt: "5px"
          }}
        >

          <Grid container spacing={2}>
            {fields?.map((field, index) => (
              <Grid key={field.id} xs={12} md={6}>
                <PaymentModeForm
                  modeIndex={index + 1}
                  receiptModeList={receiptModeList}
                  baseName={`receipt_list.${index}`}
                />
              </Grid>
            ))}
          </Grid>
        </DialogContent>

        <DialogActions
          sx={{
            display: "flex",
            justifyContent: "center",
            padding: 0,
          }}
        >
          <Box mt={2} display="flex" gap={2}>
            <Button onClick={onHandleClose} color="neutral">
              Cancel
            </Button>
            <Button
              type="submit"
              color="primary"
              onClick={onHandleSubmitClick}
            >
              Submit
            </Button>
          </Box>
        </DialogActions>
      </FormProvider>
    </LayoutSet1>
  );
};

export default React.memo(Bms_billing_money_receipt);
Bms_billing_money_receipt.displayName = "Bms_billing_money_receipt";