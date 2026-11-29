"use client";
import * as React from "react";
import {
    Accordion,
    AccordionDetails,
    AccordionGroup,
    AccordionSummary,
    Avatar,
    Box,
    Button,
    Card,
    CircularProgress,
    Divider,
    FormControl,
    FormLabel,
    Sheet,
    Stack,
    Typography,
} from "@mui/joy";
import { useEffect } from "react";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import HomeIcon from "@mui/icons-material/Home";
import ReplayIcon from "@mui/icons-material/Replay";
import { useQuery } from "@tanstack/react-query";
import { InsertExceptionLogEP } from "@acutech_WEP_GLOBAL/SYM/sym_program_errorsWEB/sym_program_errorsWEB";
import { CustomPageLoadError } from "@acutech_utils/uErrors/CustomPageLoadError";
import { useRouter } from "next/navigation";
import { ErrorSeverity } from "@acutech_WEP_GLOBAL/SYM/sym_program_errorsWEB/Isym_program_errorsWEB";
export default function Error({
    error,
    reset,
}: {
    error: CustomPageLoadError & { digest?: string };
    reset: () => void;
}) {
    const v_error_severity = error?.error_severity ?? "SERVER_ERROR";
    const router = useRouter();
    React.useEffect(() => {
        console.log("www", error.message);
        //    refetch();
    }, [error]);

    const {
        isLoading: isErrorLoading,
        error: Error,
        data: errorData,

        isFetching: isErrorFetching,
        isError: isError,
        isRefetching: isErrorRefetching,
        refetch,
    } = useQuery({
        queryKey: ["Error"],
        refetchOnWindowFocus: false,

        queryFn: async () => {
            const res = await InsertExceptionLogEP({
                custom_error_message: `Error Ref: ${error.name ?? ""}, Message: ${error.message
                    }`,
                message_code: error.message_code,
                functionName: error.functionName,
                web_page_url: window.location.href,
                location_id: 0,
                org_id: 0,
                section_name: error.section_name,
                segment_name: error.segment_name,
                system_error_message: error.system_error_message,
            });

            return res;
        },
    });

    return (
        <Box
            sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                height: "calc(100dvh - var(--Header-height) - var(--joy-spacing) * 3)",
            }}
        >
            <Sheet
                variant="soft"
                color="danger"
                invertedColors={true}
                sx={{
                    p: 2,
                    pl: 1,
                    borderRadius: "lg",
                    flexDirection: {
                        xs: "column",
                        sm: "column",
                        md: "row",
                    },
                    display: "flex",
                }}
            >
                <Box sx={{ display: "flex", justifyContent: "center", px: 1 }}>
                    <ErrorOutlineIcon
                        fontSize="large"
                        sx={{ fontSize: 60 }}
                    ></ErrorOutlineIcon>
                </Box>

                <Box>
                    <Typography level="h4" sx={{ fontWeight: 500 }} color="danger">
                        {ErrorSeverity[v_error_severity].title}
                    </Typography>
                    <Typography
                        level="body-sm"
                        sx={{
                            fontWeight: 500,
                            "--Typography-fontSize": ".8rem",
                            color: "black",
                            maxWidth: 300,
                        }}
                    >
                        {ErrorSeverity[v_error_severity].description}
                    </Typography>
                    <AccordionGroup
                        size="sm"
                        variant="plain"
                        transition="0.2s"
                        sx={{
                            borderRadius: "md",
                            "--ListItem-paddingX": 0,
                        }}
                    >
                        <Accordion sx={{}}>
                            <AccordionSummary>
                                <Stack
                                    sx={{
                                        flexDirection: "row",
                                        flexGrow: 1,
                                        justifyContent: "space-between",
                                        flexWrap: "wrap",
                                        columnGap: 2,
                                    }}
                                >
                                    <Stack sx={{ flexDirection: "row" }}>
                                        <Typography level="title-sm"> Error</Typography>
                                        <Typography level="title-sm" sx={{ pl: 0.5 }}>
                                            {" "}
                                            Code :{error?.message_code ?? "E0001"}
                                            <Typography level="title-sm" fontWeight={600}>
                                                {" "}
                                                {error?.message_code}{" "}
                                            </Typography>
                                        </Typography>
                                    </Stack>
                                    <Stack sx={{ flexDirection: "row" }}>
                                        <Typography level="title-sm"> Error</Typography>
                                        <Typography level="title-sm" sx={{ pl: 0.5 }}>
                                            {" "}
                                            encounter no. :
                                            <Typography level="title-sm" fontWeight={600}>
                                                {" "}
                                                {isErrorFetching ? (
                                                    <CircularProgress
                                                        sx={{
                                                            "--CircularProgress-size": "14px",
                                                        }}
                                                        size="sm"
                                                    />
                                                ) : (
                                                    errorData?.data?.error_encounter
                                                )}{" "}
                                            </Typography>
                                        </Typography>
                                    </Stack>
                                </Stack>
                            </AccordionSummary>
                            <AccordionDetails>
                                <Stack spacing={0.5} sx={{ px: 0.5 }}>
                                    <Divider></Divider>
                                    <FormControl
                                        size="sm"
                                        orientation="horizontal"
                                        sx={{ rowGap: 1 }}
                                    >
                                        <FormLabel>Error code : </FormLabel>
                                        <FormLabel>
                                            <Typography sx={{ fontSize: "inherit" }} color="neutral">
                                                {" "}
                                                {error?.message_code ?? "E0001"}
                                            </Typography>
                                        </FormLabel>
                                    </FormControl>

                                    <FormControl
                                        size="sm"
                                        orientation="horizontal"
                                        sx={{ rowGap: 1 }}
                                    >
                                        <FormLabel>Error Message : </FormLabel>
                                        <FormLabel>
                                            <Typography sx={{ fontSize: "inherit" }} color="neutral">
                                                {" "}
                                                {error?.message}
                                            </Typography>
                                        </FormLabel>
                                    </FormControl>
                                    <FormControl
                                        size="sm"
                                        orientation="horizontal"
                                        sx={{ rowGap: 1 }}
                                    >
                                        <FormLabel>Error encounter no : </FormLabel>
                                        <FormLabel>
                                            <Typography
                                                sx={{ fontSize: "inherit", userSelect: "all" }}
                                                color="neutral"
                                            >
                                                {errorData?.data?.error_encounter}
                                            </Typography>
                                        </FormLabel>
                                    </FormControl>
                                    <FormControl
                                        size="sm"
                                        orientation="horizontal"
                                        sx={{ rowGap: 1 }}
                                    >
                                        <FormLabel>Error encounter on : </FormLabel>
                                        <FormLabel>
                                            <Typography sx={{ fontSize: "inherit" }} color="neutral">
                                                {" "}
                                                {error?.date != undefined
                                                    ? error?.date.toISOString()
                                                    : new Date().toISOString()}
                                            </Typography>
                                        </FormLabel>
                                    </FormControl>
                                    <FormControl
                                        size="sm"
                                        orientation="horizontal"
                                        sx={{ rowGap: 1 }}
                                    >
                                        <FormLabel>Error Ref : </FormLabel>
                                        <FormLabel>
                                            <Typography sx={{ fontSize: "inherit" }} color="neutral">
                                                {" "}
                                                {error?.name}
                                            </Typography>
                                        </FormLabel>
                                    </FormControl>
                                    {error?.functionName && (
                                        <FormControl
                                            size="sm"
                                            orientation="horizontal"
                                            sx={{ rowGap: 1 }}
                                        >
                                            <FormLabel>Error function : </FormLabel>
                                            <FormLabel>
                                                <Typography
                                                    sx={{ fontSize: "inherit" }}
                                                    color="neutral"
                                                >
                                                    {" "}
                                                    {error?.functionName}
                                                </Typography>
                                            </FormLabel>
                                        </FormControl>
                                    )}

                                    <FormControl
                                        size="sm"
                                        orientation="horizontal"
                                        sx={{ rowGap: 1 }}
                                    >
                                        <FormLabel>Error Path : </FormLabel>
                                        <FormLabel>
                                            <Typography sx={{ fontSize: "inherit" }} color="neutral">
                                                {" "}
                                                {error?.section_name} / {error?.segment_name}
                                            </Typography>
                                        </FormLabel>
                                    </FormControl>
                                    {error?.stack && (
                                        <FormControl
                                            size="sm"
                                            orientation="horizontal"
                                            sx={{ rowGap: 1 }}
                                        >
                                            <FormLabel>Error Stack : </FormLabel>
                                            <FormLabel>
                                                <Typography
                                                    sx={{
                                                        fontSize: "inherit",
                                                        wordBreak: "break-all",
                                                        maxWidth: 350,
                                                    }}
                                                    color="neutral"
                                                >
                                                    {" "}
                                                    {error?.stack?.substring(
                                                        0,
                                                        error?.stack?.indexOf("tsx") + 3
                                                    )}
                                                </Typography>
                                            </FormLabel>
                                        </FormControl>
                                    )}
                                </Stack>
                            </AccordionDetails>
                        </Accordion>
                    </AccordionGroup>
                    <Stack sx={{ flexDirection: "row", gap: 1, pt: 1 }}>
                        <Button
                            sx={{ whiteSpace: "nowrap" }}
                            onClick={() => router.push("/")}
                            size="md"
                            variant="outlined"
                            startDecorator={<HomeIcon fontSize="medium" />}
                        >
                            Back to home
                        </Button>
                        <Button
                            fullWidth={true}
                            color="danger"
                            onClick={() => reset()}
                            size="md"
                            variant="soft"
                            startDecorator={<ReplayIcon fontSize="medium" />}
                        >
                            Try Again
                        </Button>
                    </Stack>
                </Box>
            </Sheet>
        </Box>
    );
}
