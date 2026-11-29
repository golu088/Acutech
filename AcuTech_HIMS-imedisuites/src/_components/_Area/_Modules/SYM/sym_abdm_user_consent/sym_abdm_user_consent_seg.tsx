import * as React from "react";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { Box, Button, Grid, Stack, Typography } from "@mui/joy";
import Sym_abdm_user_consent_popup_seg from "./sym_abdm_user_consent_popup_seg";
import { AgGridReact } from "ag-grid-react";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";
import { ColDef, ICellRendererParams, ITooltipParams } from "ag-grid-community";
import { AllCommunityModule, ModuleRegistry } from "ag-grid-community";
import Sym_abdm_user_consent_details_seg from "./sym_abdm_user_consent_details_seg";
import {
  GetConsentStatusHistoryEP,
  GetHealthInfoOnRequestByConsentRequestIdEP,
  GetLatestTxnDateByConsentRequestIDEP,
  GetTransactionHealthInfoByConsentRequestEP,
} from "@acutech_WEP/Abdmcon/HIU/hiuWEB/hiuWEB";
import {
  QueryObserverResult,
  RefetchOptions,
  useQuery,
} from "@tanstack/react-query";
import {
  GlobalDateTimeFormat,
  isParseDateFormatter,
} from "@acutech_utils/appConstants";
import Sym_abdm_consent_data_seg from "./sym_abdm_consent_data_seg";
import { CSSSubTiltle1, CSSTiltle1 } from "@acutech_appearance/customStyle";
import { ErrorBoundary } from "react-error-boundary";
import { IGetSystemProfileValuesEP } from "@acutech_WEP_GLOBAL/SYM/sym_profilesWEB/Isym_profilesWEB";
import { GetSystemProfileValuesEP } from "@acutech_WEP_GLOBAL/SYM/sym_profilesWEB/sym_profilesWEB";
ModuleRegistry.registerModules([AllCommunityModule]);
interface ISampleData {
  consent_init_id: number;
  patient_abha_address: string;
  patient_name: string;
  purpose_of_request: string;
  date_from: string;
  health_information_type: string;
  date_to: string;
  erase_date: string;
  current_status: string;
  consent_request_on: string;
  age: string;
  dob: string;
  gender: string;
  uhid: string;
}
interface IProps {
  consentData: ISampleData[];
  consentRefech: (
    options?: RefetchOptions | undefined,
  ) => Promise<QueryObserverResult<any, Error>>;
  isConsentDataFeching: boolean;
  isConsentDataLoading: boolean;
  reset: () => void;
}
const Sym_abdm_user_consent_seg = (props: IProps) => {
  const [rowData, setRowData] = React.useState<ISampleData[]>([]);
  const [openConsentForm, setOpenConsentForm] = React.useState(false);

  const [patientData, setPatientData] = React.useState({
    patientName: "",
    dob: "",
    gender: "",
    age: "",
  });

  const [openConsentDetails, setOpenConsentDetails] = React.useState({
    showPopup: false,
    consentId: 0,
    consentReqId: "",
    hasData: 0,
  });
  const [openConsentData, setOpenConsentData] = React.useState({
    showPopup: false,
    consentId: 0,
    consentReqId: "",
  });

  const [submitData, setSubmitData] = React.useState<ISampleData[]>([]);

  // const { data: HealthInfo, isLoading: isHealthInfoLoading, isFetching: isHealthInfoFetching, refetch: HealthInfoDataRef } = useQuery({
  //   queryKey: ['HealthInfo', openConsentDetails?.consentRequestId],
  //   enabled: openConsentDetails?.consentRequestId !== '',
  //   refetchOnWindowFocus: false,
  //   queryFn: async () => {
  //     return await GetHealthInfoOnRequestByConsentRequestIdEP(openConsentDetails?.consentRequestId, 0, 5, "", 0, 0, 1, '')
  //   }
  // });
  // const { data: TransactionHealth, isLoading: isTransactionHealthLoading, isFetching: isTransactionHealthFetching, refetch: TransactionHealthDataRef } = useQuery({
  //   queryKey: ['TransactionHealth', openConsentDetails?.consentRequestId],
  //   enabled: openConsentDetails?.consentRequestId !== '',
  //   refetchOnWindowFocus: false,
  //   queryFn: async () => {
  //     return await GetTransactionHealthInfoByConsentRequestEP(openConsentDetails?.consentRequestId)
  //   }
  // });

  const [isRefreshLoading, setIsRefreshLoading] = React.useState(false);
  const [expiredData, setExpiredData] = React.useState({
    expired_date: "",
    is_expired: 0,
  });
  const [columnDefs, setColumnDefs] = React.useState<ColDef[]>([
    {
      headerName: `Sl No`,
      field: "sl_no",
      width: 60,
      valueGetter: (params: any) => {
        const index = params.node.rowIndex + 1;
        return index.toString().padStart(2, "0");
      },
      pinned: "left",
    },

    {
      headerName: `Patient ABHA`,
      field: "patient_abha_address",
      width: 160,
      pinned: "left",
      cellStyle: { "align-content": "center" },
      cellRenderer: (params: ICellRendererParams) => {
        return (
          <Stack>
            <Typography sx={{ ...CSSTiltle1 }}>
              {params?.data?.patient_name ?? " "}
            </Typography>
            <Typography sx={{ ...CSSSubTiltle1 }}>
              {params?.data?.patient_abha_address ?? ""}
            </Typography>
          </Stack>
        );
      },
    },
    {
      headerName: `Age / D.O.B.`,
      field: "age_dob",
      width: 120,

      cellStyle: { "align-content": "center" },
      cellRenderer: (params: ICellRendererParams) => {
        return (
          <Stack>
            <Typography sx={{ ...CSSTiltle1 }}>
              {params?.data?.age ?? " "}
            </Typography>
            <Typography sx={{ ...CSSSubTiltle1 }}>
              {params?.data?.dob
                ? new Date(params?.data?.dob).toLocaleDateString("en-GB")
                : ""}
            </Typography>
          </Stack>
        );
      },
    },
    {
      headerName: `Gender`,
      field: "gender",
      width: 70,
    },
    {
      headerName: `Current Status`,
      field: "current_status",
      width: 120,
    },
    {
      headerName: `Purpose of Request`,
      field: "purpose_of_request",
      width: 150,
    },
    {
      headerName: `Date From`,
      field: "date_from",
      width: 125,
      valueFormatter: (params) =>
        isParseDateFormatter(params?.value, GlobalDateTimeFormat()),
    },
    {
      headerName: `Date To`,
      field: "date_to",
      width: 125,
      valueFormatter: (params) =>
        isParseDateFormatter(params?.value, GlobalDateTimeFormat()),
    },
    {
      headerName: `Creation Date`,
      field: "consent_request_on",
      width: 125,
      valueFormatter: (params) =>
        isParseDateFormatter(params?.value, GlobalDateTimeFormat()),
    },
    {
      headerName: `Expiry On`,
      field: "erase_date",
      width: 125,
      valueFormatter: (params) =>
        isParseDateFormatter(params?.value, GlobalDateTimeFormat()),
    },

    {
      headerName: `Health Information Type`,
      field: "health_information_type",
      width: 220,
      tooltipValueGetter: (p: ITooltipParams) => {
        return p?.data?.health_information_type;
      },
    },
    {
      headerName: "View Consent Details",
      width: 150,
      pinned: "right",
      cellRenderer: (params: ICellRendererParams) => (
        <Stack sx={{ display: "flex", flexDirection: "row", gap: 1 }}>
          {/* {params?.data?.is_denied === 0 && ( */}
          <Button
            size="sm"
            onClick={() => {
              setPatientData({
                patientName: params?.data?.patient_name,
                dob: params?.data?.dob,
                age: params?.data?.age,
                gender: params?.data?.gender,
              });
              setExpiredData({
                expired_date: params?.data?.erase_date,
                is_expired: params?.data?.is_expired,
              }),
                setOpenConsentDetails({
                  showPopup: true,
                  consentId: params?.data?.consent_init_id,
                  consentReqId: params?.data?.consent_request_id,
                  hasData: params?.data?.has_data,
                });
            }}
          >
            Status
          </Button>
          {/* )} */}
          {params?.data?.has_data === 1 &&
            params?.data?.is_denied === 0 &&
            params?.data?.is_expired === 0 &&
            params?.data?.is_revoked === 0 && (
              <Button
                size="sm"
                onClick={() => {
                  setPatientData({
                    patientName: params?.data?.patient_name,
                    dob: params?.data?.dob,
                    age: params?.data?.age,
                    gender: params?.data?.gender,
                  });
                  setOpenConsentData({
                    showPopup: true,
                    consentId: params?.data?.consent_init_id,
                    consentReqId: params?.data?.consent_request_id,
                  });
                }}
              >
                Data
              </Button>
            )}
        </Stack>
      ),
    },
  ]);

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
    isLoading: isConsentStatusHistoryLoading,
    error: ConsentStatusHistoryError,
    data: ConsentStatusHistory,
    isFetching: isConsentStatusHistoryFeching,
    refetch: ConsentStatusHistoryRefech,
  } = useQuery({
    queryKey: ["GetConsentStatusHistory", openConsentDetails?.consentId, systemProfileValues?.profile_defined_value],
    enabled: openConsentDetails?.consentId > 0,
    queryFn: async () => {
      return await GetConsentStatusHistoryEP(
        "",
        openConsentDetails?.consentId ?? 0,
        0,
        0,
        "",
        0,
        0,
        0,
        "",
        systemProfileValues?.profile_defined_value as ""
      );
    },
  });

  const {
    isLoading: isHealthInfoLoading,
    error: HealthInfoError,
    data: HealthInfoData,
    isFetching: isHealthInfoFeching,
    refetch: HealthInfoRefech,
  } = useQuery({
    queryKey: ["GetHealthInfoOnRequestByConsentRequest",systemProfileValues?.profile_defined_value],
    enabled: false,
    queryFn: async () => {
      return await GetHealthInfoOnRequestByConsentRequestIdEP(
        openConsentDetails?.consentReqId !== ""
          ? openConsentDetails?.consentReqId
          : openConsentData?.consentReqId,
          systemProfileValues?.profile_defined_value as ""
      );
    },
  });
  const {
    isLoading: isExpiredDataFetchDataLoading,
    error: ExpiredDataError,
    data: ExpiredData,
    isFetching: iExpiredDataFeching,
  } = useQuery({
    queryKey: [
      "GetLatestTxnDateByConsentRequestID",
      openConsentData?.consentReqId,
      openConsentDetails?.consentReqId,
      systemProfileValues?.profile_defined_value
    ],
    enabled: openConsentData?.consentReqId !== "",
    queryFn: async () => {
      return await GetLatestTxnDateByConsentRequestIDEP(
        openConsentData?.consentReqId ?? "",
        "",

        true,
        0,
        0,
        "",
        0,
        0,
        0,
        "",
        systemProfileValues?.profile_defined_value as ""
      );
    },
  });
  const {
    isLoading: istransactionLoading,
    error: transactionError,
    data: transactionHistory,
    isFetching: istransactionFeching,
    refetch: transactionRefech,
  } = useQuery({
    queryKey: [
      "GetTransactionHealthInfoByConsentRequestEP",
      openConsentData?.consentReqId,
      systemProfileValues?.profile_defined_value 
    ],
    enabled: openConsentData?.consentReqId !== "",
    queryFn: async () => {
      return await GetTransactionHealthInfoByConsentRequestEP(
        openConsentData?.consentReqId !== ""
          ? openConsentData?.consentReqId
          : openConsentDetails?.consentReqId ?? "",
          systemProfileValues?.profile_defined_value as ""
      );
    },
  });

  const OnCloseFormPopup = React.useCallback((onClose: boolean) => {
    setOpenConsentForm(onClose);
  }, []);
  const OnCloseDetailsPopup = React.useCallback((onClose: boolean) => {
    setOpenConsentDetails({
      showPopup: onClose,
      consentId: 0,
      consentReqId: "",
      hasData: 0,
    });
  }, []);
  const OnCloseDataPopup = React.useCallback((onClose: boolean) => {
    setOpenConsentData({
      showPopup: onClose,
      consentId: 0,
      consentReqId: "",
    });
  }, []);
  //   const popup = <Sym_abdm_user_consent_popup_seg />;
  const gridStyle = React.useMemo(
    () => ({
      height: "calc(100vh - var(--Header-height) - 125px)",
      width: "100%",
    }),
    [],
  );
  React.useEffect(() => {
    if (props?.consentData && props?.consentData.length > 0) {
      setRowData(props?.consentData);
    } else {
      setRowData([]);
    }
  }, [props?.consentData]);
  const handleOnrefresh = () => {
    setIsRefreshLoading(true);
    props?.consentRefech();
    if (!props?.isConsentDataLoading || !props?.isConsentDataFeching) {
      setIsRefreshLoading(false);
    }
  };

  const handleOnClose = () => {
    setOpenConsentData({
      showPopup: false,
      consentId: 0,
      consentReqId: "",
    });
  };

  return (
    <LayoutSet1
      title={"User Consent"}
      toolbar={
        <Stack display={"flex"} gap={1} direction={"row"}>
          <Button
            loading={props?.isConsentDataLoading || props?.isConsentDataFeching}
            onClick={() => {
              props?.reset();
              // consentStatusRetch();
            }}
          >
            Refresh
          </Button>
          <Button onClick={() => setOpenConsentForm(true)}>Consent Form</Button>
        </Stack>
      }
    >
      <Grid sm={12}>
        <Box sx={gridStyle}>
          <AgGridReact
            // ref={gridRef}
            rowData={rowData}
            columnDefs={columnDefs}
            rowSelection={"multiple"}
            loading={props?.isConsentDataLoading || props?.isConsentDataFeching}
            gridOptions={{
              theme: agGridThemeAT,
            }}
            singleClickEdit
          />
        </Box>
      </Grid>
      {openConsentForm && (
        <ErrorBoundary fallback={<div>Something went wrong...!</div>}>
          <Sym_abdm_user_consent_popup_seg
            openConsentForm={openConsentForm}
            OnCloseFormPopup={OnCloseFormPopup}
            consentRefech={props?.consentRefech}
          />
        </ErrorBoundary>
      )}
      {openConsentDetails?.showPopup && (
        <ErrorBoundary fallback={<div>Something went wrong...!</div>}>
          <Sym_abdm_user_consent_details_seg
            openConsentDetails={openConsentDetails?.showPopup}
            consentId={openConsentDetails?.consentId}
            OnCloseDetailsPopup={OnCloseDetailsPopup}
            ConsentStatusHistory={ConsentStatusHistory?.data}
            consentReqId={openConsentDetails?.consentReqId}
            expiredData={expiredData}
            transactionRefech={HealthInfoRefech}
            hasData={openConsentDetails?.hasData}
            patientData={patientData}
          />
        </ErrorBoundary>
      )}
      {openConsentData?.showPopup && (
        <ErrorBoundary fallback={<div>Something went wrong...!</div>}>
          <Sym_abdm_consent_data_seg
            openConsentData={openConsentData?.showPopup}
            lastRefetch={HealthInfoRefech}
            consentId={openConsentData?.consentId}
            OnCloseDetailsPopup={OnCloseDataPopup}
            transactionHistory={transactionHistory?.data}
            istransactionLoading={istransactionLoading}
            isHealthInfoLoading={isHealthInfoLoading}
            isHealthInfoFeching={isHealthInfoFeching}
            istransactionFeching={istransactionFeching}
            lastDate={ExpiredData?.data}
            handleOnClose={handleOnClose}
            patientData={patientData}
          />
        </ErrorBoundary>
      )}
    </LayoutSet1>
  );
};
export default React.memo(Sym_abdm_user_consent_seg);
Sym_abdm_user_consent_seg.displayName = "Sym_abdm_user_consent_seg";
