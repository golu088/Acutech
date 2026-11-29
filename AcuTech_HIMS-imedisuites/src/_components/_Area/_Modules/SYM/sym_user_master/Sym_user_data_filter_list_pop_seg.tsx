"use client";
import * as React from "react";
import {
    Box,
    Button,
    Checkbox,
    Chip,
    Divider,
    Grid,
    IconButton,
    List,
    ListDivider,
    ListItem,
    ListItemProps,
    Stack,
    Tooltip,
    Typography,
} from "@mui/joy";
import { FormProvider, useFieldArray, useForm } from "react-hook-form";
import { Components, GridComponents, VirtuosoGrid } from "react-virtuoso";
import SearchIcon from "@mui/icons-material/Search";
import ClearAllIcon from "@mui/icons-material/ClearAll";
import { useQuery } from "@tanstack/react-query";
import { toast } from "react-toastify";

import AvatarAT from "@acutech_lib/AvatarAT/AvatarAT";
import InputRF from "@acutech_lib/InputRF";
import Loader2 from "../../../../_Layouts/Loader2";
import { GetAllUsersEP } from "@acutech_WEP_GLOBAL/SYM/sym_user_login_web_page_activityWEB/sym_user_login_web_page_activityWEB";
import { IUser } from "@acutech_WEP_GLOBAL/SYM/sym_user_login_web_page_activityWEB/Isym_user_login_web_page_activityWEB";
import { IInsertUpdateUserDataFilterEP } from "@acutech_WEP_FORMS/SYM/sym_users/Isym_usersWEB";
import { InsertUpdateUserDataFilterEP } from "@acutech_WEP_FORMS/SYM/sym_users/sym_usersWEB";

const Chiped = React.memo(
    ({
        item,
        append,
        remove,
        list,
    }: {
        item: IUser;
        append: (item: IUser) => void;
        remove: (index: number) => void;
        list: IUser[];
    }) => {
        const isItemChecked = list.some(
            (listItem: IUser) => listItem.user_id === item.user_id
        );
        const [checked, setChecked] = React.useState(isItemChecked);

        const handleClick = () => {
            if (!checked) {
                const newItem = {
                    ...item,
                    is_checked: true,
                    chk_name: false,
                    txt_quantity: 1,
                };
                setChecked(true);
                append(item);
            } else {
                setChecked(false);
                const itemIndex = list.findIndex(
                    (listItem: IUser) => listItem.user_id === item.user_id
                );
                if (itemIndex !== -1) {
                    remove(itemIndex);
                }
            }
        };

        React.useEffect(() => {
            const isItemCheckedAfterUpdate = list.some(
                (listItem: IUser) => listItem.user_id === item.user_id
            );
            if (isItemCheckedAfterUpdate !== checked) {
                setChecked(isItemCheckedAfterUpdate);
            }
        }, [list, item.user_id, checked]);

        return (
            <Tooltip title={item?.user_display_name} arrow>
                <Chip
                    size="sm"
                    onClick={handleClick}
                    variant="outlined"
                    sx={{
                        minWidth: "100%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "flex-start",
                        border: checked ? "1px solid #20a6bb" : "1px solid #ddd",
                        backgroundColor: checked ? "#20a6bb" : "#f5f5f5",
                        color: checked ? "#ffffff" : "black",
                        borderRadius: "8px",
                        transition: "all 0.3s ease",
                        padding: "5px 8px 5px 8px",
                    }}
                    startDecorator={<Checkbox checked={checked} label={null} size="sm" />}
                >
                    <Stack sx={{marginLeft:"5px"}}>
                        <Typography level="title-sm" fontWeight="md" noWrap lineHeight={1}>
                            {item.user_name_new}
                        </Typography>
                        <Typography level="body-sm" color="neutral" fontSize={10} noWrap lineHeight={1}>
                            {item.user_display_name}
                        </Typography>
                    </Stack>
                </Chip>
            </Tooltip>
        );
    }
);

interface IGridComponent {
    style: any;
    children: React.ReactNode;
}

const gridListComponent = ({
    ref,
    style,
    children,
    ...props
}: IGridComponent & {
    ref: React.RefObject<unknown>;
}) => (
    <Box
        about="box"
        ref={ref}
        {...props}
        style={{
            display: "flex",
            flexWrap: "wrap",
            "--Grid-columns": "12",
            "--Grid-columnSpacing": "8px",
            "--Grid-rowSpacing": "8px",
            flexDirection: "row",
            minWidth: "0",
            boxSizing: "border-box",
            ...style,
        }}
    >
        {children}
    </Box>
);


const gridComponents = {
    List: gridListComponent,

    Item: ({ children, ...props }: IGridComponent) => (
        <Grid
            xs={12}
            sm={4}
            md={3}
            sx={{
                display: "flex",
            }}
        >
            {children}
        </Grid>
    ),
};

const MUIComponentsList = React.forwardRef<HTMLDivElement, IGridComponent>(
    (props, ref) => {
        const { style, children } = props;

        return (
            <List
                ref={ref}
                size="sm"
                style={{ padding: 0, ...style, margin: 0 } as React.CSSProperties}
                sx={{ "--ListItemDecorator-size": "56px" }}
                component="div"
            >
                {children}
            </List>
        );
    }
);
MUIComponentsList.displayName = "MUIComponentsList";
type MUIComponentsItemProps = {
    children?: React.ReactNode;
} & ListItemProps;

interface IDefault {
    txt_filter: string;
    select_data: IUser[];
}

const defaultValue: IDefault = {
    txt_filter: "",
    select_data: [],
};

interface IProps {
    type: "CREATE" | "UPDATE";
    web_page_id: number;
    user_id: number;
    onSuccess: (type: "CREATE" | "UPDATE", users: IUser[]) => void;
    onClose: () => void;
    defaultUsers?: IUser[]
}

const Sym_user_data_filter_list_pop_seg = ({
    type,
    web_page_id,
    user_id,
    onSuccess,
    onClose,
    defaultUsers
}: IProps) => {

    const formMethods = useForm({
        defaultValues: defaultValue,
    });

    const { control, getValues, reset } = formMethods;

    const [hasSearched, setHasSearched] = React.useState(false);

    const { fields, append, remove,replace } = useFieldArray({
        control,
        name: "select_data",
    });

    const [filterValue, setFilterValue] = React.useState("");
    const [loadingSubmit, setLoadingSubmit] = React.useState(false);

    const { data, isLoading } = useQuery({
        queryKey: ["all-users"],
        queryFn: async () => {
            return await GetAllUsersEP(0, true, 1, 5, "");
        },
    });

    React.useEffect(() => {
        replace(defaultUsers || []);
    }, [defaultUsers, replace]);

    const users: IUser[] = data?.data || [];

    const filteredUsers = React.useMemo(() => {
        if (!filterValue) return users;

        const lower = filterValue.toLowerCase();
        return users.filter(
            (u) =>
                u.user_name_new.toLowerCase().includes(lower) ||
                u.user_display_name.toLowerCase().includes(lower)
        );
    }, [users, filterValue]);

    const handleOnClearClick = () => {
        reset({ txt_filter: "" });
        setFilterValue("");
        setHasSearched(false);
    };

    const handleSubmit = async () => {
        const selectedUsers = getValues("select_data");

        if (!selectedUsers.length) {
            toast.error("Please select at least one user.");
            return;
        }

        try {
            setLoadingSubmit(true);

            const commaSeparatedUserIds = selectedUsers?.map((u: IUser) => u.user_id)?.join(",");

            const jsonPayload = {
                v_user_id: user_id,
                web_page_id,
                type,
                user_ids: commaSeparatedUserIds,
            };

            const payload: IInsertUpdateUserDataFilterEP = {
                json_payload: JSON.stringify(jsonPayload),
                flag: 'LIST',
                status: true,
                language_id: null,
                location_id: null,
                installation_id: 1,
                org_id: 5,
                json_filter: null
            };

            const response = await InsertUpdateUserDataFilterEP(payload);

            if (response?.action === "success") {
                toast.success(response?.title || "Saved Successfully");
                onSuccess(type, selectedUsers);
                reset(defaultValue);
            } else {
                toast.error(response?.title || "Something went wrong");
            }
        } catch (error) {
            toast.error("Error while saving data.");
        } finally {
            setLoadingSubmit(false);
        }
    };


    return (
        <FormProvider {...formMethods}>
            <Box >

                <Loader2
                    sx={{ display: isLoading ? "flex" : "none" }}
                    msg="Loading users..."
                />

                <Grid container spacing={1}>
                    <Grid container spacing={1} xs={12}>

                        <Grid xs={12} sm={6}>
                            <InputRF
                                name="txt_filter"
                                label="Search"
                                autoComplete="off"
                                onChange={(e: any) =>
                                    setFilterValue(e.target.value)
                                }
                            />
                        </Grid>

                        <Grid xs={12} sm={6} md={3} sx={{ display: "flex" }} >
                            <Stack spacing={2} direction="row" alignItems={'flex-end'}>
                                {/* <Button
                                        size="sm"
                                        title="Search"
                                        variant="soft"
                                        startDecorator={<SearchIcon fontSize="small" />}
                                        onClick={filterOnClick}
                                    >
                                        Search
                                    </Button> */}

                                <IconButton
                                    variant="soft"
                                    color="danger"
                                    title="Clear"
                                    onClick={handleOnClearClick}
                                    size="sm"
                                >
                                    <ClearAllIcon fontSize="small" />
                                </IconButton>
                            </Stack>
                        </Grid>


                    </Grid>
                    {/* 
                        <Grid xs={12}>
                             <Divider sx={{ mt: "10px" }} />
                        </Grid> */}

                    <Grid xs={12} mt={1}>
                        <VirtuosoGrid<IUser>
                            data={filteredUsers ?? []}
                            components={gridComponents as GridComponents}
                            style={{
                                height: "calc(100vh - 260px )",
                            }}
                            overscan={50}
                            itemContent={(index: number, item: IUser) => {
                                return (
                                    <Chiped
                                        append={append}
                                        item={item}
                                        remove={remove}
                                        list={fields}
                                    />
                                );
                            }}
                        ></VirtuosoGrid>
                    </Grid>

                    <Grid xs={12} mt={2}>
                        <Stack direction="row" justifyContent="center" spacing={2}>
                            <Button
                                color="neutral"
                                variant="outlined"
                                onClick={onClose}
                            >
                                Cancel
                            </Button>

                            <Button
                                loading={loadingSubmit}
                                onClick={handleSubmit}
                            >
                                Submit
                            </Button>
                        </Stack>
                    </Grid>
                </Grid>
            </Box>
        </FormProvider>
    );
};

export default React.memo(Sym_user_data_filter_list_pop_seg);
Sym_user_data_filter_list_pop_seg.displayName =
    "Sym_user_data_filter_list_pop_seg";
