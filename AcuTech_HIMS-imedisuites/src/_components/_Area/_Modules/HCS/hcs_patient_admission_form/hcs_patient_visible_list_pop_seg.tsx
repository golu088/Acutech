"use client";
import AvatarAT from "@acutech_lib/AvatarAT/AvatarAT";
import InputRF from "@acutech_lib/InputRF";
import {
  Box,
  Button,
  Checkbox,
  Chip,
  Grid,
  IconButton,
  Stack,
  Tooltip,
  Typography,
} from "@mui/joy";
import * as React from "react";
import { FormProvider, useFieldArray, useForm } from "react-hook-form";
import { GridComponents, VirtuosoGrid } from "react-virtuoso";
import SearchIcon from "@mui/icons-material/Search";
import ClearAllIcon from "@mui/icons-material/ClearAll";
import { GetAllUsersEP } from "@acutech_WEP_GLOBAL/SYM/sym_user_login_web_page_activityWEB/sym_user_login_web_page_activityWEB";
import { useQuery } from "@tanstack/react-query";
import Loader2 from "../../../../_Layouts/Loader2";
import LayoutSet1 from "@acutech_LAYOUTS/LayoutSet1";
export interface IUser {
  user_id: number;
  user_name_new: string;
  employee_id: null | number;
  user_type: string;
  user_display_name: string;
  avtar: string;
  user_name: string;
}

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
      "--Grid-columnSpacing": "15px",
      "--Grid-rowSpacing": "15px",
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
      xs={6}
      sm={4}
      md={4}
      sx={{
        // marginTop: '3px',
        display: "flex",
        // flexGrow: "1 1 auto"
      }}
    >
      {" "}
      {children}{" "}
    </Grid>
  ),
};

interface IDefault {
  txt_filter: string;
  select_data: IUser[];
}

const defaultValue: IDefault = {
  txt_filter: "",
  select_data: [],
};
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
          size="md"
          onClick={handleClick}
          variant="outlined"
          sx={{
            // width: '100%',
            // // justifyContent: 'start',
            // border: checked ? '1px solid #20a6bb' : '0.1px solid #ddc4c4',
            // backgroundColor: checked ? '#20a6bb' : 'rgba(0, 0, 0, 0.04)',
            // color: checked ? '#20a6bb' : 'black',
            // padding: 0.5,
            // transition: 'all 0.3s ease',
            // // borderRadius: '5px',

            // "--Chip-radius": "2px"
            width: "100%",
            border: checked ? "1px solid #20a6bb" : "0.1px solid #ddc4c4",
            backgroundColor: checked ? "#20a6bb" : "rgba(0, 0, 0, 0.04)",
            color: checked ? "#ffffff" : "black",
            padding: 0.5,
            transition: "all 0.4s ease-in-out",
            borderRadius: "6px",
            transform: checked ? "scale(1.02)" : "scale(1)",
            boxShadow: checked
              ? "0 0 8px rgba(32, 166, 187, 0.5)"
              : "0 0 0 rgba(0, 0, 0, 0)",

            "--Chip-radius": "2px",
          }}
          startDecorator={<Checkbox checked={checked} label={null} size="sm" />}
        >
          <Box
            key={item.user_id}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 0.5,
            }}
          >
            <AvatarAT
              // value={item.avtar}
              // sx={{borderRadius: '50%'}}
              displayValue={item.avtar?.[0] || "U"}
              flag=""
              reference_id={item.user_id}
              uniqueKey={""}
              size={"sm"}
            ></AvatarAT>
            <Stack spacing={0.1}>
              <Typography level="title-sm" fontWeight="md">
                {item.user_name_new}
              </Typography>
              <Typography level="body-sm" color="neutral" fontSize={10}>
                {item.user_display_name}
              </Typography>
            </Stack>
          </Box>
        </Chip>
      </Tooltip>
    );
  }
);

interface IProps { defaultSelectedUsers?: IUser[]; }

const Hcs_patient_visible_list_pop_seg = ({
  ref, defaultSelectedUsers
}: IProps & {
  ref?: React.RefObject<unknown>;
}) => {
  const formMethods = useForm({
    mode: "onBlur",
    defaultValues: {
      txt_filter: "",
      select_data: defaultSelectedUsers ?? [],
    },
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

  const {
    fields: Select,
    update: updateProgress,
    remove,
    append,
  } = useFieldArray({
    control,
    name: "select_data",
  });
  React.useEffect(() => {
    if (defaultSelectedUsers && defaultSelectedUsers?.length > 0) {
      reset({
        txt_filter: "",
        select_data: defaultSelectedUsers,
      });
    }
  }, [defaultSelectedUsers]);
  React.useImperativeHandle(
    ref,
    () => ({
      getData: async () => {
        let params: IUser[] = [];
        await handleSubmit((param: IDefault) => {
          const data = param?.select_data;
          params = data;
        })();
        return params;
      },
      clearAll: async () => {
        reset();
      },
    }),
    []
  );
  const [filterValue, setFilterValue] = React.useState("");
  const [hasSearched, setHasSearched] = React.useState(false);

  const {
    isLoading: isusersLoading,
    error: usersError,
    data: users,
    isFetching: isusersFetching,
  } = useQuery({
    queryKey: ["users"],

    queryFn: async () => {
      return await GetAllUsersEP(0, true, 1, 5, "");
    },
  });

  const filteredUsers = React.useMemo(() => {
    if (!hasSearched) return users?.data;

    const lowerFilter = filterValue.toLowerCase();
    return users?.data?.filter(
      (user: { user_name_new: string; user_display_name: string }) =>
        user.user_name_new.toLowerCase().includes(lowerFilter) ||
        user.user_display_name.toLowerCase().includes(lowerFilter)
    );
  }, [users?.data, filterValue, hasSearched]);

  const filterOnClick = () => {
    const value = getValues("txt_filter") || "";
    setFilterValue(value);
    setHasSearched(true);
  };
  const handleOnClearClick = () => {
    reset({ txt_filter: "" });
    setFilterValue("");
    setHasSearched(false);
  };

  return (
    <FormProvider {...formMethods}>
      <LayoutSet1
        title="Visible To:"

        sx={{
          borderRadius: "16px",
          margin: 0,
          boxShadow: "none",
          borderColor: "divider",
        }}
      >
        <Box sx={{ flex: 1 }}>
          <Loader2
            sx={{
              display: Boolean(isusersLoading || isusersFetching)
                ? "flex"
                : "none",
            }}
            msg={`Loading's data ..`}
          ></Loader2>
          <Grid xs={12}>
            <Stack
              display="flex"
              columnGap={2}
              alignItems="center"
              direction={"row"}
            >
              <InputRF
                name="txt_filter"
                label={"filter"}
                autoComplete="off"
              ></InputRF>
              <Stack marginTop={2} spacing={2} direction="row" height={"26px"}>
                <Button
                  sx={{ padding: "5px 10px", height: "28px" }}
                  size="sm"
                  title="Search"
                  // loading={isListFetching}
                  variant="soft"
                  color="warning"
                  startDecorator={<SearchIcon />}
                  onClick={filterOnClick}
                >
                  Search
                </Button>

                <IconButton
                  sx={{ padding: "5px 10px", height: "28px" }}
                  variant="soft"
                  color="danger"
                  title="Clear"
                  onClick={handleOnClearClick}
                  size="sm"
                >
                  <ClearAllIcon />
                </IconButton>
              </Stack>
              {/* <Button onClick={filterOnClick}> Search</Button> */}
            </Stack>
          </Grid>
          {/* <Grid xs={12} md={4}>
                <Box>
                    <Button onClick={filterOnClick}> Search</Button>
                </Box>
            </Grid> */}

          <Grid xs={12} mt={0.5}>
            <VirtuosoGrid<IUser>
              // data={users ?? []}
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
                    list={Select}
                  />
                );
              }}
            ></VirtuosoGrid>
          </Grid>
        </Box></LayoutSet1>
    </FormProvider>
  );
};
export default React.memo(Hcs_patient_visible_list_pop_seg);
Hcs_patient_visible_list_pop_seg.displayName =
  "Hcs_patient_visible_list_pop_seg";
Chiped.displayName = "Chiped";
