import * as React from "react";
import {
  Box,
  List,
  ListItem,
  ListItemButton,
  ListItemDecorator,
  ListItemContent,
  Typography,
  Chip,
  Sheet,
  ListDivider,
  Tooltip,
  Stack,
  CircularProgress,
  Skeleton,
} from "@mui/joy";
import {
  IBillType,
  IIPDNavSelectedDetails,
  IOnHandleClickTempBill,
} from "../Ibms_billing";
import SearchIcon from "@mui/icons-material/Search";
import { tealColorCode } from "@acutech_appearance/customStyle";
import { IRegistrationSearchReasult } from "@acutech_lib/PatientSearchRF";
import { useQuery } from "@tanstack/react-query";
import { GetIPDBillDateListEP, GetIPDTempBillListEP } from "@acutech_WEP_GLOBAL/BMS/bms_billingWEB/bms_billingWEB";
import { format } from "date-fns";
import { IGetIPDBillDateListEP, IGetIPDTempBillListEP } from "@acutech_WEP_GLOBAL/BMS/bms_billingWEB/Ibms_billingWEB";
import RefreshIcon from "@mui/icons-material/Refresh";
import IconButton from "@mui/joy/IconButton";
import { GlobalDateTimeFormat } from "@acutech_utils/appConstants";
import en from "javascript-time-ago/locale/en.json";
import TimeAgo from "javascript-time-ago";
import ReactTimeAgo from "react-time-ago";
import { useSearchParams } from "next/navigation";
import { Components, Virtuoso } from "react-virtuoso";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import InputRF from "@acutech_lib/InputRF";
import CloseIcon from "@mui/icons-material/Close";
import { debounce } from "lodash";
TimeAgo.addLocale(en);

const scrollbarStyle = {
  "&::-webkit-scrollbar": { width: "4px" },
  "&::-webkit-scrollbar-thumb": {
    backgroundColor: tealColorCode,
    borderRadius: "8px",
  },
  "&::-webkit-scrollbar-thumb:hover": {
    backgroundColor: tealColorCode,
  },
  "&::-webkit-scrollbar-track": { backgroundColor: "transparent" },
};

const tempBillScrollbarStyle = {
  scrollbarWidth: "thin",
  scrollbarColor: `${tealColorCode} transparent`,

  "&::-webkit-scrollbar": {
    width: "2px",
  },
  "&::-webkit-scrollbar-track": {
    background: "transparent",
  },
  "&::-webkit-scrollbar-thumb": {
    backgroundColor: tealColorCode,
    borderRadius: "8px",
  },
  "&::-webkit-scrollbar-thumb:hover": {
    backgroundColor: tealColorCode,
  },
};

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
      sx={{
        flex: 1,
        overflowY: "auto",
        py: 0,
        "--ListItem-minHeight": "15px",
        overflowX: "hidden",
        px: 0.3,
        mt: "3px",
        ...scrollbarStyle
      }}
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

interface IDefaultValue {
  txt_bill_search: string
}

const defaultValue: IDefaultValue = {
  txt_bill_search: ""
}

interface IProps {
  onHandleClickTempBill: (data: IOnHandleClickTempBill) => void;
  ipdNavSelectedDetails: IIPDNavSelectedDetails;
  billing_header_id: number;
  billType: IBillType;
  onHandleRefetchBillingSummary: () => void
}

const Bms_billing_date_temp_list = ({
  onHandleClickTempBill,
  ipdNavSelectedDetails,
  ref,
  billing_header_id,
  billType,
  onHandleRefetchBillingSummary
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {

  const searchParams = useSearchParams();

  const queryTempBill = searchParams.get("temp_bill_number");

  const [selectedDate, setSelectedDate] = React.useState<string | null>(null);
  const [selectedBill, setSelectedBill] = React.useState<string | null>(null);
  const [lastRefreshAt, setLastRefreshAt] = React.useState<Date>(new Date());

  const admissionNumber = ipdNavSelectedDetails?.admissionNumber;

  const [isBillCountHover, setIsBillCountHover] = React.useState(false);
  const [showBillSearch, setShowBillSearch] = React.useState(false);

  const formMethods = useForm<IDefaultValue>({
    mode: "onBlur",

  });

  const {
    reset,
    watch,
    setFocus,
    control: billSearchControl
  } = formMethods;

  const billSearchValue = useWatch({ control: billSearchControl, name: "txt_bill_search" });

  const [debouncedBillSearchValue, setDebouncedBillSearchValue] =
    React.useState("");

  const debouncedSetBillSearch = React.useMemo(
    () =>
      debounce((value: string) => {
        setDebouncedBillSearchValue(value);
      }, 150),
    []
  );

  React.useEffect(() => {
    debouncedSetBillSearch(billSearchValue ?? "");

    return () => {
      debouncedSetBillSearch.cancel();
    };
  }, [billSearchValue, debouncedSetBillSearch]);


  const { data: dateList, refetch: refetchDateList, isFetching: isDateListFetching } = useQuery<IGetIPDBillDateListEP[]>({
    queryKey: ["GetIPDBillDateListEP", admissionNumber],
    refetchOnWindowFocus: false,
    enabled: Boolean(admissionNumber && admissionNumber !== ""),
    queryFn: async () => {
      const res = await GetIPDBillDateListEP(
        0,
        admissionNumber,
        true,
        5,
        1
      );
      return res?.data;
    },
  });

  const { data: tempBillList, refetch: refetchTempNumber, isLoading: isTempBillLoading, isFetching: isTempBillFetching } = useQuery<IGetIPDTempBillListEP[]>({
    queryKey: ["GetIPDTempBillListEP", admissionNumber, selectedDate],
    refetchOnWindowFocus: false,
    gcTime: 1000,
    enabled: Boolean(admissionNumber && admissionNumber !== "" && selectedDate && selectedDate !== ""),
    queryFn: async () => {
      const res = await GetIPDTempBillListEP(0, admissionNumber, selectedDate ?? "All", true, 5, 1);
      return res?.data;
    },
  });
  const refreshInProgressRef = React.useRef(false);
  const pendingRef = React.useRef<{
    billingDate?: Date;
    tempBill?: string;
  } | null>(null);

  React.useEffect(() => {

    if (
      !queryTempBill ||
      selectedDate ||
      !dateList?.length
    ) {
      return;
    }

    const today = format(
      new Date(),
      "yyyy-MM-dd"
    );

    const todayDate = dateList.find(
      x => x.actual_billing_date === today
    );

    setSelectedDate(
      todayDate?.actual_billing_date ??
      dateList[0].actual_billing_date
    );

  }, [dateList, queryTempBill]);


  React.useEffect(() => {

    if (
      !queryTempBill ||
      !tempBillList?.length ||
      !selectedDate
    ) {
      return;
    }

    const matchedBill = tempBillList.find(
      x => x.temp_bill_no === queryTempBill
    );

    if (!matchedBill) {
      return;
    }

    setSelectedBill(queryTempBill);

    onHandleClickTempBill({
      bill_date: selectedDate,
      temp_bill_number: queryTempBill,
      is_temp_bill_exists: true,
      bill_date_time: matchedBill.bill_date_time,
      bill_count: matchedBill.bill_count,
    });

    const params = new URLSearchParams(searchParams.toString());

    params.delete("temp_bill_number");

    window.history.replaceState(
      {},
      "",
      `${window.location.pathname}${params.toString() ? `?${params.toString()}` : ""
      }`
    );

  }, [
    tempBillList,
    selectedDate,
    queryTempBill,
  ]);

  React.useImperativeHandle(ref, () => ({

    refresh: async (billingDate?: Date, temp_bill_number?: string) => {
      pendingRef.current = {
        billingDate,
        tempBill: temp_bill_number,
      };

      refreshInProgressRef.current = true;
      await refetchDateList();
      setLastRefreshAt(new Date());
    },
    fullRefresh: () => {
      setLastRefreshAt(new Date());
      setSelectedDate("");
      setSelectedBill("");
    },
    refetchTempNumber: () => {
      refetchTempNumber();
    }
  }), []);


  React.useEffect(() => {

    const setTempBill = async () => {
      if (isDateListFetching) return;
      if (!refreshInProgressRef.current) return;
      if (!dateList || dateList.length === 0) return;

      let newSelectedDate = dateList[0].actual_billing_date;
      const pending = pendingRef.current;

      if (pending?.billingDate && new Date(pending.billingDate) instanceof Date) {
        const formatted = format(new Date(pending.billingDate), "yyyy-MM-dd");
        const found = dateList.find(
          d => d.actual_billing_date === formatted
        );
        if (found) {
          newSelectedDate = found.actual_billing_date;
        }
      }

      setSelectedDate(newSelectedDate);

    }

    setTempBill();
  }, [isDateListFetching]);

  React.useEffect(() => {

    const pendingTempBill = pendingRef.current?.tempBill;

    if (
      !selectedDate ||
      !pendingTempBill ||
      !refreshInProgressRef.current
    ) return;

    const fetchAndSelect = async () => {

      const res = await refetchTempNumber();

      const tempBills = res?.data ?? [];

      const matchedBill = tempBills.find(
        (b) => b.temp_bill_no === pendingTempBill
      );

      if (matchedBill) {

        setSelectedBill(pendingTempBill);
        onHandleClickTempBill({
          bill_date: selectedDate,
          temp_bill_number: pendingTempBill,
          is_temp_bill_exists: true,
          bill_date_time: matchedBill.bill_date_time,
          bill_count: matchedBill.bill_count,
        });

      }

      pendingRef.current = null;
      refreshInProgressRef.current = false;
    };

    fetchAndSelect();

  }, [selectedDate]);


  React.useEffect(() => {
    if (selectedBill && tempBillList && tempBillList.length > 0) {
      const exists = tempBillList.some((b) => b.temp_bill_no === selectedBill);
      if (!exists) {
        setSelectedBill(null);
      }
    }
  }, [tempBillList]);


  const filteredTempBillList = React.useMemo(() => {
    if (!tempBillList?.length) return [];

    const search = debouncedBillSearchValue.trim().toLowerCase();

    if (!search) {
      return tempBillList;
    }

    return tempBillList.filter((bill) =>
      (bill.label ?? "").toLowerCase().includes(search)
    );
  }, [tempBillList, debouncedBillSearchValue]);

  return (
    <Box
      sx={{
        minWidth: "110px",
        height: "100%",
        borderRadius: "md",
        display: "flex",
        flexDirection: "column",
        gap: 1,
        marginRight: "5px",
        maxHeight: "calc(100vh - 75px)",
        position: "sticky",
        top: "0px",
      }}
    >
      <Sheet
        variant="soft"
        color="neutral"
        sx={{
          borderRadius: "sm",
          flex: 1,
          display: "flex",
          flexDirection: "column",
          minHeight: 0,
          border: "1px solid teal",
        }}
      >

        <Stack direction={'row'} sx={{ borderBottom: "1px solid var(--joy-palette-divider)", }}>
          <Typography
            level="title-sm"
            fontWeight="lg"
            sx={{

              pb: 0.4,
              px: 0.8,
              pt: 0.5,
            }}
          >
            Billing Date

          </Typography>

          {Number(billing_header_id ?? 0) > 0 && (
            <Tooltip
              arrow
              variant="outlined"
              title={
                <Stack spacing={1}>
                  <Typography level="body-sm">
                    Click Here To Refetch Data
                  </Typography>

                  <Typography level="body-xs" sx={{ fontWeight: "bold" }}>
                    Last Refresh On :{" "}
                    <ReactTimeAgo
                      date={lastRefreshAt}
                      locale="en-US"
                    />
                  </Typography>
                </Stack>
              }
            >
              <IconButton
                size="sm"
                color="success"
                variant="plain"
                loading={isDateListFetching}
                loadingIndicator={
                  <CircularProgress
                    size="sm"
                    thickness={1}
                    color="success"
                    sx={{
                      "--CircularProgress-size": "12px",
                    }}
                  />}
                onClick={() => {
                  const fRefreshDate = async () => {
                    await refetchDateList();
                    await refetchTempNumber();
                    setLastRefreshAt(new Date());
                    onHandleRefetchBillingSummary();
                  }
                  fRefreshDate();
                }}
              >
                <RefreshIcon sx={{ fontSize: '16px' }} />
              </IconButton>
            </Tooltip>

          )}


        </Stack>


        <List
          sx={{
            flex: 1,
            overflowY: "auto",
            overflowX: "hidden",
            py: 0,
            "--ListItem-minHeight": "12px",
            "--ListItem-maxWidth": "20px",
            px: 0.3,
            mt: "3px",
            ...scrollbarStyle,
          }}
        >
          {(billing_header_id ?? 0) > 0 && billType === "IPD" && dateList?.map((item: IGetIPDBillDateListEP, index) => (
            <div key={index}>
              <ListItem key={index} sx={{ p: 0 }}>
                <ListItemButton
                  selected={selectedDate === item.actual_billing_date}
                  onClick={() => {
                    setSelectedDate(item.actual_billing_date);
                    setSelectedBill("");
                    onHandleClickTempBill({
                      bill_date: item?.actual_billing_date ?? "All",
                      temp_bill_number: "",
                      is_temp_bill_exists: false,
                      bill_date_time: "",
                      bill_count: item.bill_count,
                    });
                  }}
                  sx={{
                    borderRadius: "sm",
                    paddingBottom: 0,
                    "&.Mui-selected": {
                      backgroundColor: "var(--Highlighter-Hover-Active-Background)",
                    },
                  }}
                >
                  <ListItemContent>
                    <Typography
                      level="body-xs"
                      sx={{ fontSize: "0.75rem", textAlign: "center" }}
                    >
                      {item.billing_date}
                    </Typography>
                  </ListItemContent>
                </ListItemButton>
              </ListItem>
              {<ListDivider />}
            </div>
          ))}
        </List>
      </Sheet>

      <Sheet
        variant="soft"
        color="neutral"
        sx={{
          borderRadius: "sm",
          flex: 1,
          display: "flex",
          flexDirection: "column",
          minHeight: 0,
          border: "1px solid teal",
        }}
      >
        {/* <Typography
          level="title-sm"
          fontWeight="lg"
          sx={{
            borderBottom: "1px solid var(--joy-palette-divider)",
            pb: 0.4,
            px: 0.8,
            pt: 0.5,
          }}
        >
          Bill Count ({tempBillList?.length ?? 0})
        </Typography> */}

        <Box>
          <Stack
            direction="row"
            alignItems="center"
            justifyContent="space-between"
            onMouseEnter={() => setIsBillCountHover(true)}
            onMouseLeave={() => setIsBillCountHover(false)}
            sx={{
              borderBottom: "1px solid var(--joy-palette-divider)",
              pb: 0.2,
              px: 0.8,
              pt: 0.2,
              minHeight: "28px",
              justifyContent: (isBillCountHover && tempBillList && tempBillList.length > 0) ? "center" : "normal"
            }}
          >
            {isBillCountHover && tempBillList && tempBillList.length > 0 ? (
              <IconButton
                size="sm"
                variant="plain"
                color="neutral"
                onClick={() => setShowBillSearch((prev) => !prev)}
                sx={{ padding: 0, minHeight: 0 }}
              >
                <SearchIcon sx={{ fontSize: "15px" }} />
              </IconButton>
            ) : (
              <Typography level="title-sm" fontWeight="lg">
                 Bill Count ({Math.max((tempBillList?.length ?? 0) - 1, 0)})
              </Typography>
            )}
          </Stack>

          {showBillSearch && (

            <Stack sx={{
              '& .MuiInput-input': {
                maxWidth: "78px",
              },
              mt: 0.3,
              mb: 0.3,
            }}>
              <FormProvider {...formMethods}>
                <InputRF
                  name="txt_bill_search"
                  placeholder="Search bill..."
                  size="sm"

                  endDecorator={
                    <IconButton
                      size="sm"
                      variant="plain"
                      color="neutral"
                      onClick={() => {
                        formMethods.reset({ txt_bill_search: "" });
                        setShowBillSearch(false);
                      }}
                      sx={{ padding: 0, minHeight: 0 }}
                    >
                      <CloseIcon sx={{ fontSize: "12px" }} />
                    </IconButton>
                  }
                />
              </FormProvider>
            </Stack>


          )}
        </Box>


        {(billing_header_id ?? 0) > 0 && billType === "IPD" && filteredTempBillList && filteredTempBillList.length > 0 ? (
          <Virtuoso
            className="scrollbox"
            data={filteredTempBillList ?? []}
            components={MUIComponents}
            style={{
              flexGrow: 1,
              ...tempBillScrollbarStyle,
            } as React.CSSProperties}
            itemContent={(index) => {
              const bill = filteredTempBillList && filteredTempBillList[index];
              const isSelected = selectedBill === bill.temp_bill_no;

              return (
                <ListItemButton
                  variant="plain"
                  color="neutral"
                  onClick={() => {
                    setSelectedBill(bill.temp_bill_no);

                    onHandleClickTempBill({
                      bill_date: selectedDate ?? "All",
                      temp_bill_number: bill.temp_bill_no,
                      is_temp_bill_exists: Boolean(bill.temp_bill_no && bill.temp_bill_no.length > 0),
                      bill_date_time: bill.bill_date_time,
                      bill_count: bill.bill_count,
                    });
                  }}
                  sx={{
                    borderRadius: "sm",
                    padding: '1px',
                    backgroundColor: isSelected ? "var(--Highlighter-Hover-Active-Background)" : "transparent",
                    "&.Mui-selected": {
                      backgroundColor: "var(--Highlighter-Hover-Active-Background)",
                    },
                    direction: "rtl",
                  }}
                >
                  <ListItemContent>
                    <Typography
                      level="body-xs"
                      fontWeight="md"
                      sx={{ fontSize: "0.75rem", textAlign: "center" }}
                    >
                      {bill.label}
                    </Typography>
                  </ListItemContent>

                </ListItemButton>
              );
            }}
          />
        ) : isTempBillLoading || isTempBillFetching ? (
          <Virtuoso
            style={{ flexGrow: 1 }}
            data={Array.from({ length: 13 })}
            components={MUIComponents}
            itemContent={(index) => (
              <ListItemButton sx={{ padding: 0, height: "6px", marginTop: index === 0 ? "4px" : undefined }}>
                <ListItemContent>
                  <Skeleton
                    variant="rectangular"
                    width="100%"
                    height="0.8em"
                    sx={{ mb: 1 }}
                  />
                </ListItemContent>
              </ListItemButton>
            )}
          />
        ) : (
          <Stack
            sx={{
              marginTop: 2,
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            {/* <Typography level="body-xs" color="danger">
              Data Not Found
            </Typography> */}
          </Stack>
        )}

      </Sheet>
    </Box>
  );
};

export default React.memo(Bms_billing_date_temp_list);
