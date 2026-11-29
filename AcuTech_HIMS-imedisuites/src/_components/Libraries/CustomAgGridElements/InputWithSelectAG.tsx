//@ts-nocheck
import {
    forwardRef,
    useImperativeHandle,
    useState,
    useRef, useEffect,
} from "react";
import { ICellEditorParams } from "ag-grid-community";
import { Input, FormLabel } from "@mui/joy";

interface InputWithSelectProps extends ICellEditorParams {
    initialEndValue?: string;
}

const InputWithSelectAG = forwardRef((props: InputWithSelectProps, ref) => {
    const { value, onValueChange, initialEndValue, onInputChange, node, data } = props;
    const inputRef = useRef<HTMLInputElement>(null);

    const fixedUnit = initialEndValue ?? "Unit";

    const inputValue =
        typeof value === "object" ? value?.value ?? "" : value ?? "";

    useImperativeHandle(ref, () => ({
        getValue: () => {
            return { value: inputValue, unit: fixedUnit };
        },
        afterGuiAttached: () => {
            inputRef.current?.focus();
        },
    }));

    const updateValue = (val: string) => {

        const newValue = {
            value: val,
            unit: fixedUnit
        };

        onValueChange(newValue);
        if (onInputChange) {
            onInputChange(newValue, {
                node,
                data,
                api: props.api
            });
        }

    };

    return (
        <div style={{ display: "flex", alignItems: "center", width: "100%", height: "100%" }}>
            <Input
                ref={inputRef}
                value={inputValue}
                onChange={(e) => updateValue(e.target.value)}
                type="text"
                sx={{ flex: 1, height: "100%" }}
            />

            <FormLabel
                sx={{
                    ml: 1,
                    whiteSpace: "nowrap",
                    fontSize: "11.5px",
                    color: "#181D1F",
                }}
            >
                {fixedUnit}
            </FormLabel>
        </div>
    );
});

export default InputWithSelectAG;
InputWithSelectAG.displayName = "InputWithSelectAG";