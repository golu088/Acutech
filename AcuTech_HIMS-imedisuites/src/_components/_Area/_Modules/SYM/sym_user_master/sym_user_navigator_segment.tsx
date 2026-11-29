"use client";
import { containerSpacing2CSS, CSSSubTiltle1, CSSTiltle1 } from "@acutech_appearance/customStyle";
import { iconSize_13px, iconSize_15px } from "@acutech_appearance/iconSize";
import InputRF from "@acutech_lib/InputRF";
import { AV_FadeInOut } from "@acutech_utils/AnimationVariant";
import {
    Box,
    Button,
    Chip,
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
import { FormProvider, useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { GetUserListEP } from "@acutech_WEP_FORMS/SYM/sym_users/sym_usersWEB";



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
                    style={{ margin: 0, paddingBlock: 0, }}
                >
                    <ListItemButton>{children}</ListItemButton>
                </ListItem>
                <ListDivider sx={{ marginBlockEnd: 0 }} inset={"gutter"} />
            </React.Fragment>
        );
    },
} as Components;
interface IProp {
    UserId?: number;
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
const Sym_user_navigator_segment = ({ UserId, checkSelected, sectionProperty }: IProp) => {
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
    const [selectedIndex, setSelectedIndex] = React.useState<number>();

    const {
        isLoading: isUserListLoading,
        error: UserListError,
        data: UserList,
        isFetching: isUserListFetching,
        isError: isUserListError,
        isRefetching: isUserListRefetching,
        refetch: refetchUserList,
    } = useQuery({
        queryKey: ["UserList"],
        queryFn: async () => {
            const vValues = getValues();
            const json_filter = JSON.stringify({ "Search_key": vValues?.txt_search_key ?? "" })
            return await GetUserListEP("", true, 5, 1, json_filter);
        },
    });
    React.useEffect(() => {
        if (isUserListLoading || isUserListFetching) {
            setSegmentProperty((prev) => ({
                ...prev,
                navLabel: "Loading...",
                navFlag: "LOAD",
                forceKey: +new Date(),
            }));
        } else if (isUserListError === true) {
            setSegmentProperty((prev) => ({
                ...prev,
                navLabel: `Something Went Wrong`,
                navFlag: "ERROR",
                forceKey: +new Date(),
            }));
        } else if (isUserListFetching === false) {
            setSegmentProperty((prev) => ({
                ...prev,
                navLabel: `Count : ${UserList?.data ? UserList?.data?.length : 0}`,
                navFlag: "LOADED",
                forceKey: +new Date(),
            }));
        }
    }, [isUserListLoading, isUserListFetching, UserList]);

    const handleOnEdit = React.useCallback((data: { user_id: number }) => {
        router.push(
            `/SYM/sym_user_master?user_id=${data.user_id}`
        );
    }, []);
    const handleOnClearClick = () => {
        reset(initValues);
        refetchUserList();
    };
    const handleOnSearchClick = () => {
        refetchUserList();
    };
    React.useEffect(() => {
        if (sectionProperty) {
            refetchUserList();
        }
    }, [sectionProperty]);
    React.useEffect(() => {
        if (UserId !== null && Number(UserId) > 0) {
            setSelectedIndex(UserId);
        }
        if (checkSelected === true) {
            setSelectedIndex(undefined);
        }
    }, [checkSelected, UserId]);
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
                        <Grid sm={9} sx={{
                            display: 'grid',
                            alignItems: 'center',
                        }}>
                            <InputRF
                                name="txt_search_key"
                                label={null}
                                autoComplete="off"
                                placeholder="Search"
                            ></InputRF>
                        </Grid>

                        <Grid xs={3}>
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
                                    loading={isUserListLoading || isUserListFetching}
                                    sx={{
                                        width: '32px'
                                    }}
                                >
                                    <SearchIcon sx={{ ...iconSize_15px }} />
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
                    data={UserList?.data ?? []}
                    components={MUIComponents}
                    style={{ flexGrow: 1 }}
                    itemContent={(index) => {
                        const Userdata = UserList?.data[index];
                        const isSelected = selectedIndex === Number(Userdata?.user_id);

                        return (
                            <ListItemButton
                                onClick={() => {
                                    handleOnEdit(Userdata);
                                    setSelectedIndex(Number(Userdata?.user_id));
                                }}
                                sx={{
                                    backgroundColor: isSelected ? "var(--Highlighter-Background)" : "transparent"
                                }}
                            >
                                <ListItemDecorator sx={{ "--ListItemDecorator-size": "20px" }}>
                                    {index + 1}
                                </ListItemDecorator>
                                <ListItemContent>
                                    <Tooltip arrow title={"User Name"}>
                                        <Typography sx={{ ...CSSTiltle1 }}>
                                            {Userdata?.user_name}
                                        </Typography></Tooltip>

                                    <Typography sx={{
                                        ...CSSSubTiltle1,
                                        display: "flex",
                                        columnGap: "5px",
                                        alignItems: "flex-end"
                                    }}>
                                        {Userdata?.full_name && (
                                            <Tooltip arrow title={"Name"}>
                                                <span> {Userdata?.full_name} </span>
                                            </Tooltip>
                                        )}
                                        {Userdata?.ddl_type && (
                                            <>
                                                {" | "}
                                                <Tooltip arrow title={" Type"}>
                                                    <Chip color="primary" size="sm">{Userdata?.ddl_type}</Chip>
                                                </Tooltip>
                                            </>
                                        )}

                                        <>
                                            {" | "}
                                            <Tooltip arrow title={" Status"}>
                                                <Typography color={Userdata?.swt_status ? "success" : "danger"}>
                                                    {Userdata?.swt_status ? "Active" : "InActive"}
                                                </Typography>
                                            </Tooltip>
                                        </>

                                    </Typography>

                                </ListItemContent>
                            </ListItemButton>
                        );
                    }}
                />
            </Stack>
        </FormProvider>
    );
};
export default React.memo(Sym_user_navigator_segment);
Sym_user_navigator_segment.displayName = "Sym_user_navigator_segment";
