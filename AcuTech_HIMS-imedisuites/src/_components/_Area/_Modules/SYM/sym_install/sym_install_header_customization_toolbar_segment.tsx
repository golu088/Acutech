"use client";

import * as React from "react";
import { FormProvider, useForm } from "react-hook-form";
import {
    Box,
    Grid,
    Input,
    Option,
    Stack,
    Button,
    ToggleButtonGroup,
    Typography,
} from "@mui/joy";
import SelectRF from "@acutech_lib/SelectRF";
import AutoCompleteRF from "@acutech_lib/AutoCompleteRF";

interface IHeaderToolbarForm {
    ddl_font_family: string;
    atc_font_size: string;
}

const fontSizes = ["12px", "14px", "16px", "18px", "20px", "24px"];

const backgroundColors = [
    { name: "White", value: "#ffffff" },
    { name: "Light blue", value: "#e3f2fd" },
    { name: "Light yellow", value: "#fff9c4" },
    { name: "Light green", value: "#e8f5e9" },
    { name: "Light pink", value: "#fce4ec" },
];

const Sym_install_header_customization_toolbar_segment = () => {
    const formMethods = useForm<IHeaderToolbarForm>({
        defaultValues: {
            ddl_font_family: "Arial",
            atc_font_size: "16px",
        },
    });

    const [fontStyle, setFontStyle] = React.useState("regular");
    const [fontColor, setFontColor] = React.useState("#000000");
    const [backgroundColor, setBackgroundColor] = React.useState("#ffffff");

    return (
        <FormProvider {...formMethods}>
            <Box
                sx={{
                    p: 1.5,
                    border: "1px solid #b1cfed",
                    borderRadius: "sm",
                    backgroundColor: "#f0f9fc",
                }}
            >
                <Typography level="title-sm" sx={{ mb: 1 }}>
                    Header Customization
                </Typography>

                <Grid container spacing={1} alignItems="flex-end">
                    <Grid xs={12} sm={6} md={3}>
                        <SelectRF name="ddl_font_family" label="Font Family">
                            <Option value="Arial">Arial</Option>
                            <Option value="Roboto">Roboto</Option>
                            <Option value="Georgia">Georgia</Option>
                            <Option value="Times New Roman">Times New Roman</Option>
                        </SelectRF>
                    </Grid>

                    <Grid xs={12} sm={6} md={2}>
                        <AutoCompleteRF
                            name="atc_font_size"
                            label="Font Size"
                            optionList={fontSizes}
                            getOptionLabel={(option: string) => option}
                            placeholder="Choose size"
                        />
                    </Grid>

                    <Grid xs={12} sm={6} md={3}>
                        <Typography level="body-sm" sx={{ mb: 0.5 }}>
                            Font Style
                        </Typography>

                        <ToggleButtonGroup
                            component="div"
                            value={fontStyle}
                            onChange={(_event, value) => {
                                if (value !== null) setFontStyle(value);
                            }}
                            size="sm"
                        >
                            <Button value="regular">Regular</Button>
                            <Button value="bold">Bold</Button>
                            <Button value="italic">Italic</Button>
                        </ToggleButtonGroup>
                    </Grid>

                    <Grid xs={6} sm={3} md={2}>
                        <Typography level="body-sm" sx={{ mb: 0.5 }}>
                            Font Color
                        </Typography>

                        <Input
                            type="color"
                            value={fontColor}
                            onChange={(event) => setFontColor(event.target.value)}
                            sx={{ width: "100%", minHeight: 36 }}
                        />
                    </Grid>

                    <Grid xs={6} sm={3} md={2}>
                        <Typography level="body-sm" sx={{ mb: 0.5 }}>
                            Background Color
                        </Typography>

                        <Stack direction="row" spacing={0.5}>
                            {backgroundColors.map((color) => (
                                <Box
                                    key={color.value}
                                    role="button"
                                    aria-label={color.name}
                                    title={color.name}
                                    onClick={() => setBackgroundColor(color.value)}
                                    sx={{
                                        width: 28,
                                        height: 28,
                                        borderRadius: "sm",
                                        cursor: "pointer",
                                        backgroundColor: color.value,
                                        border:
                                            backgroundColor === color.value
                                                ? "2px solid #1976d2"
                                                : "1px solid #b1cfed",
                                    }}
                                />
                            ))}
                        </Stack>
                    </Grid>
                </Grid>
            </Box>
        </FormProvider>
    );
};

export default Sym_install_header_customization_toolbar_segment;