import * as React from "react";
import {
    useFloating,
    offset,
    flip,
    shift,
    autoUpdate,
    arrow,
    FloatingPortal,
    FloatingArrow,
    FloatingFocusManager,
} from "@floating-ui/react";
import {
    Button,
    Typography,
    Stack,
    Card,
    AutocompleteOption,
} from "@mui/joy";
import { FormProvider, useForm } from "react-hook-form";
import AutoCompleteRF from "@acutech_lib/AutoCompleteRF";
import { useQuery } from "@tanstack/react-query";
import { GetEmployeesAgainstEmpTypeEP } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/ems_employees";
import { IEmployees1 } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/Iems_employeesWEB";
import { IItemDiscountRow } from "../Ibms_billing";
import { GetCommonValueEP } from "@acutech_WEP_GLOBAL/BMS/bms_commonsWEB/bms_commonsWEB";

const ARROW_WIDTH = 15;
const ARROW_HEIGHT = 10;

const BmsDiscountApprovalFloating = ({
    anchorEl,
    open,
    discounts,
    onClose,
    onSubmit,
}: any) => {

    const arrowRef = React.useRef(null);

    const { data: discountTypeList, isLoading } = useQuery<IItemDiscountRow[]>({
        queryKey: ["DISCOUNT_TYPE_LINE"],
        queryFn: async () => {
            const res = await GetCommonValueEP("DISCOUNT_TYPE_LINE", true, 5, 1);
            return res?.data;
        },
    });

    const { data: employeeList, isLoading: isEmployeeLoading } = useQuery({
        queryKey: ["employeeList", "item_lavel"],
        queryFn: async () => {
            const res = await GetEmployeesAgainstEmpTypeEP(
                0, "", 0, "", 0, "", "DISCOUNT_EMPLOYEES", true, 5, 1
            );
            return res?.data;
        },
    });

    const { refs, floatingStyles, context, middlewareData } = useFloating({
        open,
        middleware: [
            offset(6),
            flip({ fallbackAxisSideDirection: "start", crossAxis: true }),
            shift(),
            arrow({ element: arrowRef }),
        ],
        whileElementsMounted: autoUpdate,
    });

    React.useEffect(() => {
        if (anchorEl) refs.setReference(anchorEl);
    }, [anchorEl, refs]);

    const formMethods = useForm({ mode: "onChange" });
    const { handleSubmit, setValue, watch } = formMethods;

    // ✅ Unique discount types sirf jinki discount_amount > 0 ho aur MOU_DISC na ho
    const uniqueDiscountTypes = React.useMemo(() => {
        if (!discounts) return [];

        const seen = new Set<number>();
        const result: { discount_type_id: number; label: string }[] = [];

        discounts.forEach((row: any) => {
            if (
                row.code === "MOU_DISC" ||
                Number(row.discount_amount ?? 0) === 0
            ) return;

            if (!seen.has(row.discount_type_id)) {
                seen.add(row.discount_type_id);
                const label =
                    discountTypeList?.find((x) => x?.id === row.discount_type_id)?.value ??
                    row.value ??
                    `Type ${row.discount_type_id}`;
                result.push({ discount_type_id: row.discount_type_id, label });
            }
        });

        return result;
    }, [discounts, discountTypeList]);

    // ✅ Pre-fill: agar pehle se approved_by set hai toh form mein bhar do (first match per type)
    React.useEffect(() => {
        uniqueDiscountTypes.forEach(({ discount_type_id }) => {
            const existingRow = discounts?.find(
                (row: any) =>
                    row.discount_type_id === discount_type_id &&
                    row.ddl_discount_approved_by
            );
            if (existingRow?.ddl_discount_approved_by) {
                setValue(`approval_type_${discount_type_id}`, existingRow.ddl_discount_approved_by);
            }
        });
    }, [discounts, uniqueDiscountTypes]);

    const values = watch();

    // ✅ Valid check: har unique type ke liye approval select hona chahiye
    const isValid = React.useMemo(() => {
        return uniqueDiscountTypes.every(({ discount_type_id }) =>
            values?.[`approval_type_${discount_type_id}`]?.employee_id
        );
    }, [values, uniqueDiscountTypes]);

    if (!open) return null;

    // ✅ Submit: ek type ka approval us type ke SAARE discount rows mein apply karo
    const handleFinalSubmit = (data: any) => {
        const updated = discounts?.map((row: any) => {
            if (
                row.code === "MOU_DISC" ||
                Number(row.discount_amount ?? 0) === 0
            ) {
                return { ...row, sequence_number: 1, billing_discount_id: 0 };
            }

            const approvedBy = data[`approval_type_${row.discount_type_id}`] ?? null;

            return {
                ...row,
                ddl_discount_approved_by: approvedBy,
                sequence_number: 1,
                billing_discount_id: 0,
            };
        });

        onSubmit(updated);
    };

    return (
        <FloatingPortal>
            <FloatingFocusManager context={context} modal={false}>
                <div
                    ref={refs.setFloating}
                    style={{ zIndex: 1200, ...floatingStyles }}
                >
                    <FloatingArrow
                        ref={arrowRef}
                        context={context}
                        width={ARROW_WIDTH}
                        height={ARROW_HEIGHT}
                        fill="#ee0909"
                        style={{
                            position: "absolute",
                            left: middlewareData.arrow?.x ?? "",
                            top: middlewareData.arrow?.y ?? "",
                        }}
                    />

                    <FormProvider {...formMethods}>
                        <Card
                            variant="outlined"
                            sx={{
                                p: 1.5,
                                minWidth: 320,
                                borderWidth: "1px",
                                borderColor: "#ee0909",
                                boxShadow: "0 4px 10px rgba(0,0,0,0.12)",
                                backgroundColor: "#fff",
                                '& .base-Popper-root': { zIndex: 99999 },
                            }}
                        >
                            <Typography level="title-sm" color="danger">
                                Approval Required
                            </Typography>

                            <Stack spacing={1} mt={1}>
                                {/* ✅ Sirf unique discount types ke liye ek-ek autocomplete */}
                                {uniqueDiscountTypes.map(({ discount_type_id, label }) => (
                                    <AutoCompleteRF<IEmployees1>
                                        key={`discount_type_${discount_type_id}`}
                                        name={`approval_type_${discount_type_id}`}
                                        label={`Discount Approved By (${label})`}
                                        pLoading={isEmployeeLoading}
                                        isVirtualization={true}
                                        optionList={employeeList ?? []}
                                        isRequired={true}
                                        ListboxProps={{
                                            style: { zIndex: 3000 },
                                        }}
                                        slotProps={{
                                            popper: {
                                                container: refs.floating.current,
                                                disablePortal: false,
                                            },
                                        }}
                                        getOptionLabel={(opt: any) => opt.employee_name ?? ""}
                                        isOptionEqualToValue={(opt: any, val: any) =>
                                            opt.employee_id === val.employee_id
                                        }
                                        rules={{
                                            required: "Discount Approved By Required",
                                        }}
                                        renderOption={(
                                            props: Omit<React.HTMLAttributes<HTMLLIElement>, "color">,
                                            option: IEmployees1
                                        ) => (
                                            <AutocompleteOption
                                                {...props}
                                                key={`${option.employee_name}_${option?.employee_id}`}
                                            >
                                                {option.employee_name}
                                            </AutocompleteOption>
                                        )}
                                    />
                                ))}
                            </Stack>

                            <Stack direction="row" justifyContent="flex-end" mt={1} spacing={1}>
                                <Button size="sm" variant="plain" onClick={onClose}>
                                    Cancel
                                </Button>
                                <Button
                                    size="sm"
                                    disabled={!isValid}
                                    onClick={handleSubmit(handleFinalSubmit)}
                                >
                                    Apply & Add
                                </Button>
                            </Stack>
                        </Card>
                    </FormProvider>
                </div>
            </FloatingFocusManager>
        </FloatingPortal>
    );
};

export default BmsDiscountApprovalFloating;