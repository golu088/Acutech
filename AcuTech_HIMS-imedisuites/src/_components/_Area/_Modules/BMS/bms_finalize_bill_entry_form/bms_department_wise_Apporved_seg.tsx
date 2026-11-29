// Bms_billing_overall_discount.tsx
import React from "react";
import {
    Grid,
    Sheet,
    Stack,
    Box,
    Option
} from "@mui/joy";
import {
    colorTealCss,
    containerSpacing2CSS
} from "@acutech_appearance/customStyle";
import { useQuery } from "@tanstack/react-query";
import { FormProvider, useFieldArray, useForm, useWatch } from "react-hook-form";
import InputRF from "@acutech_lib/InputRF";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import SelectRF from "@acutech_lib/SelectRF";
import TextAreaRF from "@acutech_lib/TextAreaRF";
import { GetEmployeesEP } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/ems_employees";
import { GetAllUsersEP } from "@acutech_WEP_GLOBAL/SYM/sym_user_login_web_page_activityWEB/sym_user_login_web_page_activityWEB";
import { toast } from "react-toastify";

type AddtionalFieldType = "DISCOUNT_APPROVED" | "DISCOUNT_GIVEN" | "PASSWORD"

const CustomSheet = React.memo(
    ({ children, title }: { children: React.ReactNode; title: string }) => {
        return (
            <Sheet
                variant="outlined"
                color="neutral"
                sx={{ p: 0.5, borderRadius: "8px", height: '100%' }}

            >
                <Box>
                    <Stack direction={"column"} spacing={0.5}>
                        <FormLabelAT sx={colorTealCss}>{title}</FormLabelAT>
                    </Stack>
                    {children}
                </Box>
            </Sheet>
        );
    }
);

CustomSheet.displayName = "CustomSheet";
interface IDiscountTypes {

    ddl_discount_approved_by?: number | null,
    txt_notes?: string,
    txt_given_by?: number | null,
    txt_password?: string,
    txt_user_name?: string,
    total_discount?: number,
    discount_type_code?: string,
    discount_type_name?: string,


}

interface IDefaultValue {
    active_Discount_Types?: IDiscountTypes[];
}

const defaultValue: IDefaultValue = {
    active_Discount_Types: [{
        "total_discount": 0,
        "ddl_discount_approved_by": null,
        "txt_notes": "",
        "txt_given_by": null,
        "txt_password": "",
        "txt_user_name": ""
    }],
};




interface IProps {
    initialAPIData?: any[];
    SessionUser?: any;
}

const Bms_department_wise_Apporved_seg = (
    {
        ref,
        initialAPIData,
        SessionUser
    }: IProps & {
        ref?: React.RefObject<unknown>;
    }

) => {
    const [shouldFocusErrors, setshouldFocusErrors] = React.useState(true)

    const formMethods = useForm<IDefaultValue>({
        mode: "onBlur",

        defaultValues: defaultValue, shouldFocusError: shouldFocusErrors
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
    const listData = useWatch({ name: "list_data" });
    const { fields: active_Discount_Types, update: updateProgress } = useFieldArray({
        control,
        name: "active_Discount_Types",
    });
    const activeDiscountTypes = React.useMemo(() => {
        if (!Array.isArray(listData) || !Array.isArray(initialAPIData)) return [];

        const typeMap = new Map();

        listData.forEach((dept: any) => {
            const apiDept = initialAPIData.find(
                (orig: any) => orig.department_code === dept.department_code
            );

            if (!apiDept) return;

            // Check if any department discount amount or rate changed
            const changedDiscounts = dept.department_discounts?.filter((disc: any, i: number) => {
                const apiDisc = apiDept.department_discounts?.find(
                    (d: any) => d.discount_type_code === disc.discount_type_code
                );

                if (!apiDisc) return false;

                const amountChanged =
                    parseFloat(disc.discount_amount ?? 0) !== parseFloat(apiDisc.discount_amount ?? 0);
                const rateChanged =
                    parseFloat(disc.discount_rate_percent ?? 0) !==
                    parseFloat(apiDisc.discount_rate_percent ?? 0);

                return amountChanged || rateChanged;
            });

            // Only process those departments where discount changed
            if (changedDiscounts?.length > 0) {
                changedDiscounts.forEach((disc: any) => {
                    const { discount_type_code, discount_type_name, discount_amount } = disc;
                    const amount = parseFloat(discount_amount ?? 0);

                    if (discount_type_code) {
                        if (!typeMap.has(discount_type_code)) {
                            typeMap.set(discount_type_code, {
                                discount_type_code,
                                discount_type_name,
                                total_discount: amount,
                                departments: [dept.department_code],
                            });
                        } else {
                            const prev = typeMap.get(discount_type_code);
                            typeMap.set(discount_type_code, {
                                ...prev,
                                total_discount: prev.total_discount + amount,
                                departments: Array.from(new Set([...prev.departments, dept.department_code])),
                                // departments: [...new Set([...prev.departments, dept.department_code])],
                            });
                        }
                    }
                });
            }
        });

        return Array.from(typeMap.values());
    }, [listData, initialAPIData]);
    React.useEffect(() => {
        if (activeDiscountTypes) {
            setValue("active_Discount_Types", activeDiscountTypes ?? []);
        }
    }, [activeDiscountTypes]);
    // console.log("activeDiscountTypes", activeDiscountTypes);
    const { data: EmployeeData } = useQuery({
        queryKey: ['EmployeeDataForDiscount'],
        queryFn: async () => {
            return await GetEmployeesEP('AUTHORIZED_FOR_DISCOUNT', true, 5, 1)
        },
    });
    const { data: UserData } = useQuery({
        queryKey: ['UserDataDiscount'],
        queryFn: async () => {
            return await GetAllUsersEP(0, true, 5, 1, '')
        },
    })
    // const activeDiscountTypes = React.useMemo(() => {
    //     if (!Array.isArray(listData)) return [];

    //     const typeMap = new Map();

    //     listData?.forEach((dept: any) => {
    //         dept?.department_discounts?.forEach((disc: any) => {
    //             const { discount_type_code, discount_type_name, discount_amount } = disc || {};
    //             const amount = parseFloat(discount_amount ?? 0);

    //             // Only count if there’s an active discount
    //             if (amount > 0 && discount_type_code) {
    //                 if (!typeMap.has(discount_type_code)) {
    //                     typeMap.set(discount_type_code, {
    //                         discount_type_code,
    //                         discount_type_name,
    //                         total_discount: amount,
    //                         departments: [dept.department_code],
    //                     });
    //                 } else {
    //                     const prev = typeMap.get(discount_type_code);
    //                     typeMap.set(discount_type_code, {
    //                         ...prev,
    //                         total_discount: prev.total_discount + amount,
    //                         departments: [...new Set([...prev.departments, dept.department_code])],
    //                     });
    //                 }
    //             }
    //         });
    //     });

    //     return Array.from(typeMap.values());
    // }, [listData]);

    React.useImperativeHandle(ref, () => ({
        DepDiscountType: async () => {
            let isValidated = true;
            let params: IDiscountTypes[] = [];

            await handleSubmit(
                (param: IDefaultValue) => {
                    const rawRows = param?.active_Discount_Types ?? [];

                    const indexWhereDiscountApplied = rawRows.findIndex(
                        (row) => Number(row?.total_discount) > 0
                    );

                    if (indexWhereDiscountApplied !== -1) {
                        params = [rawRows[indexWhereDiscountApplied]];
                    } else {
                        isValidated = false;
                        toast.error("No discount applied in any row.");
                    }
                },
                (errors) => {
                    isValidated = false;

                    const rawRows = getValues("active_Discount_Types") ?? [];
                    const errorRows = errors?.active_Discount_Types ?? [];

                    const indexWhereDiscountApplied = rawRows.findIndex(
                        (row) => Number(row?.total_discount) > 0
                    );

                    if (indexWhereDiscountApplied === -1) {
                        toast.error("No discount applied in any row.");
                        return;
                    }

                    const rowError = errorRows[indexWhereDiscountApplied];

                    if (!rowError) {
                        params = [rawRows[indexWhereDiscountApplied]];
                        isValidated = true;
                        return;
                    }

                    const firstErrorKey = Object.keys(rowError)[0] as keyof IDiscountTypes;
                    const fieldError = rowError[firstErrorKey];
                    const message =
                        typeof fieldError === "object" && "message" in fieldError
                            ? String(fieldError.message)
                            : typeof fieldError === "string"
                                ? fieldError
                                : "Validation error";

                    toast.error(message);


                }
            )();

            return { isValidated, params };
        },
    }));
    console.log("active_Discount_Types", active_Discount_Types);
    return (
        <FormProvider {...formMethods}>
            <Grid
                container sx={{ ...containerSpacing2CSS }}>
                {activeDiscountTypes?.length === 0 ? (
                    <Grid xs={12} sm={12} md={12}>
                        <CustomSheet title={"Department Wise Approved Discount"}>
                            <Grid container sx={{ ...containerSpacing2CSS }}>
                                <Grid xs={12} sm={2} md={3} lg={3}  >
                                    <Stack direction={"row"} spacing={0.5}>
                                        <FormLabelAT >Discount Amount:</FormLabelAT>
                                        <FormLabelAT>Rs.4567</FormLabelAT></Stack>
                                </Grid>
                                <Grid xs={12} sm={2} md={3} lg={3}  >
                                    <Stack direction={"row"} spacing={0.5}>
                                        <FormLabelAT >Given By:</FormLabelAT>
                                        <FormLabelAT>Mr.Ram Singh</FormLabelAT>
                                    </Stack>

                                </Grid>
                                <Grid xs={12} sm={2} md={3} lg={3}  >
                                    <Stack direction={"row"} spacing={0.5}>

                                        <FormLabelAT >Approved By:</FormLabelAT>
                                        <FormLabelAT>Mr.Ram Singh</FormLabelAT>
                                    </Stack>
                                </Grid>
                                <Grid xs={12} sm={2} md={3} lg={3}  >
                                    <Stack direction={"row"} spacing={0.5}>

                                        <FormLabelAT >Given On:</FormLabelAT>
                                        <FormLabelAT>11/12/25</FormLabelAT>
                                    </Stack>
                                </Grid>
                            </Grid>
                        </CustomSheet>
                    </Grid>
                ) : (active_Discount_Types?.map((disc, idx) => (
                    <Grid xs={12} sm={12} md={12} key={disc.discount_type_code}>
                        <CustomSheet title={`${disc.discount_type_name} Approval`}>
                            <Grid container sx={{ ...containerSpacing2CSS }}>
                                <Grid xs={12} sm={2} md={1.2} lg={1.2}  >
                                    <FormLabelAT sx={{ justifyContent: "flex-end" }}>Discount Amount</FormLabelAT>
                                    <FormLabelAT sx={{ fontWeight: "bold", justifyContent: "flex-end" }}>{disc.total_discount}</FormLabelAT>
                                </Grid>
                                {/* {columns?.ddl_discount_approved_by?.column_visibility && ( */}
                                <Grid xs={12} sm={6} md={2} lg={2}  >
                                    <SelectRF
                                        name={`active_Discount_Types.${idx}.ddl_discount_approved_by`}
                                        // name={"ddl_discount_approved_by"}
                                        title={"Aprroved By"}
                                        label={"Aprroved By"}
                                        placeholder={"--Select Aprroved By--"}
                                    // tabIndex={
                                    //     columns?.ddl_discount_approved_by?.column_sequence_no + 1
                                    // }
                                    // rules={fieldValidations("DISCOUNT_APPROVED")}
                                    // isRequired={columns?.ddl_discount_approved_by?.column_not_null}
                                    >
                                        <Option value={null}>{"--Select--"}</Option>
                                        {
                                            EmployeeData?.data?.map((data: { employee_id: number, employee_Name: string }) =>
                                                <Option key={data.employee_id} value={data.employee_id}>{data.employee_Name}</Option>
                                            )
                                        }
                                    </SelectRF>
                                </Grid>
                                {/* )}

                                    {columns?.ddl_discount_given_by?.column_visibility && ( */}
                                <Grid xs={12} sm={6} md={2}   >
                                    <SelectRF
                                        name={`active_Discount_Types.${idx}.txt_given_by`}
                                        // name={"txt_given_by"}
                                        title={"Given By"}
                                        label={"Given By"}
                                        placeholder={"--Select Given By--"}
                                    // tabIndex={columns?.ddl_discount_given_by?.column_sequence_no + 1}
                                    // rules={fieldValidations("DISCOUNT_GIVEN")}
                                    // isRequired={columns?.ddl_discount_given_by?.column_not_null}
                                    >
                                        <Option value={null}>{"--Select--"}</Option>
                                        {
                                            UserData?.data?.map((data: { user_id: number, user_name: string }) =>
                                                <Option key={data.user_id} value={data.user_id}>{data.user_name}</Option>
                                            )
                                        }
                                    </SelectRF>
                                </Grid>
                                {/* )}
                                    {columns?.txt_password?.column_visibility && SessionUser?.user_id !== WatchDiscountGiven && ( */}
                                <Grid xs={12} sm={6} md={2} >
                                    <InputRF
                                        name={`active_Discount_Types.${idx}.txt_password`}
                                        // name={"txt_password"}
                                        title={"Password"}
                                        label={"Password"}
                                        placeholder={"Enter Password"}
                                        // tabIndex={columns?.txt_password?.column_sequence_no + 1}
                                        // rules={fieldValidations("PASSWORD")}
                                        // isRequired={SessionUser?.user_id === WatchDiscountGiven ? false : columns?.txt_password?.column_not_null}
                                        type="password"
                                    ></InputRF>
                                </Grid>
                                {/* )}
                                    {columns?.txt_notes?.column_visibility && ( */}
                                <Grid xs={12} sm={6} md={4.6}    >
                                    <TextAreaRF
                                        name={`active_Discount_Types.${idx}.txt_notes`}
                                        // name={"txt_notes"}
                                        title={"Notes"}
                                        label={"Notes"}
                                        placeholder={"Enter Notes"}
                                    // tabIndex={columns?.txt_notes?.column_sequence_no + 1}
                                    // rules={fieldValidations("PRICE_LIST_ID")}
                                    // isRequired={columns?.txt_notes?.column_not_null}
                                    ></TextAreaRF>
                                </Grid>
                                {/* )} */}
                            </Grid>
                        </CustomSheet>
                    </Grid>))
                )}




            </Grid>
        </FormProvider>
    );
};

Bms_department_wise_Apporved_seg.displayName = "Bms_department_wise_Apporved_seg";
export default React.memo(Bms_department_wise_Apporved_seg);
