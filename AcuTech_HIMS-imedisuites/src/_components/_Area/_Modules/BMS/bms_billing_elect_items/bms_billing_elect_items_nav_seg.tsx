"use client";
import {
  Avatar,
  Box,
  Grid,
  List,
  ListDivider,
  ListItem,
  ListItemButton,
  ListItemContent,
  ListItemDecorator,
  Stack,
  Typography,
  Option,
  Button,
  IconButton,
  Chip,
  Tooltip,
} from "@mui/joy";
import { deepOrange } from "@mui/material/colors";
import * as React from "react";
import { FormProvider, useForm } from "react-hook-form";
import { Components, Virtuoso } from "react-virtuoso";
import { AnimatePresence, motion } from "framer-motion";
import { AV_FadeInOut } from "@acutech_utils/AnimationVariant";
import { containerSpacing2CSS, CSSSubTiltle1, CSSTiltle1 } from "@acutech_appearance/customStyle";
import InputRF from "@acutech_lib/InputRF";
import SelectRF from "@acutech_lib/SelectRF";
import SearchIcon from "@mui/icons-material/Search";
import ClearAllIcon from "@mui/icons-material/ClearAll";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import Bms_billing_elect_nav_tabs_sgm from "./bms_billing_elect_nav_tabs_seg";
import FilterAltIcon from "@mui/icons-material/FilterAlt";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { GetDiagnosticCenterBillListEP } from "@acutech_WEP_FORMS/BMS/bms_billing_linesWEB/bms_billing_linesWEB";
import { useQuery } from "@tanstack/react-query";
import { GlobalDateTimeFormat, isParseDateFormatter } from "@acutech_utils/appConstants";
import { useRouter } from "next/navigation";
import { GetDepartmentsEP } from "@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/sym_departmentsWEB";
import { IDepartment } from "@acutech_WEP_GLOBAL/SYM/sym_departmentsWEB/Isym_departmentsWEB";
import { GetReferralToEP } from "@acutech_WEP_GLOBAL/SYM/sym_referral_toWEB/sym_referral_toWEB";
const initValues: {
  txt_search_key: string;
  ddl_status: boolean;
  dt_from_date: Date | null;
  dt_to_date: Date | null;
  ddl_department: number[];
  ddl_dignostic_center: string[];
} = {
  txt_search_key: "",
  ddl_status: true,
  dt_from_date: new Date(
    new Date().getFullYear(),
    new Date().getMonth(),
    new Date().getDate() - 15,
    0,
    1,
    0,
    0
  ),
  dt_to_date: new Date(),
  // dt_from_date: null,
  // dt_to_date: null,
  ddl_department: [0],
  ddl_dignostic_center: [],
};
type MUIComponentsListProps = {
  style?: React.CSSProperties;
  children: React.ReactNode;
};
interface IProps {
  checkSelected?: boolean
  sectionProperty?: boolean;
  BillingHeaderId?: number | null;
  NavtabValue: (tabValue: string) => void
  selectednavData: (navData: any) => void;
  urlId: {
    temp_bill_no: string;
    bill_type: string;
  }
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

  // Group: ({ children, style, ...props }) => {
  //     return (
  //         <ListSubheader
  //             component="div"
  //             {...props}
  //             style={{
  //                 ...style,
  //                 backgroundColor: 'var(--ifm-color-content-inverse)',
  //                 margin: 0,
  //             }}
  //         >
  //             {children}
  //         </ListSubheader>
  //     )
  // },
} as Components;
const Bms_billing_elect_items_nav_seg = ({
  sectionProperty,
  checkSelected,
  BillingHeaderId,
  NavtabValue,
  selectednavData,
  urlId
}: IProps) => {
  const [selectedIndex, setSelectedIndex] = React.useState<Number>();
  const [clickFilter, setClickFilter] = React.useState(false);
  const router = useRouter();
  const [segmentProperties, setSegmentProperty] = React.useState({
    navFlag: "LOADED",
    navLabel: "Searching..",
    forceKey: +new Date(),
  });
  const [tabValues, setTabValues] = React.useState<string>('');
  const [data, setData] = React.useState(null);
  const tabValue = React.useCallback((tabValue: string) => {
    setTabValues(tabValue);
  }, [tabValues]);
  // console.log("tabValues", tabValues, data, sectionProperty)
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
  const fromDateWatch = watch("dt_from_date")
  const toDateWatch = watch("dt_to_date")
  const dept = watch("ddl_department")
  const { data: departmentList } = useQuery({
    queryKey: [
      // "hcs_user_help_desk_opd_filter",
      "GetDepartmentsEP",
      tabValues,
      fromDateWatch,
      toDateWatch,
    ],
    queryFn: async () => {
      let bill_type = '';

      if (tabValues === 'IPD') {
        bill_type = 'CAT120';
      } else if (tabValues === 'OPD') {
        bill_type = 'CAT130';
      } else if (tabValues === 'Casualty') {
        bill_type = 'CAT190';
      }
      const jsonFilter = {
        flag: "BILLED_DEPARTMENTS_AGAINST_PATHOLOGY_RADIOLOGY",
        from_date: fromDateWatch?.toISOString() as string,
        to_date: toDateWatch?.toISOString() as string,
        bill_type: bill_type,
      };
      return await GetDepartmentsEP(
        0,
        1,
        true,
        5,
        1,
        // ""
        JSON.stringify(jsonFilter)
      );
    },
  });
  const {
    isLoading: isDignosticLoading,
    error: DignosticError,
    data: Dignostic,
    isFetching: isDignosticFetching,
    isError: isDignosticError,
    isRefetching: isDignosticRefetching,
    refetch: refetchDiagnosticList,
  } = useQuery({
    queryKey: ["DiagnosticListKey", tabValues, fromDateWatch, toDateWatch],
    queryFn: async () => {
      const vValues = getValues();
      let bill_type = '';

      if (tabValues === 'IPD') {
        bill_type = 'CAT120';
      } else if (tabValues === 'OPD') {
        bill_type = 'CAT130';
      } else if (tabValues === 'Casualty') {
        bill_type = 'CAT190';
      }
      return await GetDiagnosticCenterBillListEP(
        // urlId?.bill_type,
        bill_type,
        vValues?.ddl_department?.join(','), '', fromDateWatch?.toISOString(), toDateWatch?.toISOString(), vValues?.txt_search_key, '', '', vValues?.ddl_status, 5, 1);
    },
  });
  // console.log("Dignostic", Dignostic)

  const { data: DisonisticCenter } = useQuery({
    queryKey: ["DisonisticCenter", dept, toDateWatch, fromDateWatch],
    queryFn: async () => {
      // const vValue = getValues()
      const json_filter = {
        "from_date": toDateWatch,
        "to_date": toDateWatch,
        "department_id": dept?.join(',')
      }
      return await GetReferralToEP("LAB_FILTER", true, 5, 1, JSON.stringify(json_filter));
    },
  });
  React.useEffect(() => {
    if (isDignosticLoading || isDignosticFetching) {
      setSegmentProperty((prev) => ({
        ...prev,
        navLabel: "Loading...",
        navFlag: "LOAD",
        forceKey: +new Date(),
      }));
    } else if (isDignosticError === true) {
      setSegmentProperty((prev) => ({
        ...prev,
        navLabel: `Something Went Wrong`,
        navFlag: "ERROR",
        forceKey: +new Date(),
      }));
    } else if (isDignosticFetching === false) {
      setSegmentProperty((prev) => ({
        ...prev,
        navLabel: `Count : ${Dignostic.data ? Dignostic.data.length : 0}`,
        navFlag: "LOADED",
        forceKey: +new Date(),
      }));
    }
  }, [isDignosticLoading, isDignosticFetching, Dignostic]);

  console.log("data", data)
  const handleOnEdit = React.useCallback((data: any) => {
    setData(data)
    router.push(
      `/BMS/bms_billing_elect_type?billing_header_id=${data.billing_header_id}&temp_nill_no=${data?.temp_bill_no ?? ''}&Cc=${data?.bill_type}`
    );
  }, [data]);
  const handleOnSearch = async () => {
    await refetchDiagnosticList();
    // reset(initValues);
  };
  const handleOnClearClick = async () => {
    await refetchDiagnosticList();
    reset(initValues);
  };
  React.useEffect(() => {
    if (sectionProperty) {
      refetchDiagnosticList();
    }
  }, [sectionProperty]);
  // console.log("Dignostic", Dignostic?.data)
  React.useEffect(() => {
    if (BillingHeaderId !== null && BillingHeaderId) {
      setSelectedIndex(BillingHeaderId);
    }
    if (checkSelected === true) {
      setSelectedIndex(undefined);
    }
  }, [checkSelected, BillingHeaderId]);

  React.useEffect(() => {
    if (tabValues) {
      NavtabValue(tabValues);
    }

  }, [tabValues]);
  React.useEffect(() => {
    if (data !== null) {
      selectednavData(data)
    }
  }, [data])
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
            {/* <Grid xs={12}> */}
            {/* </Grid> */}
          </Stack>
          <Bms_billing_elect_nav_tabs_sgm tabValue={tabValue} urlId={urlId} />
          <ListDivider inset="gutter" sx={{ my: 1 }}></ListDivider>
          <Grid container sx={containerSpacing2CSS}>

            <Grid sm={10}>
              <InputRF
                name="txt_search_key"
                label=""
                placeholder="Search Key"
                autoComplete="off"
                endDecorator={
                  <SelectRF name="ddl_status">
                    <Option value={true}>Active</Option>
                    <Option value={false}>Inactive</Option>
                  </SelectRF>
                }
              ></InputRF>
            </Grid>
            <Grid sm={2} display={"flex"} alignItems={"flex-end"}>
              <IconButton
                onClick={() => setClickFilter(!clickFilter)}
                variant="soft"
                color={clickFilter === true ? "primary" : "neutral"}
              >
                <Stack direction={"row"}>
                  <FilterAltIcon fontSize="small" />
                  <KeyboardArrowDownIcon
                    fontSize="small"
                    sx={
                      clickFilter
                        ? { transform: "rotate(180deg)" }
                        : { transform: "0deg" }
                    }
                  />
                </Stack>
              </IconButton>
            </Grid>
            {clickFilter === true && (
              <Grid container sx={containerSpacing2CSS} xs={12}>
                <Grid sm={6}>
                  <DatePickerRF
                    name="dt_from_date"
                    label=""
                    format={"dd/MM/yyyy HH:mm"}
                    // ampm={false}
                    // inputFormat="dd/MM/yyyy"
                    formControlSx={{
                      "& .MuiInput-root": {
                        width: "100%",
                      },
                    }}
                  ></DatePickerRF>
                </Grid>
                <Grid sm={6}>
                  <DatePickerRF
                    name="dt_to_date"
                    label=""
                    format={"dd/MM/yyyy HH:mm"}
                    // ampm={false}
                    // inputFormat="dd/MM/yyyy"
                    formControlSx={{
                      "& .MuiInput-root": {
                        width: "100%",
                      },
                    }}
                  ></DatePickerRF>
                </Grid>
                <Grid xs={12} sm={6}>
                  <SelectRF
                    name="ddl_department"
                    label={"Department"}
                    title={"Department"}
                    placeholder={"Department"}
                    multiple
                  >
                    {/* <Option value={0}>-All-</Option> */}
                    {departmentList?.data &&
                      departmentList?.data?.map((dep: IDepartment) => (
                        <Option key={dep.department_id} value={dep.department_id}>
                          {dep.department_name}
                        </Option>
                      ))}
                  </SelectRF>
                </Grid>
                <Grid xs={12} sm={6}>
                  <SelectRF
                    name="ddl_dignostic_center"
                    label={"Dignostic Center"}
                    title={"Dignostic Center"}
                    placeholder={"Dignostic Center"}
                    multiple
                  >
                    <Option value={-1}>Undentified Lab</Option>
                    {DisonisticCenter?.data?.map((x: any, index: number) => (
                      <Option
                        key={x.referral_to_id}
                        value={x.lab_name}
                        label={x.lab_name}
                      >
                        {x.lab_name}
                      </Option>
                    ))}
                  </SelectRF>
                </Grid>

              </Grid>
            )}

            <Grid sm={12}>
              <Stack
                sx={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  columnGap: 1,
                }}
              >
                <Button
                  variant="soft"
                  color="warning"
                  sx={{ flexGrow: 1 }}
                  onClick={handleOnSearch}
                  loading={isDignosticFetching || isDignosticLoading}
                  startDecorator={<SearchIcon />}
                >
                  Search
                </Button>
                <IconButton
                  variant="soft"
                  color="danger"
                  onClick={handleOnClearClick}
                >
                  <ClearAllIcon />
                </IconButton>
              </Stack>
            </Grid>
          </Grid>
        </Box>

        <Virtuoso
          className="scrollbox"
          data={Dignostic?.data ?? []}
          components={MUIComponents}
          style={{ flexGrow: 1 }}
          itemContent={(index) => {
            const DignosticData = Dignostic?.data[index];
            // setData(DignosticData)
            const isSelected = selectedIndex === DignosticData.billing_header_id;

            return (
              <React.Fragment>
                <ListItemButton
                  onClick={() => {
                    handleOnEdit(DignosticData);
                    setSelectedIndex(DignosticData?.billing_header_id);
                  }}
                  sx={{
                    backgroundColor: isSelected ? "var(--Highlighter-Background)" : "transparent"

                  }}
                >
                  <ListItemDecorator sx={{ "--ListItemDecorator-size": "20px" }}>
                    {index + 1}
                  </ListItemDecorator>
                  <ListItemContent>
                    <Typography sx={{ ...CSSTiltle1, display: 'flex', gap: 0.1, flexWrap: 'wrap' }}>
                      <Tooltip arrow title={"Name"}>
                        <span>{DignosticData?.patient_name}</span>
                      </Tooltip>

                      <span>|</span>

                      <Tooltip arrow title={"SSN"}>
                        <span>{DignosticData?.ssn}</span>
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
                      {DignosticData?.temp_bill_no && (
                        <>
                          <Tooltip arrow title="TempBill Number">
                            <Typography sx={{ ...CSSSubTiltle1, flexShrink: 0 }}>
                              {DignosticData?.temp_bill_no}
                            </Typography>
                          </Tooltip>
                          <Typography sx={{ ...CSSSubTiltle1, px: 0.1 }}>
                            |
                          </Typography>
                        </>
                      )}
                      {DignosticData?.casual_number && (
                        <>
                          <Tooltip arrow title="Casuality Number">
                            <Typography sx={{ ...CSSSubTiltle1, flexShrink: 0 }}>
                              {DignosticData?.casual_number}
                            </Typography>
                          </Tooltip>
                          <Typography sx={{ ...CSSSubTiltle1, px: 0.1 }}>
                            |
                          </Typography>
                        </>
                      )}

                      <Tooltip arrow title="Billing Number">
                        <Typography sx={{ ...CSSSubTiltle1, flexShrink: 0 }}>
                          {DignosticData?.billing_number}
                        </Typography>
                      </Tooltip>

                      <Typography sx={{ ...CSSSubTiltle1, px: 0.1 }}>
                        |
                      </Typography>
                      <div style={{ position: 'relative', flexGrow: 1 }}>
                        <Tooltip arrow title="Billing Date">
                          <Typography
                            level="body-sm"
                            sx={{
                              ...CSSSubTiltle1,

                              px: 0.1,
                              //   maxWidth: hoveredIndex === index ? 'none' : '120px',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                              // whiteSpace: hoveredIndex === index ? 'normal' : 'nowrap',
                              flexShrink: 0,
                            }}
                          >
                            {isParseDateFormatter(DignosticData?.billing_date as Date, GlobalDateTimeFormat())}
                          </Typography>
                        </Tooltip>


                      </div>
                    </Stack>
                  </ListItemContent>
                </ListItemButton>
              </React.Fragment>
            );
          }}
        />
      </Stack>
    </FormProvider>
  );
};
export default React.memo(Bms_billing_elect_items_nav_seg);
Bms_billing_elect_items_nav_seg.displayName = "Bms_billing_elect_items_nav_seg";
