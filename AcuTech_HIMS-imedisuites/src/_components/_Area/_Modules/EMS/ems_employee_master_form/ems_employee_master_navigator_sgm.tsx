"use client";
import * as React from "react";
import { AV_FadeInOut } from "@acutech_utils/AnimationVariant";
import {
  Avatar,
  Badge,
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
  ListItemProps,
  Option,
  Stack,
  Typography,
} from "@mui/joy";
import { AnimatePresence, motion } from "framer-motion";

import { Components, Virtuoso } from "react-virtuoso";
import { GetEmployeeListEP } from "@acutech_WEP_MASTER/EMS/ems_employee_listWEB/ems_employee_listWEB";
import { useQuery } from "@tanstack/react-query";
import { deepOrange } from "@mui/material/colors";
import { FormProvider, useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";
import SearchIcon from "@mui/icons-material/Search";
import ClearAllIcon from "@mui/icons-material/ClearAll";
import { Component } from "ag-grid-community";
import { GetStatusValueEP } from "@acutech_WEP_GLOBAL/SYM/SYM_StatusWEB/SYM_StatusWEB";
import AvatarAT from "@acutech_lib/AvatarAT/AvatarAT";
interface IinitValues {
  from_date: Date | null;
  to_date: Date | null;
  ddl_employment_status: string;
  txt_search_key: string;
}

interface INavigationContainerProps {
  children?: React.ReactNode;
}
interface IGridComponent {
  style: React.CSSProperties;
  children: React.ReactNode;
}
interface IProp {
  onHandleItemClick: (employee_id: number) => void;
  sectionProperty: boolean;
  checkSelected: boolean;
  sec_employee_id: number;
}
interface MUIComponentsListRef {
  ref: () => void;
  // Add any other methods or properties that you want to expose on the ref
}
type MUIComponentsListProps = {
  style?: React.CSSProperties;
  children: React.ReactNode;
};
// const MUIComponentsList = (
//   {
//     ref: listRef,
//     style,
//     children,
//     ...props
//   }: IGridComponent & {
//     ref: React.RefObject<HTMLUListElement>;
//   }
// ) => {
//   return (
//     <List size="sm" style={{ padding: 0, ...style, margin: 0 }} component="div"
//     sx={{ '--ListItemDecorator-size': '36px'}}

//     slotProps={{
//       root: {
//           ref: listRef,

//       }
//   }}>
//       {children}
//     </List>
//   )
// };

// MUIComponentsList.displayName = 'MUIComponentsList';
// const MUIComponents = {
//   List: MUIComponentsList,

//   Item: ({ children, ...props }: IGridComponent) => {
//     return (
//       // <React.Fragment>
//       //     <ListItem component="div" {...props} style={{ margin: 0 }}>
//       //         <ListItemButton onClick={() => alert('You clicked')}>
//       //             {children}
//       //         </ListItemButton>
//       //     </ListItem>
//       //     <ListDivider inset={'gutter'} />
//       // </React.Fragment>
//       (<React.Fragment>
//         <ListItem component="div" {...props} style={{ margin: 0 }}>

//           {children}

//         </ListItem>
//         <ListDivider inset={'gutter'} />
//       </React.Fragment>)
//     );
//   },

//   // Group: ({ children, style, ...props }) => {
//   //     return (
//   //         <ListSubheader
//   //             component="div"
//   //             {...props}
//   //             style={{
//   //                 ...style,
//   //                 backgroundColor: 'var(--ifm-color-content-inverse)',
//   //                 margin: 0,
//   //             }}
//   //         >
//   //             {children}
//   //         </ListSubheader>
//   //     )
//   // },
// } as Components;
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
      style={
        {
          padding: 0,
          ...style,
          margin: 0,
          "--ListItemDecorator-size": "56px",
        } as React.CSSProperties
      }
      component="div"
      ref={listRef}
    >
      {children}
    </List>
  );
};

MUIComponentsList.displayName = "MUIComponentsList";
type MUIComponentsItemProps = {
  children?: React.ReactNode;
} & ListItemProps;
const MUIComponents = {
  List: MUIComponentsList,

  Item: ({ children, ...props }: MUIComponentsItemProps) => {
    return (
      <React.Fragment>
        <ListItem
          component="div"
          {...props}
          style={{ margin: 0, paddingBlock: 0 }}
        >
          {children}
        </ListItem>
        <ListDivider sx={{ marginBlockEnd: 0 }} inset={"gutter"} />
      </React.Fragment>
    );
  },
} as Components;

const EMS_employee_master_navigator_sgm = ({
  onHandleItemClick,
  sectionProperty,
  checkSelected,
  sec_employee_id,
}: IProp) => {
  const router = useRouter();

  const initValues: IinitValues = {
    from_date: null,
    to_date: null,
    ddl_employment_status: "",

    txt_search_key: "",
  };

  const formMethods = useForm({
    defaultValues: initValues,
  });
  const { getValues, reset, setValue: frmSetValue } = formMethods;
  const [segmentProperties, setSegmentProperty] = React.useState({
    navFlag: "LOADED",
    navLabel: "Searching..",
    forceKey: +new Date(),
  });
  const {
    isLoading: isEmployeeListLoading,
    error: isEmployeeListError,
    data: EmployeeList,
    isError: isEmployeeError,
    isRefetching: isRefetching,
    isFetching: isEmployeeListFetching,
    refetch: empListRefetch,
  } = useQuery({
    queryKey: ["EmployeeList"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      let Vvalue = getValues();
      let json_filter = "";
      if (
        Vvalue.ddl_employment_status != "" &&
        Vvalue.ddl_employment_status != null
      ) {
        json_filter = `{"status_code":"${Vvalue.ddl_employment_status}"}`;
      }

      return await GetEmployeeListEP(
        Vvalue.from_date?.toLocaleString() ?? "",
        Vvalue.to_date?.toLocaleString() ?? "",
        Vvalue.txt_search_key,
        true,
        json_filter?.toString() ?? ""
      );
    },
  });
  const [selectedIndex, setSelectedIndex] = React.useState<Number>();
  const Vvalue = getValues();
  console.log("ddl_employment_status", Vvalue.ddl_employment_status);

  const {
    isLoading: isEmploymentLoading,
    error: employmentError,
    data: employmentList,
    isFetching: isEmploymentFetching,
  } = useQuery({
    queryKey: ["n_assigment_Employment_status"],
    refetchOnWindowFocus: false,
    queryFn: async () => await GetStatusValueEP("EMPLOYMENT_STATUS"),
  });
  const handleOnSearchClick = () => {
    empListRefetch();
  };
  React.useEffect(() => {
    if (sectionProperty) {
      empListRefetch();
    }
  }, [sectionProperty]);

  React.useEffect(() => {
    if (isEmployeeListLoading || isEmployeeListFetching) {
      setSegmentProperty((prev) => ({
        ...prev,
        navLabel: "Loading...",
        navFlag: "LOAD",
        forceKey: +new Date(),
      }));
    } else if (isEmployeeError === true) {
      setSegmentProperty((prev) => ({
        ...prev,
        navLabel: `Something Went Wrong`,
        navFlag: "ERROR",
        forceKey: +new Date(),
      }));
    } else if (isEmployeeListFetching === false) {
      setSegmentProperty((prev) => ({
        ...prev,
        navLabel: `Count : ${
          EmployeeList?.data ? EmployeeList.data.length : 0
        }`,
        navFlag: "LOADED",
        forceKey: +new Date(),
      }));
    }
  }, [isEmployeeListLoading, isEmployeeListFetching, EmployeeList]);

  const handleOnEdit = React.useCallback((data: { employee_id: number }) => {
    router.push(
      `/EMS/ems_employee_master_form?Employee_id=${data.employee_id}`
    );

    onHandleItemClick && onHandleItemClick(data?.employee_id);
  }, []);
  const handleOnClear = () => {
    reset(initValues);
  };

  React.useEffect(() => {
    if (sec_employee_id !== null && sec_employee_id) {
      setSelectedIndex(sec_employee_id);
    }
    if (checkSelected === true) {
      setSelectedIndex(undefined);
    }
  }, [checkSelected, sec_employee_id]);
  console.log("sec_employee_id", sec_employee_id);
  return (
    <FormProvider {...formMethods}>
      <Stack sx={{ flexDirection: "column", flexGrow: 1, height: "100%" }}>
        <Box
          sx={{ borderRadius: "sm", background: "#d0ecf4", px: 0.5, py: 0.45 }}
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
                {segmentProperties.navLabel}{" "}
              </Typography>
            </AnimatePresence>
          </Stack>
          <ListDivider inset="gutter" sx={{ my: 1 }}></ListDivider>
          <Grid container sx={containerSpacing2CSS}>
            <Grid sm={12}>
              <SelectRF
                placeholder="-Select-"
                label={"Employment Status"}
                name="ddl_employment_status"
              >
                <Option key={0} value={0}>
                  {"-Select-"}
                </Option>
                {!isEmploymentLoading && employmentList?.data
                  ? employmentList?.data.map((data: any) => (
                      <Option key={data.value} value={data.value}>
                        {data.value}
                      </Option>
                    ))
                  : null}
              </SelectRF>
            </Grid>
            <Grid sm={12}>
              <InputRF
                name="txt_search_key"
                label="Search Key"
                // endDecorator={
                //   <SelectRF name="ddl_status">
                //     <Option value={1}>Active</Option>
                //     <Option value={0}>Inactive</Option>
                //   </SelectRF>
                // }
              ></InputRF>
            </Grid>
            <Grid sm={12}>
              <Stack
                sx={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  columnGap: 1,
                }}
              >
                <Button
                  onClick={handleOnSearchClick}
                  loading={isEmployeeListFetching}
                  variant="soft"
                  color="warning"
                  sx={{ flexGrow: 1 }}
                  startDecorator={<SearchIcon></SearchIcon>}
                >
                  Search
                </Button>
                <IconButton
                  variant="soft"
                  color="danger"
                  onClick={handleOnClear}
                >
                  <ClearAllIcon></ClearAllIcon>
                </IconButton>
              </Stack>
            </Grid>
          </Grid>
        </Box>
        <div
          style={{ height: "100vh", display: "flex", flexDirection: "column" }}
        >
          <Virtuoso
            className="scrollbox"
            data={EmployeeList?.data ?? []}
            components={MUIComponents}
            style={{ flexGrow: 1 }}
            itemContent={(index) => {
              const user = EmployeeList?.data[index];

              // let user: any = [];
              // if (EmployeeList?.data[index]) {
              //   user = EmployeeList?.data[index];
              // }
              var isSelected = sec_employee_id === user?.employee_id;
              console.log("isSelected", isSelected, selectedIndex);
              return (
                <ListItemButton
                  key={user?.employee_id}
                  onClick={() => {
                    handleOnEdit(user);
                    setSelectedIndex(user?.employee_id); // Set the selected index
                  }}
                  sx={{
                    backgroundColor:
                      sec_employee_id === user?.employee_id
                        ? "#DDE7EE"
                        : "transparent",
                  }}
                >
                  <ListItemContent>
                    <Typography level="title-sm">
                      {/* {user.salutation} {user.first_name} {user.middle_name} {user.last_name} */}
                      {user?.employee_name}
                    </Typography>
                    <Stack direction={"row"} columnGap={1}>
                      <Typography level="body-sm">
                        {user?.employee_code}
                      </Typography>
                      {user?.provider_type && (
                        <Chip
                          //size="sm"
                          variant="outlined"
                          sx={{
                            background: "var(--Main-Header-Background)",
                            "--Chip-radius": "5px",
                            "--Chip-minHeight": "-200px",
                          }}
                        >
                          <Typography
                            level="body-sm"
                            noWrap
                            textColor={"common.white"}
                            fontSize={"10px"}
                            lineHeight={1}
                            justifySelf={"center"}
                          >
                            {user?.provider_type}
                          </Typography>
                        </Chip>
                      )}
                    </Stack>
                  </ListItemContent>
                </ListItemButton>
              );
            }}
          />
        </div>
      </Stack>
    </FormProvider>
  );
};
export default React.memo(EMS_employee_master_navigator_sgm);
EMS_employee_master_navigator_sgm.displayName =
  "EMS_employee_master_navigator_sgm";
