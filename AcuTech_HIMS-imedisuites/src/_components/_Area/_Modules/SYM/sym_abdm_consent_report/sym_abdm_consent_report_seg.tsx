import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import {
  Box,
  Button,
  Checkbox,
  Grid,
  IconButton,
  Option,
  Stack,
  Tooltip,
  Typography,
} from "@mui/joy";
import * as React from "react";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { AgGridReact } from "ag-grid-react";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";
import { ColDef, ICellRendererParams, ITooltipParams } from "ag-grid-community";
import SearchIcon from "@mui/icons-material/Search";
import ClearAllIcon from "@mui/icons-material/ClearAll";
import {
  GlobalDateTimeFormat,
  isParseDateFormatter,
} from "@acutech_utils/appConstants";
import { AllCommunityModule, ModuleRegistry } from "ag-grid-community";
import { FormProvider, useForm } from "react-hook-form";
import SelectRF from "@acutech_lib/SelectRF";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import { useQuery } from "@tanstack/react-query";
import { iconSize_14px, iconSize_15px } from "@acutech_appearance/iconSize";
import DateTimePickerRF from "@acutech_lib/DateTimePickerRF";
import { GetHipConsentCurrentStatusEP } from "@acutech_WEP/Abdmcon/HIP/hipWEB/hipWEB";
import { format } from "date-fns";
import { GetSystemProfileValuesEP } from "@acutech_WEP_GLOBAL/SYM/sym_profilesWEB/sym_profilesWEB";
import { IGetSystemProfileValuesEP } from "@acutech_WEP_GLOBAL/SYM/sym_profilesWEB/Isym_profilesWEB";

ModuleRegistry.registerModules([AllCommunityModule]);
export interface IData {
  patient_abha_address: string;
  hi_type: string;
  date_from: string;
  date_to: string;
  expire_on: string;
  granted_on: string;
  revoked_on: string;
  granted_status: string;
  revoked_status: string;
  consent_id: string;
  current_status: string;
}
interface IDefaultValue {
  ddl_hi_types: string[];
  ddl_current_status: string[];
  to_date: Date | string;
  from_date: Date | string;
}
const currentStatusRenderer = (name: ICellRendererParams) => (
  <Tooltip
    variant="outlined"
    arrow
    title={
      <React.Fragment>
        {name?.data?.granted_on && (
          <Typography level="body-xs">
            <Typography level={"title-sm"}>Granted On : </Typography>{" "}
            {isParseDateFormatter(
              name?.data?.granted_on,
              GlobalDateTimeFormat(),
            )}
          </Typography>
        )}
        {name?.data?.expire_on && (
          <Typography level="body-xs">
            <Typography level={"title-sm"}>Expire On :</Typography>{" "}
            {isParseDateFormatter(
              name?.data?.expire_on,
              GlobalDateTimeFormat(),
            )}
          </Typography>
        )}
        {name?.data?.revoked_on && (
          <Typography level="body-xs">
            <Typography level={"title-sm"}>Revoked On : </Typography>{" "}
            {isParseDateFormatter(
              name?.data?.revoked_on,
              GlobalDateTimeFormat(),
            )}
          </Typography>
        )}
      </React.Fragment>
    }
  >
    <Typography level="body-xs">{name?.data?.current_status}</Typography>
  </Tooltip>
);
const Sym_abdm_consent_report_seg = () => {
  const defaultValue: IDefaultValue = {
    ddl_hi_types: [],
    to_date: new Date(),
    from_date: new Date(
      new Date().getFullYear(),
      new Date().getMonth(),
      new Date().getDate(),
      0,
      1,
      0,
      0,
    ),
    ddl_current_status: ["GRANTED", "REVOKED", "EXPIRED"],
  };
  const formMethods = useForm<IDefaultValue>({
    defaultValues: defaultValue,
  });
  const {
    getValues,
    reset,
    handleSubmit,
    watch,
    setValue,
    control,
    register,
    setFocus,
    formState: { isValid: fromIsValid },
  } = formMethods;
  
  const [rowData, setRowData] = React.useState<IData[]>([]);
  const currentStatusMemo = React.useCallback(
    (props: ICellRendererParams) => currentStatusRenderer(props),
    [],
  );
  const [columnDefs, setColumnDefs] = React.useState<ColDef[]>([
    {
      headerName: `Sl No`,
      field: "sl_no",
      width: 70,
      valueGetter: (params: any) => {
        const index = params.node.rowIndex + 1;
        return index.toString().padStart(2, "0");
      },
      pinned: "left",
    },
    {
      headerName: `Patient ABHA`,
      field: "patient_abha_address",
      width: 200,
      pinned: "left",
    },
    {
      headerName: `Created On`,
      field: "created_on",
      width: 150,
      valueFormatter: (params) =>
        isParseDateFormatter(params?.value, GlobalDateTimeFormat()),
    },

    {
      headerName: `Date From`,
      field: "date_from",
      width: 150,
      valueFormatter: (params) =>
        isParseDateFormatter(params?.value, GlobalDateTimeFormat()),
    },
    {
      headerName: `Date To`,
      field: "date_to",
      width: 150,
      valueFormatter: (params) =>
        isParseDateFormatter(params?.value, GlobalDateTimeFormat()),
    },
    {
      headerName: `Health Information Type`,
      field: "hi_type",
      width: 380,
      tooltipValueGetter: (p: ITooltipParams) => {
        return p?.data?.hi_type;
      },
    },
    {
      headerName: `Current Status`,
      field: "current_status",
      width: 130,
      cellStyle: {
        display: "flex",
        alignItems: "center",
      },
      cellRenderer: (params: ICellRendererParams) => {
        return currentStatusMemo(params);
      },
    },
  ]);
  const { data: abdmHealthList } = useQuery({
    queryKey: ["ABDM_HEALTH_INFO_TYPE"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const res = await GetQuickCodesEP("ABDM_HEALTH_INFO_TYPE", true, 5, 1);
      return res?.data;
    },
  });
  const { data: currentStatusdata } = useQuery({
    queryKey: ["SYM_CURRENT_STATUS"],
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const res = await GetQuickCodesEP("SYM_CURRENT_STATUS", true, 5, 1);
      return res?.data;
    },
  });

  const {
      data: systemProfileValues,
    } = useQuery<IGetSystemProfileValuesEP>({
      queryKey: ["GetSystemProfileValuesEP"],
      queryFn: async () => {
        const profileNames =
          "ABDM_FACILITY_ID";
        const res = await GetSystemProfileValuesEP(profileNames, true);
        return res.data && res.data.length > 0 ? res.data[0] : null;
      },
    });


  const {
    data: consentData,
    refetch: consentReftch,
    isLoading: isConsentLoading,
    isFetching: isConsentFetching,
  } = useQuery({
    queryKey: ["GetHipConsentCurrentStatus",systemProfileValues?.profile_defined_value],
        enabled: !!systemProfileValues?.profile_defined_value,
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const vValues = getValues();
      const res = await GetHipConsentCurrentStatusEP(
        vValues?.from_date
          ? format(vValues?.from_date as Date, "yyyy-MM-dd HH:mm:ss")
          : "",

        vValues?.to_date
          ? format(vValues?.to_date as Date, "yyyy-MM-dd HH:mm:ss")
          : "",
        vValues?.ddl_current_status?.toString()
          ? vValues?.ddl_current_status?.toString()
          : "",
        "",
        vValues?.ddl_hi_types?.toString()
          ? `{"hi_types":"${vValues?.ddl_hi_types?.toString()}"}`
          : "",systemProfileValues?.profile_defined_value as ""
      );
      return res?.data;
    },
  });
  const handleClear = () => {
    reset(defaultValue);
  };
  const gridStyle = React.useMemo(
    () => ({
      height: "calc(100vh - var(--Header-height) - 100px)",
      width: "100%",
    }),
    [],
  );
  React.useEffect(() => {
    if (consentData) {
      setRowData(consentData);
    } else {
      setRowData([]);
    }
  }, [consentData]);
  return (
    <FormProvider {...formMethods}>
      <LayoutSet1 title={"ABDM Consent Report"}>
        <Grid container sx={containerSpacing2CSS}>
          <Grid xs={12} sm={2} md={2}>
            <DateTimePickerRF
              name={"from_date"}
              label={"From Date"}
              format={"dd/MM/yyyy HH:mm"}
              ampm={false}
            ></DateTimePickerRF>
          </Grid>
          <Grid xs={12} sm={2} md={2}>
            <DateTimePickerRF
              name={"to_date"}
              label={"To Date"}
              format={"dd/MM/yyyy HH:mm"}
              ampm={false}
            ></DateTimePickerRF>
          </Grid>
          <Grid xs={12} sm={3} md={3}>
            <SelectRF
              name="ddl_current_status"
              label={"Current Status"}
              multiple
              isCheckbox={true}
            >
              {currentStatusdata?.map(
                (
                  x: {
                    quick_code_value_id: number;
                    code: string;
                    description: string;
                  },
                  index: number,
                ) => (
                  <Option key={x?.quick_code_value_id} value={x?.code}>
                    {x?.code}
                  </Option>
                ),
              )}
            </SelectRF>
          </Grid>
          <Grid xs={12} sm={3} md={3}>
            <SelectRF
              name="ddl_hi_types"
              label={"Hi types"}
              multiple
              isCheckbox={true}
            >
              {abdmHealthList?.map(
                (x: {
                  quick_code_value_id: number;
                  code: string;
                  description: string;
                }) => (
                  <Option key={x?.quick_code_value_id} value={x?.code}>
                    <Checkbox overlay label={x?.description}></Checkbox>
                  </Option>
                ),
              )}
            </SelectRF>
          </Grid>
          <Grid xs={12} sm={2} md={2} display={"flex"} alignItems={"flex-end"}>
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
                onClick={() => consentReftch()}
                loading={isConsentLoading || isConsentFetching}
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
                onClick={() => handleClear()}
              >
                <ClearAllIcon sx={{ ...iconSize_15px }} />
              </IconButton>
            </Stack>
          </Grid>
          <Grid xs={12}>
            <Box sx={gridStyle}>
              <AgGridReact
                // ref={gridRef}
                rowData={rowData}
                columnDefs={columnDefs}
                loading={isConsentLoading || isConsentFetching}
                gridOptions={{
                  theme: agGridThemeAT,
                }}
              />
            </Box>
          </Grid>
        </Grid>
      </LayoutSet1>
    </FormProvider>
  );
};
export default React.memo(Sym_abdm_consent_report_seg);
Sym_abdm_consent_report_seg.displayName = "Sym_abdm_consent_report_seg";
