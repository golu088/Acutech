//@ts-nocheck
//@ts-ignore

import * as React from "react";
import {
    Controller,
    UseControllerProps,
    useFormContext,
} from "react-hook-form";

import {
    Box,
    FormControl,
    FormHelperText,
    FormLabel,
    IconButton,
    LinearProgress,
    Tooltip,
    Typography,
} from "@mui/joy";

import Input, { InputProps } from "@mui/joy/Input";

import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";

interface PasswordRFProps extends InputProps, UseControllerProps {
    label?: string;
    helperText?: string;
    isRequired?: boolean;
    showPasswordMeter?: boolean;
    username?: string;
    email?: string;
    mobileNumber?: string;
}

const getPasswordStrength = (
    password,
    username,
    email,
    mobileNumber
) => {
    let score = 0;
    const messages = [];

    if (!password) {
        return {
            score: 0,
            label: "Empty",
            messages: ["Password cannot be empty."],
        };
    }

    if (password.length < 8) {
        return {
            score: 0,
            label: "Weak",
            messages: ["Password must least 8 characters long."],
        };
    }

    if (password.length >= 8) score += 20;
    else messages.push("Minimum 8 characters required");

    if (password.length >= 12) score += 10;

    if (/[a-z]/.test(password)) score += 15;
    else messages.push("Add lowercase letter");

    if (/[A-Z]/.test(password)) score += 15;
    else messages.push("Add uppercase letter");

    if (/\d/.test(password)) score += 15;
    else messages.push("Add number");

    if (/[^a-zA-Z0-9]/.test(password)) score += 15;
    else messages.push("Add special character");

    if (
        username &&
        password.toLowerCase().includes(username.toLowerCase())
    ) {
        score -= 20;
        messages.push("Contains username");
    }

    if (
        email &&
        password.toLowerCase().includes(email.toLowerCase())
    ) {
        score -= 20;
        messages.push("Contains email");
    }

    if (mobileNumber) {
        const mobile = mobileNumber.replace(/\D/g, "");
        if (mobile && password.includes(mobile)) {
            score -= 20;
            messages.push("Contains mobile number");
        }
    }

    const uniqueChars = new Set(password).size;

    if (uniqueChars < 4) {
        score -= 20;
        messages.push("Use more unique characters");
    }

    score = Math.max(0, Math.min(score, 100));

    let label = "Weak";
    if (score >= 80) label = "Strong";
    else if (score >= 60) label = "Good";
    else if (score >= 40) label = "Fair";

    return { score, label, messages };
};

function PasswordRF(props: PasswordRFProps) {
    const { name, control, onBlur } = props;

    let ctrl = control;
    const { control: formControl } = useFormContext();

    if (!ctrl) ctrl = formControl;

    const [showPassword, setShowPassword] = React.useState(false);

    return (
        <Controller
            name={name}
            control={ctrl}
            rules={props.rules}
            render={({ field, fieldState }) => {
                const password = field.value || "";

                const strength = getPasswordStrength(
                    password,
                    props.username,
                    props.email,
                    props.mobileNumber
                );

                const meterColor =
                    strength.score < 40
                        ? "danger"
                        : strength.score < 60
                            ? "warning"
                            : strength.score < 80
                                ? "primary"
                                : "success";

                const showMeter = props.showPasswordMeter ?? true;

                const inputEl = (
                    <Input
                        {...field}
                        type={showPassword ? "text" : "password"}
                        placeholder={
                            props.placeholder && props.placeholder !== ""
                                ? props.placeholder
                                : (props.label as string | undefined)
                        }
                        rules={undefined}
                        value={field.value}
                        ref={undefined}
                        className={props?.className}
                        size="sm"
                        title={undefined}
                        readOnly={props.readOnly}
                        disabled={props.disabled}
                        onBlur={(e) => {
                            field.onBlur();
                            if (onBlur) onBlur(e);
                        }}
                        onChange={(e) => {
                            field.onChange(e);
                            // eslint-disable-next-line @typescript-eslint/no-explicit-any
                            // @ts-ignore
                            if (props.onChange) props.onChange(e);
                        }}
                        variant={props.variant ?? "outlined"}
                        startDecorator={props.startDecorator}
                        autoComplete="new-password"
                        slotProps={{
                            input: {
                                // @ts-ignore
                                ref: field.ref,
                                // @ts-ignore - this adapter exists in the original codebase
                                component:
                                    props.thousand_separator || props?.allow_leading_zeros
                                        ? NumericFormatAdapter
                                        : undefined,
                                allowleadingzeros:
                                    props?.allow_leading_zeros?.toString(),
                                thousandseparator: props?.thousand_separator,
                                sx: {
                                    backgroundRepeat: Boolean(fieldState.error)
                                        ? "no-repeat"
                                        : undefined,
                                    backgroundSize: Boolean(fieldState.error)
                                        ? "calc(.75em + .375rem) calc(.75em + .375rem)"
                                        : undefined,
                                    backgroundPosition: Boolean(fieldState.error)
                                        ? "right center"
                                        : undefined,
                                    backgroundImage: Boolean(fieldState.error)
                                        ? 'url("../images/exclamation.svg")'
                                        : undefined,

                                    textAlign: Boolean(props?.thousand_separator)
                                        ? "right"
                                        : "unset",

                                    ...props.slotProps?.input.sx,
                                    ...props.inputSx,
                                },
                                disabled:
                                    // @ts-ignore
                                    props?.slotProps?.input?.disabled ??
                                    props.disabled,
                                tabIndex: props.tabIndex,
                            },
                            root: {
                                sx: {
                                    borderColor:
                                        Boolean(props.isRequired) && Boolean(fieldState.error)
                                            ? "var(--joy-palette-danger-outlinedBorder)"
                                            : Boolean(props.isRequired)
                                                ? "#f0d1bc"
                                                : undefined,
                                    background: Boolean(props.isRequired)
                                        ? "#fff3def0"
                                        : undefined,
                                    ...props.rootSx,
                                },
                            },
                        }}
                        endDecorator={
                            <IconButton
                                size="sm"
                                variant="plain"
                                sx={{ minHeight: 0 }}
                                onClick={() => setShowPassword((s) => !s)}
                            >
                                {showPassword ? (
                                    <VisibilityOff fontSize="12px" />
                                ) : (
                                    <Visibility fontSize="12px" />
                                )}
                            </IconButton>
                        }
                    />
                );

                return (
                    <FormControl
                        size="sm"
                        sx={{ "--FormLabel-margin": "0 0 0.02rem 0" }}
                        error={props.error ? Boolean(props.error) : Boolean(fieldState.error)}
                    >
                        <FormLabel>
                            {props.label}
                            {props.isRequired && (
                                <Typography
                                    component="span"
                                    sx={{
                                        color: "var(--FormLabel-asteriskColor)",
                                        p: 0,
                                        m: 0,
                                        lineHeight: "0.75",
                                    }}
                                >
                                    *
                                </Typography>
                            )}
                        </FormLabel>

                        {showMeter ? (
                            <Tooltip
                                arrow
                                placement="top"
                                color={fieldState.error ? "danger" : "neutral"}
                                title={
                                    <Box sx={{ p: 0.5 }}>
                                        <Typography
                                            level="body-sm"
                                            sx={{ mb: 1, color: "#fff" }}
                                        >
                                            <strong>Password Strength: {strength.label}</strong>
                                        </Typography>

                                        <LinearProgress
                                            determinate
                                            value={strength.score}
                                            color={meterColor}
                                            size="sm"
                                            sx={{ mb: 1 }}
                                        />

                                        <Typography
                                            level="body-xs"
                                            sx={{ mb: 1, color: "#fff" }}
                                        >
                                            Score: {strength.score}%
                                        </Typography>

                                        {strength.messages.length > 0 && (
                                            <>
                                                <Typography
                                                    level="body-xs"
                                                    sx={{
                                                        mt: 1,
                                                        fontWeight: "bold",
                                                        color: "#fff",
                                                    }}
                                                >
                                                    Suggestions:
                                                </Typography>
                                                {strength.messages.map((msg, index) => (
                                                    <Typography
                                                        key={index}
                                                        level="body-xs"
                                                        sx={{ ml: 1, color: "#fff" }}
                                                    >
                                                        • {msg}
                                                    </Typography>
                                                ))}
                                            </>
                                        )}
                                    </Box>
                                }
                            >
                                {inputEl}
                            </Tooltip>
                        ) : (
                            inputEl
                        )}

                        {props.helperText && (
                            <FormHelperText>{props.helperText}</FormHelperText>
                        )}
                    </FormControl>
                );
            }}
        />
    );
}

export default React.memo(PasswordRF);

