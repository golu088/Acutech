"use client";
import * as React from "react";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { Alert, Grid, IconButton, Option, Stack, Tooltip, Typography } from "@mui/joy";
import InputRF from "@acutech_lib/InputRF";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import { SxProps } from "@mui/joy/styles/types";
import DateTimePickerRF from "@acutech_lib/DateTimePickerRF";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import SelectRF from "@acutech_lib/SelectRF";
import TextAreaRF from "@acutech_lib/TextAreaRF";
import { useQuery } from "@tanstack/react-query";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import { IQuickCode } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/Isym_quick_codesWEB";
import { iconSize_13px } from "@acutech_appearance/iconSize";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import { toast } from "react-toastify";
import { vsCheckSelect } from "@acutech_utils/validationSchema";
import { vsCheckDate } from "../../../../../_utils/validationSchema";
interface IProps {
    isNav: boolean
    creditmemo_number?: string
    mCreditDetails?: IDefault
}
export interface IDefault {
    ddl_credit_reason: string | null
    txt_remarks?: string | null
    dt_creditmemo_date?: Date | string | null

}
const initValues: IDefault = {
    ddl_credit_reason: '',
    txt_remarks: "",
    dt_creditmemo_date: new Date()

}
const Bms_credit_memo_details_seg = (
    {
        ref,
        ...props
    }: IProps & {
        ref?: React.RefObject<unknown>;
    }
) => {
    const formMethods = useForm<IDefault>({
        defaultValues: initValues,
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
    const { data: Reason } = useQuery({
        queryKey: ["Reason", "BMS_CREDIT_MEMO_REASON_CODES"],
        refetchOnWindowFocus: false,
        queryFn: async () => {
            const res = await GetQuickCodesEP("BMS_CREDIT_MEMO_REASON_CODES", true, 5, 1);
            return res?.data;
        },
    });
    const handleCopyClick = async () => {
        const data = props?.creditmemo_number;
        try {
            await navigator.clipboard.writeText(data ?? "");
            toast.success("Coipied!");
        } catch (err) {
            toast.error("Failed to copy!");
        }
    };
    React.useEffect(() => {
        if (props?.mCreditDetails) {
            reset({ ...props?.mCreditDetails })
        }
    }, [props?.mCreditDetails])
    React.useImperativeHandle(ref, () => ({
        getData: async () => {
            let isValidated = true;
            var param = initValues;
            await handleSubmit(
                (param1: IDefault) => {
                    param = param1
                },
                (param: FieldErrors<IDefault>) => {
                    isValidated = false;
                    const fieldError = Object.keys(param)[0] as unknown as IDefault;
                    const eProperty = fieldError as unknown as keyof FieldErrors<IDefault>;
                    toast.error(param[eProperty]?.message);
                }
            )();
            return { isValidated, param };
        },
        clearAll: async () => {
            setFocus("ddl_credit_reason")
            reset({
                ddl_credit_reason: '',
                txt_remarks: "",
                dt_creditmemo_date: new Date()

            });
        }

    }), []);
    return (
        <FormProvider {...formMethods}>
            <LayoutSet1 title={"Credit Memo Details"} toolbar={
                <Stack
                    direction={"row"}
                    sx={{
                        display: "flex",
                    }}
                    gap={1}
                    about={"accordionToolbarContainer"}
                >
                    {props?.isNav && props?.creditmemo_number && (
                        <React.Fragment>
                            <FormLabelAT>{"CreditMemo No. :"}</FormLabelAT>
                            <Alert
                                color="primary"
                                variant="solid"
                                size="sm"
                                sx={{
                                    py: 0,
                                    "&.MuiAlert-root": { paddingRight: 0 },
                                }}
                                endDecorator={
                                    <Tooltip arrow title={"Copy CreditMemo Number"}>
                                        <IconButton
                                            onClick={() => handleCopyClick()}
                                            sx={{
                                                color: "white",
                                                "&:hover": { color: "teal" },
                                            }}
                                        >
                                            <ContentCopyIcon
                                                sx={{
                                                    ...iconSize_13px,
                                                }}
                                            />
                                        </IconButton>
                                    </Tooltip>
                                }
                            >
                                <Tooltip
                                    arrow
                                    title={"CreditMemo Number"}
                                >
                                    <Typography level="body-xs" sx={{ color: "white" }}>
                                        {props?.creditmemo_number}
                                    </Typography>
                                </Tooltip>
                            </Alert>
                        </React.Fragment>
                    )}


                    <FormLabelAT style={{ marginRight: "-12px" }}>
                        {"CreditMemo Date"} :
                    </FormLabelAT>

                    <DateTimePickerRF
                        name={"dt_creditmemo_date"}
                        label={null}
                        format="dd/MM/yyyy HH:mm"
                        maxDate={new Date()}
                        maxTime={new Date()}
                        formControlSx={{
                            "& .MuiInput-root": {
                                width: "100%",
                            },
                        }}
                        isRequired={true}
                        rules={{ ...vsCheckDate("Credit Date") }}
                        ampm={false}
                        disabled={props?.isNav}
                    ></DateTimePickerRF>


                </Stack>
            }>
                <Grid container sx={containerSpacing2CSS}>
                    <Grid sm={3} xs={12}  >
                        <SelectRF name="ddl_credit_reason" label={"Credit Reason"}
                            rules={{ ...vsCheckSelect("Credit Reason") }}
                            isRequired={true}
                            disabled={props?.isNav}
                        >

                            {Reason?.map((data: IQuickCode) => (
                                <Option key={data.value} value={data.value}>
                                    {data.description}
                                </Option>
                            ))}
                        </SelectRF>
                    </Grid>
                    <Grid sm={9} xs={12}  >
                        <TextAreaRF name="txt_remarks" label={"Remarks"} autoComplete="off" disabled={props?.isNav} >

                        </TextAreaRF>
                    </Grid>
                </Grid>
            </LayoutSet1>
        </FormProvider>
    )
}
export default React.memo(Bms_credit_memo_details_seg)
Bms_credit_memo_details_seg.displayName = 'Bms_credit_memo_details_seg'
