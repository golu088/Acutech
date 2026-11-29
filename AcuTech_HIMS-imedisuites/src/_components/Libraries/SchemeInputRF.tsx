//@ts-nocheck

import * as React from "react";
import {
    Controller,
    UseControllerProps,
    useFormContext,
} from "react-hook-form";

import {
    Box,
    FormControl,
    FormLabel,
    Tooltip,
    Typography,
    Select,
    Option,
    Input,
} from "@mui/joy";

export interface IItemUomList {
    uom_id: number;
    uom_code: string;
    uom_desc: string;
    display_name: string;
    sequence_no: number;
    is_primary: boolean | number;
}

interface ISchemeValue {
    uom_id: number | null;
    qty: number | string;
    free_uom_id: number | null;
    free_qty: number | string;
}

interface SchemeInputRFProps extends UseControllerProps {
    label?: string;
    disabled?: boolean;
    helperText?: string;
    title?: string;
    isRequired?: boolean;
    uomOptions: IItemUomList[];
}

const EmptyValue: ISchemeValue = {
    uom_id: null,
    qty: "",
    free_uom_id: null,
    free_qty: "",
};

function SchemeInputRF({
    name,
    control,
    rules,
    label,
    disabled,
    helperText,
    title,
    isRequired,
    uomOptions,
}: SchemeInputRFProps) {

    let ctrl = control;

    const { control: formControl } = useFormContext();

    if (!ctrl) {
        ctrl = formControl;
    }

    const parseValue = React.useCallback((value: any): ISchemeValue => {

        if (!value) return { ...EmptyValue };

        try {

            if (typeof value === "string") {
                return {
                    ...EmptyValue,
                    ...JSON.parse(value),
                };
            }

            return {
                ...EmptyValue,
                ...value,
            };

        } catch {

            return { ...EmptyValue };

        }

    }, []);return (
    <Controller
        name={name}
        control={ctrl}
        rules={rules}
        render={({ field, fieldState }) => {

            const value = parseValue(field.value);

            const updateValue = (
                key: keyof ISchemeValue,
                newValue: any
            ) => {

                const obj = {
                    ...value,
                    [key]: newValue,
                };

                // Form me object rakhenge
                field.onChange(obj);

            };

            return (
                <FormControl
                    size="sm"
                    error={Boolean(fieldState.error)}
                    sx={{
                        "--FormLabel-margin": "0 0 .1rem 0",
                        width: "100%",
                    }}
                >

                    {label && (
                        <FormLabel>
                            {label}

                            {Boolean(isRequired) && (
                                <Typography
                                    component="span"
                                    sx={{
                                        color:
                                            "var(--FormLabel-asteriskColor)",
                                        ml: .25,
                                    }}
                                >
                                    *
                                </Typography>
                            )}
                        </FormLabel>
                    )}

                    <Tooltip
                        arrow
                        title={
                            fieldState.error?.message ||
                            helperText ||
                            title ||
                            ""
                        }
                        color={
                            fieldState.error
                                ? "danger"
                                : "neutral"
                        }
                        placement="top-start"
                        variant="soft"
                    >
                        <Box
                            sx={{
                                display: "flex",
                                alignItems: "start",
                                gap: 0.5,
                                width: "100%",
                            }}
                        >{/* Buy UOM */}

<Select
    value={value.uom_id}
    disabled={disabled}
   // placeholder="Unit"
    onChange={(_, v) => updateValue("uom_id", v)}
    size="sm"
    variant="outlined"
    sx={{
        flex: 1,
        minWidth: 65,
        "--Select-minHeight": "1.15rem",
        borderRadius: "4px",
    }}
    renderValue={(selected) => {
        if (!selected) return "Unit";

        const item = uomOptions.find(
            x => x.uom_id === selected.value
        );

        return item?.uom_code ?? "";
    }}
>
    {uomOptions.map((x) => (
        <Option
            key={x.uom_id}
            value={x.uom_id}
        >
            {x.uom_code}
        </Option>
    ))}
</Select>

{/* Buy Qty */}

<Input
    value={String(value.qty ?? "")}
    disabled={disabled}
    //placeholder="0"
    size="sm"
    onChange={(e) =>
        updateValue("qty", e.target.value)
    }
    slotProps={{
        input: {
            sx: {
                textAlign: "start",
                fontWeight: 400,
            },
        },
    }}
    sx={{
        width: 52,
        minWidth: 40,
        "--Input-minHeight": "20px",
        borderRadius: "4px",
    }}
/>

<Typography
    level="title-md"
    sx={{
        width: 10,
        textAlign: "center",
        fontWeight: 600,
        userSelect: "none",
    }}
>
    +
</Typography>

{/* Free UOM */}

<Select
    value={value.free_uom_id}
    disabled={disabled}
    //="Free Unit"
    onChange={(_, v) =>
        updateValue("free_uom_id", v)
    }
    size="sm"
    variant="outlined"
    sx={{
        flex: 1,
        minWidth: 65,
        "--Select-minHeight": "20px",
        borderRadius: "4px",
    }}
    renderValue={(selected) => {
        if (!selected) return "Unit";

        const item = uomOptions.find(
            x => x.uom_id === selected.value
        );

        return item?.uom_code ?? "";
    }}
>
    {uomOptions.map((x) => (
        <Option
            key={x.uom_id}
            value={x.uom_id}
        >
            {x.uom_code}
        </Option>
    ))}
</Select>

{/* Free Qty */}

<Input
    value={String(value.free_qty ?? "")}
    disabled={disabled}
    //placeholder="0"
    size="sm"
    onChange={(e) =>
        updateValue("free_qty", e.target.value)
    }
    slotProps={{
        input: {
            sx: {
                textAlign: "start",
                fontWeight: 400,
            },
        },
    }}
    sx={{
        width: 40,
        minWidth: 52,
        "--Input-minHeight": "20px",
        borderRadius: "4px",
    }}
/>
                        </Box>
                    </Tooltip>
                </FormControl>
            );
        }}
    />
    );
}

export default React.memo(SchemeInputRF);