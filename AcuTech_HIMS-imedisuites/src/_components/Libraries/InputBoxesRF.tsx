/*
 * @Author: Pradum Kumar 
 * @Date: 2024-06-07 12:35:40 
 * @Last Modified by:   Pradum Kumar 
 * @Last Modified time: 2024-06-07 12:35:40 
 */


//@ts-nocheck
//@ts-ignore
import * as React from "react";
import { useFormContext, Controller, UseControllerProps } from "react-hook-form";
import FormControl from "@mui/joy/FormControl";
import { FormHelperText, FormLabel, Input, ToggleButtonGroup, ToggleButtonGroupProps, ToggleButtonGroupPropsSizeOverrides } from "@mui/joy";
import { SxProps } from "@mui/joy/styles/types";
import InputBoxes from "./InputBoxes";


const InputBoxesRF = ({
    ...props
}: UseControllerProps & {
    name: string; label?: string | null | undefined;
    boxCounts?: number;
    maxBoxCounts?: number;
    boxSx?: SxProps;
    renderSeparator?: React.ReactNode;
    disabled?: boolean;
}) => {
    const { control, rules } = props;
    let ctrl = props.control;
    const { control: ctl } = useFormContext();
    if (ctrl === undefined) {
        ctrl = ctl;
    }

    const fLabelid = React.useId();
    const fCtrlid = React.useId();

    console.log('Controller-props-', props);


    return (
        <React.Fragment>
            <Controller
                render={({ field, fieldState }) => (
                    <FormControl
                        sx={{
                            "--FormLabel-margin": "0 0 0.0rem 0"
                        }}
                        {...props}
                        size="sm"
                        error={Boolean(fieldState.error)}>
                        {props.label && (
                            <FormLabel>{props.label}</FormLabel>
                        )}
                        <FormHelperText></FormHelperText>
                        <InputBoxes
                            boxCounts={props?.boxCounts}
                            maxBoxCounts={props?.maxBoxCounts}
                            boxSx={props?.boxSx}
                            value={field.value}
                            disabled={props.disabled}
                            onChange={(value) => {
                                console.log('containerSpacing2CSS-onchange', value);
                                field.onChange(value);
                            }}
                        ></InputBoxes>

                        {fieldState.error?.message ? (
                            <FormHelperText
                                error={Boolean(fieldState.error)}>{fieldState.error?.message}</FormHelperText>
                        ) : (
                            <React.Fragment></React.Fragment>
                        )}
                    </FormControl>
                )}
                control={control}
                name={props.name}
                rules={rules}
            />
        </React.Fragment>
    );
};

export default React.memo(InputBoxesRF);
InputBoxesRF.displayName = 'InputBoxesRF';