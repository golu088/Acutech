
import { CSSInputStartDecorator } from "@acutech_appearance/customStyle";
import LayoutSet1 from "@acutech_LAYOUTS/LayoutSet1";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";
import { decoraterSx } from "@acutech_modules/BMS/bms_billing/bms_billing_item_entry_sgm";
import { customLayoutSet3Sx, titleContainerSx } from "@acutech_modules/BMS/bms_billing/bms_billing_section";
import { IQuickCode } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/Isym_quick_codesWEB";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import { Grid, Option, Stack, Tooltip, Typography } from "@mui/joy";
import { SxProps } from "@mui/material";
import { useQuery } from "@tanstack/react-query";

import * as React from "react";
import { FormProvider, useForm } from "react-hook-form";
import { IRegistrationFormTabDetails } from "./Ipus_item_shipment_form";
const gridSx: SxProps = {
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-end",
};
export interface IBillingSummary {
  total_amount?: number;
  payable_amount?: number;
  round_off?: number;
  total_discount?: number;
  item_discount?: number;
  mou_discount?: number;
  disallow_discount?: number;
  header_discount?: number;
  tax_amount?: number;
  after_discount?: number;
  charge?: number;
  billing_amount?: number;

}



const stackSx: SxProps = {
    alignItems: "end",
};

interface ICustomTypographyDefVal {
    txt_input: string;
}
const CustomTypography = React.memo(
    ({
        label,
        value,
        sxLabel,
        sxValue,
        order,
        tooltip,
        isMoney = true,
    }: {
        label: string;
        value: string | React.ReactNode;
        sxLabel?: SxProps;
        sxValue?: SxProps;
        order?: number;
        tooltip?: string;
        isMoney?: boolean;
    }) => {
        const formMethods = useForm<ICustomTypographyDefVal>({
            mode: "onBlur",
            defaultValues: { txt_input: "0.00" },
        });

        const {
            setValue,
            formState: { isValid: fromIsValid },
        } = formMethods;

        React.useEffect(() => {
            setValue("txt_input", Number(value ?? 0)?.toFixed(2) ?? "0.00");
        }, [value]);

        return (
            <FormProvider {...formMethods}>
                <Stack
                    direction={"row"}
                    sx={{
                        order,
                        alignSelf: "end",
                        ...stackSx,
                    }}
                >
                    <Typography
                        sx={{
                            fontSize: { xs: "12px", lg: "11px" },
                            fontWeight: 600,
                            alignSelf: "center",
                            lineHeight: 1.2,
                            textAlign: "end",
                            ...sxLabel,
                            minWidth: { md: "80px", lg: "75px" },
                        }}
                    >
                        {label}
                    </Typography>

                    <Typography
                        sx={{
                            fontSize: { xs: "12px", lg: "11px" },
                            fontWeight: 600,
                            alignSelf: "center",
                            lineHeight: 1.2,
                            minWidth: "10px",
                            textAlign: "center",
                        }}
                    >
                        {":"}
                    </Typography>
                    <Tooltip title={tooltip ?? ""} arrow>
                        <InputRF
                            name={"txt_input"}
                            variant="outlined"
                            disabled={true}
                            value={(value as string) ?? ""}
                            rootSx={{
                                "&.Mui-disabled": {
                                    backgroundColor: "#eee !important",
                                    color: "#000 !important",
                                    border: "1px solid #ccc !important",
                                    cursor: "not-allowed !important",
                                },
                                textAlign: "right",
                            }}
                        />
                    </Tooltip>
                </Stack>
            </FormProvider>
        );
    }
);
const InputLabel = React.memo(
    ({ label, labelSx }: { label?: string; labelSx?: SxProps }) => {
        return (
            <Stack direction={"row"}>
                <FormLabelAT
                    sx={{ minWidth: "49px", justifyContent: "flex-end", ...labelSx }}
                >
                    {label}
                </FormLabelAT>
                <FormLabelAT sx={{ margin: "0px 5px" }}>:</FormLabelAT>
            </Stack>
        );
    }
);

InputLabel.displayName = "InputLabel";
export interface IDetailsDefValue {

}
const defaultValue: IDetailsDefValue = {}
interface IProps { 
     summary: {
    billedAmount: number;
    discountAmount: number;
    taxAmount: number;
    payableAmount: number;
  };
  tab_shipment_bill_details : IRegistrationFormTabDetails | undefined
}
const Pus_item_shipment_form_billing_sgm = ({
    ref,
    summary,
    tab_shipment_bill_details
}: IProps & {
    ref: React.RefObject<unknown>;
    // billItemRef: React.RefObject<IBillingItemRef | null>;
}) => {

    const formMethods = useForm<IDetailsDefValue>({
        defaultValues: defaultValue,
    });

    const { data: discountType } = useQuery({
        queryKey: ["DISCOUNT_TYPE", "Discount Type"],
        refetchOnWindowFocus: false,
        queryFn: async () => {
            const res = await GetQuickCodesEP("DISCOUNT_TYPE", true, 5, 1);
            return res?.data;
        },
    });
   const getDiscountOnTypeList = React.useMemo(() => {
  const fValue =
    tab_shipment_bill_details?.columns?.txt_discount?.column_filter_values;

  if (!fValue) return [];

  try {
    return JSON.parse(fValue);
  } catch (e) {
    console.error("Invalid JSON:", fValue);
    return [];
  }
}, [tab_shipment_bill_details?.columns?.txt_discount?.column_filter_values]);
const columns = tab_shipment_bill_details?.columns;
console.log("columns121",tab_shipment_bill_details)
    return (
        <React.Fragment>
            <FormProvider {...formMethods}>
                <LayoutSet1
                    title={tab_shipment_bill_details?.tab_display_name_1}
                    toolbarSx={{
                        flexGrow: 1,
                    }}
                    sx={customLayoutSet3Sx}
                    titleContainerSx={titleContainerSx}
                    showDivider={false}

                >
                    <Grid
                        container
                        sx={{
                            ".MuiFormControl-root": {
                                display: "grid",
                            },
                        }}
                    >


                        <Grid
                            container
                            xs={12}
                            md={4.5}
                            lg={3}
                            spacing={0.5}
                            sx={{
                                "& .MuiInput-input": {
                                    paddingRight: "6px",
                                },
                                "& .MuiSelect-root": decoraterSx,
                            }}
                        >
                            {columns?.txt_discount?.column_visibility && (
                            <Grid
                                xs={12}
                                sx={{
                                    ...CSSInputStartDecorator,
                                    // display: "flex",
                                    // flexDirection: "row",
                                }}
                                order={columns?.txt_discount?.column_sequence_no}
                            >
                                <InputLabel
                                    label={columns?.txt_discount?.column_display_name_1}
                                ></InputLabel>

                                <InputRF
                                    name="txt_discount_value"
                                    // rules={fieldValidations("TXT_DISCOUNT_VALUE")}
                                 isRequired={columns?.txt_discount?.column_not_null}
                                    //readOnly={isDiscountFieldLocked}
                                    //  readOnly={true}
                                    
                                    thousand_separator
                                    //onBlur={onHandleAmountBlur}
                                    endDecorator={

                                        <SelectRF
                                            name="ddl_discount_type"
                                            title={
                                                ""
                                                //columns?.ddl_discount_type?.column_tool_tip ?? ""
                                            }
                                              sx={{
        width: 140,
        minWidth: 140,
        maxWidth: 140,
        flexShrink: 0,
    }}
                                            // rules={fieldValidations("DDL_DISCOUNT_TYPE")}
                                            isRequired={
                                                ""
                                                // columns?.ddl_discount_type?.column_not_null
                                            }
                                        //disabled={isDiscountFieldLocked}
                                        // disabled={true}
                                        //sx={inputStartDecorator1CSS}
                                        >
                                            {discountType?.map((data: IQuickCode) => (
                                                <Option key={data.value} value={data.value}>
                                                    {data.description}
                                                </Option>
                                            ))}
                                        </SelectRF>

                                    }
                                  startDecorator={
                                      <SelectRF
                                            name="ddl_discount_on_type"
                                            title={
                                                ""
                                                //columns?.ddl_discount_type?.column_tool_tip ?? ""
                                            }
                                              sx={{
        width: 55,
        minWidth: 55,
        maxWidth: 55,
        flexShrink: 0,
    }}
                                            // rules={fieldValidations("DDL_DISCOUNT_TYPE")}
                                            isRequired={
                                                ""
                                                // columns?.ddl_discount_type?.column_not_null
                                            }
                                        //disabled={isDiscountFieldLocked}
                                        // disabled={true}
                                        //sx={inputStartDecorator1CSS}
                                        >
                                             {getDiscountOnTypeList?.map(
                                                                                (x: { label: string; value: string }) => (
                                                                                  <Option key={x.value} value={x.value}>
                                                                                    {x.label}
                                                                                  </Option>
                                                                                ),
                                                                              )}
                                        </SelectRF>
                                  }
                                />
                            </Grid>

                             )} 


                            <Grid
                                xs={12}
                                sx={{
                                    ...CSSInputStartDecorator,
                                    display: "flex",
                                    flexDirection: "row",
                                }}
                            >

                            </Grid>


                        </Grid>



                        <Grid
                            container
                            xs={12}
                            md={12}
                            lg={9}
                            // lg={billType !== "IPD" && billDetails?.is_return_bill !== true ? 10 : 12}
                            spacing={{ xs: 0.5, md: 0.5 }}
                        >
{columns?.txt_total_discount?.column_visibility && (
                          
                            <Grid xs={4} sm={3} md={6} lg={3} sx={gridSx}>
                                <CustomTypography
                                    label={columns?.txt_total_discount?.column_display_name_1 ?? ''}
                                  tooltip={columns?.txt_total_discount?.column_tool_tip ?? ""}
                                     value={summary.discountAmount.toFixed(2)}
                                ></CustomTypography>
                            </Grid>
)} 

{columns?.txt_total_tax?.column_visibility && (
                            <Grid xs={4} sm={3} md={6} lg={3} sx={gridSx}>
                                <CustomTypography
                                    label={columns?.txt_total_tax?.column_display_name_1}
                                    // tooltip={columns?.lbl_total_amt?.column_tool_tip ?? ""}
                                     value={summary.taxAmount.toFixed(2)}
                                ></CustomTypography>
                            </Grid> )} 

                            {columns?.txt_total_bill?.column_visibility && (
                            <Grid xs={4} sm={3} md={6} lg={3} sx={gridSx}>
                                <CustomTypography
                                    label={
                                        columns?.txt_total_bill?.column_display_name_1
                                    }
                                    // tooltip={columns?.lbl_payable_amt?.column_tool_tip ?? ""}
                                    value={summary.billedAmount.toFixed(2)}
                                ></CustomTypography>
                            </Grid>
                            )}






{columns?.txt_total_payable?.column_visibility && (
                            <Grid xs={4} sm={3} md={6} lg={3} sx={gridSx}>
                                <CustomTypography
                                    label={
                                        columns?.txt_total_payable?.column_display_name_1
                                    }
                                    // tooltip={columns?.lbl_payable_amt?.column_tool_tip ?? ""}
                                    value={summary.payableAmount.toFixed(2)}
                                ></CustomTypography>
                            </Grid>
)}







                        </Grid>
                    </Grid>
                </LayoutSet1>
            </FormProvider>

        </React.Fragment>

    );
};

export default React.memo(Pus_item_shipment_form_billing_sgm);
Pus_item_shipment_form_billing_sgm.displayName = "Pus_item_shipment_form_billing_sgm";
// CustomTypography.displayName = "CustomTypography";