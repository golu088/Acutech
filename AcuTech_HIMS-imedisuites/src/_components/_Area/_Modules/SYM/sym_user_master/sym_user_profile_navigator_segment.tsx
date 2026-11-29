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
    Stack, Tooltip, Typography
} from "@mui/joy";
import { AnimatePresence, motion } from "framer-motion";
import * as React from "react";
import { Components, Virtuoso } from "react-virtuoso";
import SearchIcon from "@mui/icons-material/Search";
import ClearAllIcon from "@mui/icons-material/ClearAll";
import { FormProvider, useForm } from "react-hook-form";
import { GetUserMasterJobProfileListEP } from "@acutech_WEP_FORMS/SYM/sym_job_profiles_master/sym_job_profiles_masterWEB";
import { useQuery } from "@tanstack/react-query";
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
                    style={{ margin: 0, paddingBlock: 0, minHeight: "28px", height:'28px'  }}
                >
                    <ListItemButton>{children}</ListItemButton>
                </ListItem>
                <ListDivider sx={{ marginBlockEnd: 0 }} inset={"gutter"} />
            </React.Fragment>
        );
    },
} as Components;

interface IProp {
    UserId?: Number;
    setJobProfileId: React.Dispatch<React.SetStateAction<{job_profile_master_id: number, job_profile_code: string}>>;
    JobProfileId?: Number
    sectionProperty?: boolean
    checkSelected?: boolean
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
const Sym_user_profile_navigator_segment = ({ UserId, JobProfileId, setJobProfileId, sectionProperty, checkSelected }: IProp) => {
    //  const router = useRouter();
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
    const [selectedIndex, setSelectedIndex] = React.useState<Number>();
    const {
        isLoading: isJobProfileListLoading,
        error: JobProfileListError,
        data: JobProfileList,
        isFetching: isJobProfileListFetching,
        isError: isJobProfileListError,
        isRefetching: isJobProfileListRefetching,
        refetch: refetchJobProfileList,
    } = useQuery({
        queryKey: ["JobProfileList", UserId ?? 0],
        enabled: Number(UserId) > 0,
        queryFn: async () => {
            const vValues = getValues();
            const json_filter = JSON.stringify({ "Search_key": vValues?.txt_search_key ?? "" })
            return await GetUserMasterJobProfileListEP(Number(UserId ?? 0), "", true, 5, 1, json_filter);
        },
    });
    const handleOnSearchClick = () => {
        refetchJobProfileList();
    };

    React.useEffect(() => {
        if (isJobProfileListLoading || isJobProfileListFetching) {
            setSegmentProperty((prev) => ({
                ...prev,
                navLabel: "Loading...",
                navFlag: "LOAD",
                forceKey: +new Date(),
            }));
        } else if (isJobProfileListError === true) {
            setSegmentProperty((prev) => ({
                ...prev,
                navLabel: `Something Went Wrong`,
                navFlag: "ERROR",
                forceKey: +new Date(),
            }));
        } else if (isJobProfileListFetching === false) {
            setSegmentProperty((prev) => ({
                ...prev,
                navLabel: `Count : ${JobProfileList?.data ? JobProfileList?.data?.length : 0}`,
                navFlag: "LOADED",
                forceKey: +new Date(),
            }));
        }
    }, [isJobProfileListLoading, isJobProfileListFetching, JobProfileList]);

    const handleOnEdit = React.useCallback((job_profile_master_id: number, job_profile_code?: string) => {
        setJobProfileId({
            job_profile_master_id: job_profile_master_id ?? 0,
            job_profile_code: job_profile_code ?? ""
        })

    }, []);
    const handleOnClearClick = () => {
        reset(initValues);
        // refetchJobProfileList();
    };
    React.useEffect(() => {
        if (sectionProperty) {
            refetchJobProfileList();
        }
    }, [sectionProperty]);
    React.useEffect(() => {
        if (JobProfileId !== null && Number(JobProfileId) > 0) {
            setSelectedIndex(JobProfileId);
        }
        if (checkSelected === true) {
            setSelectedIndex(undefined);
        }
    }, [checkSelected, JobProfileId]);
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
                            Profile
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
                        <Grid sm={9}
                        sx={{
                            display:'grid',
                            alignItems:'center',
                        }}
                        >
                            <InputRF
                                name="txt_search_key"
                                label={null}
                                autoComplete="off"
                                placeholder="Search"
                            ></InputRF>
                        </Grid>



                        <Grid sm={3}>
                            <Stack
                                sx={{
                                    flexDirection: "row",
                                    justifyContent: "flex-end",
                                    columnGap: 1,
                                }}
                            >
                                <IconButton
                                    onClick={handleOnSearchClick}
                                    variant="soft"
                                    color="warning"
                                    loading={isJobProfileListLoading || isJobProfileListFetching}
                                    sx={{
                                        width: '32px'
                                    }}
                                >
                                    <SearchIcon sx={{ ...iconSize_15px }}/>
                                </IconButton>

                                <IconButton
                                    variant="soft"
                                    color="danger"
                                    onClick={handleOnClearClick}
                                   sx={{
                                        width: '32px'
                                    }}
                                >
                                    <ClearAllIcon sx={{ ...iconSize_15px }} />
                                </IconButton>

                            </Stack>
                        </Grid>
                    </Grid>
                </Box>

                <Virtuoso
                    className="scrollbox"
                    data={JobProfileList?.data ?? []}
                    components={MUIComponents}
                    style={{ flexGrow: 1 }}
                    itemContent={(index) => {
                        const JobList = JobProfileList?.data[index];
                        const isSelected = selectedIndex === Number(JobList?.job_profile_master_id);

                        return (
                            <ListItemButton
                        
                                onClick={() => {
                                    handleOnEdit(JobList?.job_profile_master_id,JobList?.job_profile_code);
                                    setSelectedIndex(Number(JobList?.job_profile_master_id));
                                }}
                                sx={{
                                    backgroundColor: isSelected ? "var(--Highlighter-Background)" : "transparent",
                                    py: 0.5,  
                                    minHeight: "25px"
                                }}
                            >
                                <ListItemDecorator sx={{ "--ListItemDecorator-size": "20px" }}>
                                    {index + 1}
                                </ListItemDecorator>

                                <ListItemContent
                                    sx={{
                                        display: "flex",
                                        alignItems: "center",
                                        columnGap:1
                                    }}
                                >
                                    <Typography sx={{ ...CSSTiltle1 }}>
                                        {JobList?.profile_name}
                                    </Typography>

                                    {JobList?.job_profile_code && (
                                        <Typography
                                            level="body-sm"
                                            sx={{
                                                fontWeight: "bold",
                                                whiteSpace: "nowrap"
                                            }}
                                        >
                                            | {JobList?.job_profile_code}
                                        </Typography>
                                    )}
                                </ListItemContent>
                            </ListItemButton>

                        );
                    }}
                />
            </Stack>
        </FormProvider >
    );
};
export default React.memo(Sym_user_profile_navigator_segment);
Sym_user_profile_navigator_segment.displayName = "Sym_user_profile_navigator_segment";
