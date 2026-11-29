//@ts-nocheck
//@ts-ignore
import * as React from 'react';
import { Dayjs } from 'dayjs';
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
import { DateTimePicker } from '@mui/x-date-pickers';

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
    const newother = { ...other }
    const { minTime, maxTime, disableIgnoringDatePartForTimeValidation, ampm, ...finalProps } = newother;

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
                    input: { ...slotProps?.input, ref: inputRef },
                }}
                {...finalProps}
            />
        </FormControl>
    );
}) as JoyFieldComponent;
JoyField.displayName = "joyField";

interface JoyDateFieldProps
    extends UseDateFieldProps<Dayjs, false>,
    BaseSingleInputFieldProps<
        Dayjs | null,
        Dayjs,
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

    const fieldResponse = useDateField<Dayjs, false, typeof textFieldProps>({
        ...textFieldProps,
        enableAccessibleFieldDOMStructure: false,
    });

    /* If you don't need a clear button, you can skip the use of this hook */
    const processedFieldProps = useClearableField({
        ...fieldResponse,
        slots,
        slotProps,
    });

    return <JoyField ref={ref} {...processedFieldProps} />;
};
JoyDateField.displayName = 'JoyDateField';
const JoyDateTimePicker = (
    {
        ref,
        ...props
    }: DatePickerProps<Dayjs, false> & {
        ref: React.RefObject<HTMLDivElement>;
    }
) => {

    return (
        <DateTimePicker
            format='dd/MM/yyyy hh:mm a'
            ref={ref}
            {...props}

            slots={{ ...props.slots, field: JoyDateField }}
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

            }}
        />
    );
};
JoyDateTimePicker.displayName = 'JoyDateTimePicker';
/**
 * This component is for syncing the theme mode of this demo with the MUI docs mode.
 * You might not need this component in your project.
 */

export default function DateTimePickerWithJoyField(props) {

    return (
        <JoyDateTimePicker
            {...props}
        />
    );
}
