"use client";
import {
    Box,
    Button,
    Grid,
    IconButton,
    List,
    ListDivider,
    ListItem,
    ListItemButton,
    ListItemContent,
    ListItemDecorator, Stack, Tooltip, Typography,
    useTheme
} from "@mui/joy";
import { FormProvider, useForm } from "react-hook-form";
import SearchIcon from "@mui/icons-material/Search";
import ClearAllIcon from "@mui/icons-material/ClearAll";
import { Components, Virtuoso } from "react-virtuoso";
import * as React from "react";
import { useRouter } from "next/navigation";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import InputRF from "@acutech_lib/InputRF";
import { AV_FadeInOut } from "@acutech_utils/AnimationVariant";
import { AnimatePresence, motion } from "framer-motion";
import {
    iconSize_14px,
    iconSize_15px
} from "@acutech_appearance/iconSize";
import { useMediaQuery } from "@mui/material";
import DateTimePickerRF from "@acutech_lib/DateTimePickerRF";
import { GetCreditMemoListsEP } from "@acutech_WEP_FORMS/BMS/bms_billing_linesWEB/bms_billing_linesWEB";
import { useQuery } from "@tanstack/react-query";
import { FormatDateTIME, GlobalDateTimeFormat, isParseDateFormatter } from "@acutech_utils/appConstants";
type MUIComponentsListProps = {
    style?: React.CSSProperties;
    children: React.ReactNode;
};

interface IList {
    patient_id: number;
    full_name: string;
    SSN: string;
    patient_registration_date: Date | null;
    age_gender: string;
    status: boolean | null;
}

interface IProps {
    sectionProperty: boolean;
    onHandleItemClick: (is_nav: boolean) => void;
    checkSelected: boolean;
    billing_header_id: number | null;
}
const MUIComponentsList = ({
    ref: listRef,
    style,
    children,
}: MUIComponentsListProps & {
    ref: React.RefObject<HTMLDivElement>;
}) => {
    return (
        <List
            size="sm"
            style={{ padding: 0, ...style, margin: 0 } as React.CSSProperties}
            sx={{ "--ListItemDecorator-size": "56px" }}
            component="div"
            ref={listRef}
        >
            {children}
        </List>
    );
};

MUIComponentsList.displayName = "MUIComponentsList";
const MUIComponents = {
    List: MUIComponentsList,

    Item: ({ children, ...props }) => {
        return (
            <React.Fragment>
                <ListItem
                    component="div"
                    {...props}
                    style={{ margin: 0, paddingBlock: 0 }}
                >
                    <ListItemButton>{children}</ListItemButton>
                </ListItem>
                <ListDivider sx={{ marginBlockEnd: 0 }} inset={"gutter"} />
            </React.Fragment>
        );
    },
} as Components;
interface IData {
    txt_search_key: string;
    ddl_status: boolean;
    dt_from_date: Date | null;
    dt_to_date: Date | null;
}
const initValues: IData = {
    txt_search_key: "",
    ddl_status: true,
    dt_from_date: new Date(
        new Date().getFullYear(),
        new Date().getMonth(),
        new Date().getDate(),
        0,
        1,
        0,
        0,
    ),
    dt_to_date: new Date(),
};
const Bms_credit_memo_navigator_seg = ({
    ref,
    ...props
}: IProps & {
    ref?: React.RefObject<unknown>;
}) => {
    const [selectedIndex, setSelectedIndex] = React.useState<number>();
    const router = useRouter();
    const formMethods = useForm({
        mode: "onBlur",
        defaultValues: initValues,
    });

    const {
        getValues,
        reset,
        handleSubmit,
        watch,
        setValue,
        control,
        register,

        formState: { isValid: fromIsValid },
    } = formMethods;

    const [segmentProperties, setSegmentProperty] = React.useState({
        navFlag: "LOADED",
        navLabel: "Searching..",
        forceKey: +new Date(),
    });

    // React.useEffect(() => {
    //     if (props?.patientIds?.patient_id !== 0) {
    //         setSelectedIndex(props?.patientIds?.patient_id);
    //     } else {
    //         setSelectedIndex(0);
    //     }

    // }, [props?.clearCheck, props?.patientIds]);

    const {
        isLoading: isPatientDataLoading,
        data: patientlistData,
        isLoading: patientDataLoading,
        error: patientDataError,
        isFetching: ispatientDataFetching,
        isError: isPatientDataError,
        isRefetching: isPatientDataRefetching,
        refetch: refetchPatientData,
    } = useQuery({
        queryKey: ["listKey"],
        queryFn: async () => {
            const vValues = getValues();
            return await GetCreditMemoListsEP(
                "",
                FormatDateTIME(vValues.dt_from_date),
                FormatDateTIME(vValues.dt_to_date),
                vValues.txt_search_key,
                "",
                true, 5, 1
            );
        },
    });
    const handleOnSearchClick = () => {
        refetchPatientData();
    };
    const handleOnClearClick = () => {
        reset({
            txt_search_key: "",
            dt_from_date: new Date(
                new Date().getFullYear(),
                new Date().getMonth(),
                new Date().getDate(),
                0,
                1,
                0,
                0,
            ),
            dt_to_date: new Date(),
        });
        refetchPatientData();
    };
    React.useEffect(() => {
        if (props?.sectionProperty) {
            refetchPatientData();
        }
    }, [props?.sectionProperty]);

    const theme = useTheme();
    const md = useMediaQuery(theme.breakpoints.up("md"));

    React.useEffect(() => {
        if (isPatientDataLoading || ispatientDataFetching) {
            setSegmentProperty((prev) => ({
                ...prev,
                navLabel: "Loading...",
                navFlag: "LOAD",
                forceKey: +new Date(),
            }));
        } else if (isPatientDataError === true) {
            setSegmentProperty((prev) => ({
                ...prev,
                navLabel: `Something Went Wrong`,
                navFlag: "ERROR",
                forceKey: +new Date(),
            }));
        } else if (ispatientDataFetching === false) {
            setSegmentProperty((prev) => ({
                ...prev,
                navLabel: `Count : ${patientlistData.data ? patientlistData.data.length : 0
                    }`,
                navFlag: "LOADED",
                forceKey: +new Date(),
            }));
        }
    }, [isPatientDataLoading, ispatientDataFetching, patientlistData]);

    const handleOnEdit = React.useCallback((data: { billing_header_id: number }) => {
        router.push(
            `/BMS/bms_credit_memo?billing_header_id=${data?.billing_header_id}`
        );
        if (props?.onHandleItemClick && data?.billing_header_id) {
            props?.onHandleItemClick(true);
        }
    }, []);


    React.useEffect(() => {
        if (props?.billing_header_id !== null && props?.billing_header_id) {
            setSelectedIndex(props?.billing_header_id);
            const isFoundInNavList = patientlistData?.data?.some(
                (item: any) => Number(item?.billing_header_id) === Number(props?.billing_header_id)
            );

            if (isFoundInNavList) {
                props?.onHandleItemClick(true);
            }
        }
        if (props?.checkSelected === true) {
            setSelectedIndex(undefined);
        }
    }, [props?.checkSelected, props?.billing_header_id, patientlistData?.data]);


    React.useImperativeHandle(
        ref,
        () => ({
            refresh: async () => {
                return refetchPatientData();
            },
        }),
        [refetchPatientData]
    );


    return (
        <FormProvider {...formMethods}>
            <Stack sx={{ flexDirection: "column", flexGrow: 1, height: "100%" }}>
                <Box
                    sx={{
                        borderRadius: "sm",
                        background: "#d0ecf4",
                        px: 0.5,
                        py: 0.45,
                    }}
                    about="Nav Header"
                >
                    <Stack sx={{ flexDirection: "row", justifyContent: "space-between" }}>
                        <Typography level="title-sm" color="primary">
                            Navigator
                        </Typography>
                        <AnimatePresence mode="wait">
                            <Typography
                                component={motion.p}
                                initial="enter"
                                animate="center"
                                exit="exit"
                                level="title-sm"
                                key={segmentProperties.forceKey}
                                variants={AV_FadeInOut}
                                color={

                                    segmentProperties.navFlag === "ERROR" ? "danger" : "neutral"
                                }
                            >
                                {segmentProperties.navLabel}
                            </Typography>
                        </AnimatePresence>
                    </Stack>
                    <ListDivider inset="gutter" sx={{ my: 1 }}></ListDivider>
                    <Grid container sx={containerSpacing2CSS}>
                        <Grid xs={12} container>
                            <Grid sm={6}>
                                <DateTimePickerRF
                                    name="dt_from_date"
                                    title={"From Date"}
                                    variant="outlined"
                                    format={"dd/MM/yyyy HH:mm"}
                                    ampm={false}
                                ></DateTimePickerRF>
                            </Grid>
                            <Grid sm={6}>
                                <DateTimePickerRF
                                    name="dt_to_date"
                                    title={"To Date"}
                                    // label="To"
                                    variant="outlined"
                                    format={"dd/MM/yyyy HH:mm"}
                                    ampm={false}
                                ></DateTimePickerRF>
                            </Grid>
                        </Grid>
                        <Grid sm={7.5}>
                            <InputRF
                                name="txt_search_key"
                                label={md ? "" : "Search Key"}
                                autoComplete="off"
                            ></InputRF>
                        </Grid>

                        <Grid sm={4.5} display={"flex"} alignItems={"flex-end"}>
                            <Stack
                                sx={{
                                    flexDirection: "row",
                                    justifyContent: "space-between",
                                    alignContent: "flex-end",
                                    alignItems: "flex-end",
                                    columnGap: 1,
                                }}
                            >
                                <Button
                                    onClick={handleOnSearchClick}
                                    loading={ispatientDataFetching}
                                    variant="soft"
                                    color="warning"
                                    sx={{ flexGrow: 1, height: "20px" }}
                                    startDecorator={<SearchIcon sx={{ ...iconSize_14px }} />}
                                >
                                    Search
                                </Button>
                                <IconButton
                                    variant="soft"
                                    color="danger"
                                    sx={{ minHeight: "unset", height: "23px" }}
                                    onClick={handleOnClearClick}
                                >
                                    <ClearAllIcon sx={{ ...iconSize_15px }} />
                                </IconButton>
                            </Stack>
                        </Grid>
                    </Grid>
                </Box>

                <Virtuoso
                    className="scrollbox"
                    data={patientlistData?.data ?? []}
                    components={MUIComponents}
                    style={{ flexGrow: 1 }}
                    itemContent={(index) => {
                        const patientdata = patientlistData?.data[index];
                        const isSelected =
                            selectedIndex === Number(patientdata?.billing_header_id);
                        const isCancelled = patientdata?.status === "Cancel";
                        return (
                            <ListItemButton
                                onClick={() => {
                                    handleOnEdit(patientdata);
                                    setSelectedIndex(patientdata?.billing_header_id);
                                }}

                                sx={{
                                    backgroundColor: isSelected
                                        ? isCancelled
                                            ? "#e05555"
                                            : "var(--Highlighter-Background)"
                                        : isCancelled
                                            ? "#ff6666"
                                            : "transparent",

                                    transition: "background-color 0.2s ease-in-out !important",

                                    "&:hover": {
                                        backgroundColor: isCancelled
                                            ? isSelected
                                                ? "#cc4444 !important"
                                                : "#ff7b7b !important"
                                            : "#E9EFF3 !important",
                                        "&::before": { display: "none !important" },
                                    },
                                    "& .MuiTypography-root, & .MuiListItemDecorator-root": {
                                        color: isCancelled ? "white" : "canvastext",
                                    },
                                    // backgroundColor: isSelected ? "var(--Highlighter-Background)" : "transparent"

                                }}
                            >
                                <ListItemDecorator sx={{ "--ListItemDecorator-size": "20px" }}>
                                    {index + 1}
                                </ListItemDecorator>
                                <ListItemContent>
                                    <Typography level="title-sm" sx={{ display: 'flex', gap: 0.1, flexWrap: 'wrap' }}>
                                        <Tooltip arrow title={"Name"}>
                                            <span>{patientdata?.patient_full_name}</span>
                                        </Tooltip>

                                        <span>|</span>

                                        <Tooltip arrow title={"Billing Number"}>
                                            <span>{patientdata?.billing_number}</span>
                                        </Tooltip>


                                    </Typography>
                                    <Stack
                                        direction="row"
                                        columnGap={0.1}

                                        sx={{
                                            alignItems: 'center',
                                            whiteSpace: 'nowrap',
                                            overflow: 'hidden',
                                            width: '100%',
                                            position: 'relative',
                                        }}
                                    >
                                        <Tooltip arrow title="Bill TYPE">
                                            <Typography level="body-sm" noWrap sx={{ flexShrink: 0 }}>
                                                {patientdata?.bill_type}
                                            </Typography>
                                        </Tooltip>

                                        <Typography level="body-sm" sx={{ px: 0.1 }}>
                                            |
                                        </Typography>

                                        <Tooltip arrow title="SSN">
                                            <Typography level="body-sm" noWrap sx={{ flexShrink: 0 }}>
                                                {patientdata?.ssn}
                                            </Typography>
                                        </Tooltip>
                                        <Typography level="body-sm" sx={{ px: 0.1 }}>
                                            |
                                        </Typography>

                                        <Tooltip arrow title="Billing Date">
                                            <Typography level="body-sm" noWrap sx={{ flexShrink: 0 }}>
                                                {isParseDateFormatter(
                                                    patientdata?.billing_date as Date,
                                                    GlobalDateTimeFormat()
                                                )}
                                            </Typography>
                                        </Tooltip>

                                    </Stack>


                                </ListItemContent>
                            </ListItemButton>
                        );
                    }}
                />
            </Stack>
        </FormProvider>
    );
};

export default React.memo(Bms_credit_memo_navigator_seg);
Bms_credit_memo_navigator_seg.displayName =
    "Bms_credit_memo_navigator_seg";
