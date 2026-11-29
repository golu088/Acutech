import { ChipPropsColorOverrides, ChipPropsSizeOverrides, ChipPropsVariantOverrides, ChipSlotsAndSlotProps, ColorPaletteProp, VariantProp } from "@mui/joy";
import { SxProps } from "@mui/joy/styles/types";
import { OverridableStringUnion } from "@mui/types";

export const ChipTestStatus: (
    arg0: string
) =>
    | (React.JSX.IntrinsicAttributes & {
        component: React.ElementType<keyof React.JSX.IntrinsicElements>;
    } & ChipSlotsAndSlotProps & {
        children?: React.ReactNode;
        color?:
        | OverridableStringUnion<
            ColorPaletteProp,
            ChipPropsColorOverrides
        >
        | undefined;
        disabled?: boolean | undefined;
        endDecorator?: React.ReactNode;
        onClick?: React.MouseEventHandler<HTMLButtonElement> | undefined;
        size?:
        | OverridableStringUnion<
            "sm" | "md" | "lg",
            ChipPropsSizeOverrides
        >
        | undefined;
        startDecorator?: React.ReactNode;
        sx?: SxProps | undefined;
        variant?:
        | OverridableStringUnion<VariantProp, ChipPropsVariantOverrides>
        | undefined;
    } & Omit<
        Record<string, unknown>,
        | "disabled"
        | "children"
        | "color"
        | "sx"
        | "onClick"
        | "size"
        | "variant"
        | keyof ChipSlotsAndSlotProps
        | "endDecorator"
        | "startDecorator"
    >)
    | {} = (txt_status: string) => {
        switch (txt_status?.toUpperCase()) {
            case "PENDING":
                return { variant: "soft", color: "primary" };
            case "APPROVED":
            case "COMPLETED":
            case "COLLECTED":
                return { variant: "solid", color: "success" };
            case "DISAPPROVED":
                return { variant: "soft", color: "danger" };
            case "SAMPLE AWAITED":
                return { variant: "soft", color: "neutral" };
            case "SAMPLE COLLECTED":
                return { variant: "soft", color: "warning" };
            case "PARTIAL SAVED":
                return { variant: "outlined", color: "success" };
            case "SAVED":
                return { variant: "soft", color: "primary" };
            default:
                return { variant: "soft", color: "danger" };
        }

    };


