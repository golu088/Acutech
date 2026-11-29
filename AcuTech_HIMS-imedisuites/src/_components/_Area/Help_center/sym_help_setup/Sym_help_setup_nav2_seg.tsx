"use client";
import { containerSpacing2CSS, CSSTiltle1 } from "@acutech_appearance/customStyle";
import { iconSize_13px, iconSize_15px } from "@acutech_appearance/iconSize";
import InputRF from "@acutech_lib/InputRF";
import { AV_FadeInOut } from "@acutech_utils/AnimationVariant";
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
    ListItemDecorator,
    Stack,
    Tooltip,
    Typography,
} from "@mui/joy";
import { AnimatePresence, motion } from "framer-motion";
import * as React from "react";
import { Components, Virtuoso } from "react-virtuoso";
import SearchIcon from "@mui/icons-material/Search";
import ClearAllIcon from "@mui/icons-material/ClearAll";
import { useQuery } from "@tanstack/react-query";
import { FormProvider, useForm } from "react-hook-form";
import { IHelpSetupColumnTabDetails } from "./Isym_help_setup_sec";
import { GetHelpContentSeqDetailListEP } from "@acutech_WEP_FORMS/SYM/sym_help_masterWEB";
type MUIComponentsListProps = {
    style?: React.CSSProperties;
    children: React.ReactNode;
};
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
interface IHeaderId {
    help_id?: number | null;
    help_content_sequence_id?: number | null;
}
interface IProp {
    tab_help_setup_nav2: IHelpSetupColumnTabDetails;
    helpId?: number;
    HelpContentSeqId?: number
    setHelpContentSeqId: React.Dispatch<React.SetStateAction<IHeaderId>>
    sectionProperty?: boolean;
    checkSelected?: boolean;
}
interface IinitValues {
    txt_search_key: string;
    dt_from_date: Date | null;
    dt_to_date: Date | null;

}
const initValues: IinitValues = {
    txt_search_key: "",
    dt_from_date: null,
    dt_to_date: null,
};
const Sym_help_setup_nav2_seg = ({ tab_help_setup_nav2, helpId, setHelpContentSeqId, checkSelected, sectionProperty, HelpContentSeqId }: IProp) => {
    //  const router = useRouter();
    const formMethods = useForm({
        mode: "onBlur",
        defaultValues: initValues,
    });
    const columns = tab_help_setup_nav2?.columns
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
    const [selectedIndex, setSelectedIndex] = React.useState<number>();
    const {
        isLoading: isGetHelpContentSeqDetailListLoading,
        error: GetHelpContentSeqDetailListError,
        data: GetHelpContentSeqDetailList,
        isFetching: isGetHelpContentSeqDetailListFetching,
        isError: isGetHelpContentSeqDetailListError,
        isRefetching: isGetHelpContentSeqDetailListRefetching,
        refetch: refetchGetHelpContentSeqDetailList,
    } = useQuery({
        queryKey: ["HelpContentMasterList", helpId],
        queryFn: async () => {
            const vValues = getValues();
            const json_filter = JSON.stringify({ "help_id": helpId, Search_key: vValues?.txt_search_key ?? "" })
            return await GetHelpContentSeqDetailListEP("", true, 5, 1, json_filter);
        },
    });
    const handleOnSearchClick = () => {
        refetchGetHelpContentSeqDetailList();
    };

    React.useEffect(() => {
        if (isGetHelpContentSeqDetailListLoading || isGetHelpContentSeqDetailListFetching) {
            setSegmentProperty((prev) => ({
                ...prev,
                navLabel: "Loading...",
                navFlag: "LOAD",
                forceKey: +new Date(),
            }));
        } else if (isGetHelpContentSeqDetailListError === true) {
            setSegmentProperty((prev) => ({
                ...prev,
                navLabel: `Something Went Wrong`,
                navFlag: "ERROR",
                forceKey: +new Date(),
            }));
        } else if (isGetHelpContentSeqDetailListFetching === false) {
            setSegmentProperty((prev) => ({
                ...prev,
                navLabel: `Count : ${GetHelpContentSeqDetailList.data ? GetHelpContentSeqDetailList.data.length : 0}`,
                navFlag: "LOADED",
                forceKey: +new Date(),
            }));
        }
    }, [isGetHelpContentSeqDetailListLoading, isGetHelpContentSeqDetailListFetching, GetHelpContentSeqDetailList]);

    const handleOnEdit = React.useCallback((help_content_sequence_id: number) => {
        setHelpContentSeqId(prev => ({
            ...prev,
            help_content_sequence_id,
        }));
    }, []);
    const handleOnClearClick = () => {
        reset(initValues);
        refetchGetHelpContentSeqDetailList();
    };
    React.useEffect(() => {
        if (sectionProperty) {
            refetchGetHelpContentSeqDetailList();
        }
    }, [sectionProperty]);
    React.useEffect(() => {
        if (HelpContentSeqId !== null && Number(HelpContentSeqId) > 0) {
            setSelectedIndex(HelpContentSeqId);
        }
        if (checkSelected === true) {
            setSelectedIndex(undefined);
        }
    }, [checkSelected, HelpContentSeqId]);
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
                        {columns?.txt_search_key2?.column_visibility && (
                            <Grid sm={6}>
                                <InputRF
                                    name="txt_search_key"
                                    label={null}
                                    autoComplete="off"
                                    placeholder="Search"
                                ></InputRF>
                            </Grid>
                        )}


                        <Grid sm={6}>
                            <Stack
                                sx={{
                                    flexDirection: "row",
                                    justifyContent: "space-between",
                                    columnGap: 1,
                                }}
                            >
                                {columns?.btn_search2?.column_visibility && (
                                    <Button
                                        onClick={handleOnSearchClick}
                                        variant="soft"
                                        color="warning"
                                        loading={isGetHelpContentSeqDetailListLoading || isGetHelpContentSeqDetailListFetching}
                                        sx={{
                                            flexGrow: 1,
                                            fontSize: '11px',
                                            minHeight: '0px',
                                            height: '25px',
                                            alignSelf: 'center',


                                        }}
                                        startDecorator={<SearchIcon sx={{ ...iconSize_13px }} />}
                                    >

                                    </Button>
                                )}
                                {columns?.btn_clear2?.column_visibility && (
                                    <IconButton
                                        variant="soft"
                                        color="danger"
                                        onClick={handleOnClearClick}
                                        sx={{
                                            fontSize: '11px',
                                            minHeight: '0px',
                                            height: '25px',
                                            alignSelf: 'center',
                                        }}
                                    >
                                        <ClearAllIcon sx={{ ...iconSize_15px }} />
                                    </IconButton>
                                )}

                            </Stack>
                        </Grid>
                    </Grid>
                </Box>

                <Virtuoso
                    className="scrollbox"
                    data={GetHelpContentSeqDetailList?.data ?? []}
                    components={MUIComponents}
                    style={{ flexGrow: 1 }}
                    itemContent={(index) => {
                        const patientdata = GetHelpContentSeqDetailList?.data[index];
                        const isSelected = selectedIndex === Number(patientdata?.help_content_sequence_id);

                        return (
                            <ListItemButton
                                onClick={() => {
                                    handleOnEdit(patientdata?.help_content_sequence_id);
                                    setSelectedIndex(Number(patientdata?.help_content_sequence_id));
                                }}
                                sx={{
                                    backgroundColor: isSelected ? "var(--Highlighter-Background)" : "transparent"
                                }}
                            >
                                <ListItemDecorator sx={{ "--ListItemDecorator-size": "20px" }}>
                                    {index + 1}
                                </ListItemDecorator>
                                <ListItemContent>
                                    {/* <Typography level="title-sm">
                                        {patientdata?.layout_type}
                                    </Typography> */}
                                    <Typography sx={{
                                        ...CSSTiltle1,
                                        display: "flex",
                                        gap: "5px",
                                    }}>
                                        {patientdata?.layout_type
                                            && (
                                                <Tooltip arrow title={"Layout Type"}>
                                                    <span> {patientdata?.layout_type} </span>
                                                </Tooltip>
                                            )}
                                        {patientdata?.content_code && (
                                            <>
                                                {" | "}
                                                <Tooltip arrow title={"Content Code"}>
                                                    <span>{patientdata?.content_code}</span>
                                                </Tooltip>
                                            </>
                                        )}

                                    </Typography>


                                </ListItemContent>
                            </ListItemButton>
                        );
                    }}
                />
            </Stack>
        </FormProvider >
    );
};
export default React.memo(Sym_help_setup_nav2_seg);
Sym_help_setup_nav2_seg.displayName = "Sym_help_setup_nav2_seg";
