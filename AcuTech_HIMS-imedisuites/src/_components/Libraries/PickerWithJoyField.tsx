//@ts-nocheck
//@ts-ignore
import * as React from 'react';
import { Dayjs } from 'dayjs';
import * as DateFns from "date-fns/types"
import {
    useTheme as useMaterialTheme,
    useColorScheme as useMaterialColorScheme,
    Experimental_CssVarsProvider as MaterialCssVarsProvider,
} from '@mui/material/styles';
import {
    extendTheme as extendJoyTheme,
    useColorScheme,
    CssVarsProvider,
    THEME_ID,
} from '@mui/joy/styles';
import Input, { InputProps } from '@mui/joy/Input';
import FormControl from '@mui/joy/FormControl';
import FormLabel from '@mui/joy/FormLabel';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DatePicker, DatePickerProps } from '@mui/x-date-pickers/DatePicker';
import {
    unstable_useDateField as useDateField,
    UseDateFieldProps,
} from '@mui/x-date-pickers/DateField';
import { useClearableField } from '@mui/x-date-pickers/hooks';
import {
    BaseSingleInputFieldProps,
    DateValidationError,
    FieldSection,
} from '@mui/x-date-pickers/models';
import { getMonth } from "date-fns";
//const joyTheme = extendJoyTheme();

interface JoyFieldProps extends InputProps {
    label?: React.ReactNode;
    inputRef?: React.Ref<HTMLInputElement>;
    enableAccessibleFieldDOMStructure?: boolean;
    InputProps?: {
        ref?: React.Ref<any>;
        endAdornment?: React.ReactNode;
        startAdornment?: React.ReactNode;
    };
    formControlSx?: InputProps['sx'];
}

type JoyFieldComponent = ((
    props: JoyFieldProps & React.RefAttributes<HTMLDivElement>,

) => React.JSX.Element) & { propTypes?: any } & { displayName: string };

const JoyField = ((
    {
        ref,
        ...props
    }: JoyFieldProps & {
        ref: React.RefObject<HTMLDivElement>;
    }
) => {
    const {
        // Should be ignored
        enableAccessibleFieldDOMStructure,

        disabled,
        id,
        label,
        InputProps: { ref: containerRef, startAdornment, endAdornment } = {},
        formControlSx,
        endDecorator,
        startDecorator,
        slotProps,
        inputRef,
        ...other
    } = props;

    return (
        <FormControl
            size="sm"
            disabled={disabled}
            id={id}

            sx={[...(Array.isArray(formControlSx) ? formControlSx : [formControlSx])]}
            ref={ref}
        >
            {label && <FormLabel>{label}</FormLabel>}

            <Input
                size="sm"
                ref={ref}

                disabled={disabled}
                startDecorator={
                    <React.Fragment>
                        {startAdornment}
                        {startDecorator}
                    </React.Fragment>
                }
                endDecorator={
                    <React.Fragment>
                        {endAdornment}
                        {endDecorator}
                    </React.Fragment>
                }

                slotProps={{
                    ...slotProps,
                    root: { ...slotProps?.root, ref: containerRef },
                    input: { ...slotProps?.input, ref: inputRef, },
                }}

                {...other}
            />
        </FormControl>
    );
}) as JoyFieldComponent;
JoyField.displayName = "joyField";

interface JoyDateFieldProps
    extends UseDateFieldProps<DateFns, false>,
    BaseSingleInputFieldProps<
        DateFns | null,
        DateFns,
        FieldSection,
        false,
        DateValidationError
    > { }

const JoyDateField = (
    {
        ref,
        ...props
    }: JoyDateFieldProps & {
        ref: React.RefObject<HTMLDivElement>;
    }
) => {
    const { slots, slotProps, ...textFieldProps } = props;

    const fieldResponse = useDateField<DateFns, false, typeof textFieldProps>({
        ...textFieldProps,
        enableAccessibleFieldDOMStructure: false,
    });

    const processedFieldProps = useClearableField({
        ...fieldResponse,
        slots,
        slotProps,
    });

    return <JoyField ref={ref} {...processedFieldProps} />;
};
JoyDateField.displayName = 'JoyDateField';
const JoyDatePicker = (
    {
        ref,
        ...props
    }: DatePickerProps<DateFns, false> & {
        ref: React.RefObject<HTMLDivElement>;
    }
) => {

    return (
        <DatePicker

            format='dd/MM/yyyy'
            sx={{
                "& .MuiInputAdornment-positionEnd": {
                    marginLeft: '-12px'
                },

            }}
            onMonthChange={(month) => {
                if (props.onMonthChange) {
                    props.onMonthChange(month);
                }
            }}
            ref={ref}
            {...props}
            slots={{
                ...props.slots, field: JoyDateField,
                // day: (ownerState) =>
                //     (<p>h {JSON.stringify(ownerState.day?.get("day"))} </p>) as any,
                //   day: (ownerState) =>
                //     (<p>h {JSON.stringify(ownerState)} </p>) as any,

            }}
            slotProps={{

                ...props.slotProps,
                field: {
                    ...props.slotProps?.field,
                    formControlSx: {
                        flexDirection: 'row',
                        "& .MuiInputAdornment-root": {
                            maxHeight: "1.5em"
                        },
                        "& .MuiSvgIcon-root": {
                            "fontSize": "1.2rem"
                        },
                        "& .MuiInput-endDecorator": {
                            marginLeft: "-18px",
                        },
                        "& .MuiInputAdornment-positionEnd": {
                            marginLeft: "1px"
                        },

                        "& .MuiInput-input::placeholder": {
                            fontSize: ".70rem"
                        },

                        ...props.formControlSx

                    },
                } as any,
                day: (date) => {
                    if (props.onDateRender) {
                        return props.onDateRender(date)
                    }

                },


            }}
        />
    );
};
JoyDatePicker.displayName = 'JoyDatePicker';
/**
 * This component is for syncing the theme mode of this demo with the MUI docs mode.
 * You might not need this component in your project.
 */


export default function PickerWithJoyField(props) {

    return (
        <JoyDatePicker
            ref={undefined}
            {...props}
        />
    );
}
