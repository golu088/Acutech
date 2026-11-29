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
  Tooltip,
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
import DateTimePickerRF from "@acutech_lib/DateTimePickerRF";
import { GlobalDateTimeFormat } from "@acutech_utils/appConstants";
import SwitchRF from "@acutech_lib/SwitchRF";
import { iconSize_15px } from "@acutech_appearance/iconSize";
import { GetItemShipmentListEP } from "@acutech_WEP_FORMS/PUS/pus_item_shipment_formWEB";
interface IinitValues {
  
  txt_search_key: string;
    dt_from_date: Date | string | null;
  dt_to_date: Date | string | null;
  swt_filter_type:boolean
}
export interface IShipmentListData {
  item_shipment_header_id: number;
  item_shipment_number: string;
  supplier_invoice_date: string;
  invoice_no: string;
  supplier_id: number;
  supplier_name: string;
  supplier_code: string;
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

const Pus_item_shipment_form_navigator_sgm = ({
  onHandleItemClick,
  sectionProperty,
  checkSelected,
  sec_employee_id,
}: IProp) => {
  const router = useRouter();

  const initValues: IinitValues = {

    dt_from_date: new Date(new Date().setHours(0, 0, 0, 0)),
  dt_to_date: new Date(),

    txt_search_key: "",
    swt_filter_type:false
  };

  const formMethods = useForm({
    defaultValues: initValues,
  });
  const { getValues, reset, watch, setValue: frmSetValue } = formMethods;
  const [segmentProperties, setSegmentProperty] = React.useState({
    navFlag: "LOADED",
    navLabel: "Searching..",
    forceKey: +new Date(),
  });
  

   const {
    data: shipmentList,
    isLoading: isShipmentLoading,
    isFetching: isShipmentFetching,
    isError: isShipmentDataError,
    refetch: refreshShipmentData,
  } = useQuery<IShipmentListData[]>({
    queryKey: ["GetItemShipmentListEP"],
    queryFn: async () => {
       let Vvalue = getValues();


      const res = await GetItemShipmentListEP(
        Vvalue?.dt_from_date?.toLocaleString() ?? "",
        Vvalue?.dt_to_date?.toLocaleString() ?? "",
        Vvalue?.txt_search_key ?? "",
        Vvalue?.swt_filter_type === true ? "ALL" : "BETWEEN",
        true,
        2,
        1
      );
      return res?.data ?? [];
    },
  });
  const [selectedIndex, setSelectedIndex] = React.useState<Number>();
  const Vvalue = getValues();
 

 
  const handleOnSearchClick = () => {
    refreshShipmentData();
  };
  React.useEffect(() => {
    if (sectionProperty) {
      refreshShipmentData();
    }
  }, [sectionProperty]);

  React.useEffect(() => {
    if (isShipmentLoading || isShipmentFetching) {
      setSegmentProperty((prev) => ({
        ...prev,
        navLabel: "Loading...",
        navFlag: "LOAD",
        forceKey: +new Date(),
      }));
    } else if (isShipmentDataError === true) {
      setSegmentProperty((prev) => ({
        ...prev,
        navLabel: `Something Went Wrong`,
        navFlag: "ERROR",
        forceKey: +new Date(),
      }));
    } else if (isShipmentFetching === false) {
      setSegmentProperty((prev) => ({
        ...prev,
        navLabel: `Count : ${
          shipmentList ? shipmentList?.length : 0
        }`,
        navFlag: "LOADED",
        forceKey: +new Date(),
      }));
    }
  }, [isShipmentLoading, isShipmentFetching, shipmentList]);

  const handleOnEdit = React.useCallback((data: { employee_id: number }) => {
  //  router.push(
     // `/EMS/ems_employee_master_form?Employee_id=${data.employee_id}`
   // );

    onHandleItemClick && onHandleItemClick(data?.employee_id);
  }, []);
  const handleOnClear = () => {
    reset(initValues);
  };
   const toDateWatch = watch("dt_to_date");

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
            <Grid xs={6}>
                         <DateTimePickerRF
                           name="dt_from_date"
                           format={GlobalDateTimeFormat()}
                           isRequired={true}
                           maxDate={toDateWatch}
                           rules={{
                             validate: (value: string) => {
                               if (value && toDateWatch && new Date(value) > toDateWatch) {
                                 return "From Date cannot be greater than To Date";
                               }
                               return true;
                             },
                           }}
                         ></DateTimePickerRF>
                       </Grid>

                        <Grid xs={6}>
                                     <DateTimePickerRF
                                       name="dt_to_date"
                                       format={GlobalDateTimeFormat()}
                                       isRequired={true}
                                       maxDate={new Date()}
                                     ></DateTimePickerRF>
                                   </Grid>
                                   
                                               <Grid sm={4.7} sx={{ display: 'flex' }}>
                                                 <SwitchRF
                                                   name="swt_filter_type"
                                                   startDecorator={"Between"}
                                                   endDecorator={"All"}
                                                   size="sm"
                                                   sx={{
                                                     "--Switch-trackWidth": "70px",
                                                     "--Switch-trackHeight": "26px",
                                                     "--Switch-thumbSize": "20px",
                                                   }}
                                                 ></SwitchRF>
                                               </Grid>
                                               
                                                           <Grid sm={4.8}>
                                                             <InputRF
                                                               name="txt_search_key"
                                                               placeholder="Search Key"
                                                               autoComplete="off"
                                                               sx={{
                                                                 alignSelf: "center",
                                                               }}
                                                             ></InputRF>
                                                           </Grid>
                                               
                                                           <Grid sm={2.5}
                                                             sx={{
                                                               display: "flex",
                                                               alignItems: "flex-end"
                                                             }}
                                                           >
                                                             <Stack
                                                               sx={{
                                                                 flexDirection: "row",
                                                                 justifyContent: "space-between",
                                                                 columnGap: 1,
                                                               }}
                                                             >
                                                               <Tooltip title="Search">
                                                                 <IconButton
                                                                   onClick={handleOnSearchClick}
                                                                  // loading={isNavLoading}
                                                                   variant="soft"
                                                                   color="warning"
                                                                   sx={{ flexGrow: 1 }}
                                                                 >
                                                                   <SearchIcon sx={{ ...iconSize_15px }}></SearchIcon>
                                                                 </IconButton>
                                                               </Tooltip>
                                               
                                                               <Tooltip title="Clear Filter">
                                                                 <IconButton
                                                                  // onClick={onHandleClearClick}
                                                                   variant="soft"
                                                                   color="danger"
                                                                 >
                                                                   <ClearAllIcon sx={{ ...iconSize_15px }}></ClearAllIcon>
                                                                 </IconButton>
                                                               </Tooltip>
                                               
                                               
                                                             </Stack>
                                                           </Grid>
         
          </Grid>
        </Box>
       <div
          style={{ height: "100vh", display: "flex", flexDirection: "column" }}
        >
            {shipmentList && shipmentList.length > 0 ? (
          <Virtuoso
            className="scrollbox"
            data={shipmentList ?? []}
            components={MUIComponents}
            style={{ flexGrow: 1 }}
            itemContent={(index) => {
              const user =  shipmentList?.[index];

              // let user: any = [];
              // if (EmployeeList?.data[index]) {
              //   user = EmployeeList?.data[index];
              // }
              var isSelected = sec_employee_id === user?.item_shipment_header_id;
              console.log("isSelected", isSelected, selectedIndex);
              return (
                <ListItemButton
                  key={user?.item_shipment_header_id}
                  onClick={() => {
                  //  handleOnEdit(user);
                    setSelectedIndex(user?.item_shipment_header_id); // Set the selected index
                  }}
                  sx={{
                    backgroundColor:
                      sec_employee_id === user?.item_shipment_header_id
                        ? "#DDE7EE"
                        : "transparent",
                  }}
                >
                     <ListItemDecorator
                                      sx={{ "--ListItemDecorator-size": "15px", mr: 0.1 }}
                                    >
                                      {index + 1}
                                    </ListItemDecorator>
                 <ListItemContent>
                                    <Typography
                                      level="title-sm"
                                      sx={{
                                        fontSize: "11px",
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 0.5,
                                        minWidth: 0,
                                      }}
                                    >
                                      <Box
                                        component="span"
                                        sx={{
                                          whiteSpace: "nowrap",
                                          overflow: "hidden",
                                          textOverflow: "ellipsis",
                                          display: "block",
                                          flexShrink: 1,
                                          minWidth: 0,
                                        }}
                                      >
                                        {user?.supplier_name}
                                      </Box>
                
                                      {user?.supplier_code && user?.supplier_code !== "" && (
                                        <Box component="span" sx={{ flexShrink: 0 }}>
                                          |
                                        </Box>
                                      )}
                
                                      {user?.supplier_code && (
                                        <Box
                                          component="span"
                                          sx={{
                                            whiteSpace: "nowrap",
                                            flexShrink: 0,
                                            fontWeight: 500,
                                          }}
                                        >
                                          {user?.supplier_code}
                                        </Box>
                                      )}
                                    </Typography>
                
                                    <Typography
                                      level="body-sm"
                                      noWrap
                                      sx={{
                                        display: "flex",
                                        columnGap: "25px",
                                        alignItems: "flex-end",
                                      }}
                                    >
                                      <Typography
                                        level="body-sm"
                                        sx={{
                                          display: "flex",
                
                                          alignItems: "flex-end",
                                        }}
                                      >
                                        <Tooltip arrow title={"Shipment Number"}>
                                          <span>
                                            {user?.supplier_code
                                              ? ` ${user?.item_shipment_number} | `
                                              : ""}{" "}
                                          </span>
                                        </Tooltip>
                
                                        <Tooltip arrow title={"Billing Date"}>
                                          <span>
                                            {user?.supplier_invoice_date
                                              ? `${new Date(
                                                user?.supplier_invoice_date
                                              ).toLocaleDateString("en-GB")}`
                                              : ""}{" "}
                                          </span>
                                        </Tooltip>
                                      </Typography>
                                    </Typography>
                                  </ListItemContent>
                </ListItemButton>
              );
            }}
            />
          )
          
          : (
                    <Stack
                      sx={{
                        marginTop: 2,
                        justifyContent: "center",
                        alignItems: "center",
                      }}
                    >
                      <Typography level="body-md" color="danger">
                        Data Not Found
                      </Typography>
                    </Stack>
                  )}
        </div> 
      </Stack>
    </FormProvider>
  );
};
export default React.memo(Pus_item_shipment_form_navigator_sgm);
Pus_item_shipment_form_navigator_sgm.displayName =
  "Pus_item_shipment_form_navigator_sgm";
