import * as React from "react";
import { toast } from "react-toastify";
import { containerSpacing1CSS, containerSpacing2CSS } from "@acutech_appearance/customStyle";
import { GetItemBatchEP, GetItemPriceBasedOnUomEP } from "@acutech_WEP_GLOBAL/IMS/ims_itemsWEB/ims_itemsWEB";
import { IGetItemBatchEP, IGetItemPriceBasedOnUomEP } from "@acutech_WEP_GLOBAL/IMS/ims_itemsWEB/Iims_itemsWEB";
import {
  Box,
  Button,
  Card,
  Checkbox,
  Divider,
  Grid,
  IconButton,
  ModalClose,
  Stack,
  Tooltip,
  Typography,
} from "@mui/joy";
import "@acutech_appearance/responsive_tabel_2.css";
import { IBillingItemWithUom, IBillingPermission, IBillType, IItemResult, IPackageRef, IPatientBillDtDefVal } from "../Ibms_billing";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";
import PrintIcon from "@mui/icons-material/Print";
import { Controller, FormProvider, useForm } from "react-hook-form";
import DateTimePickerRF from "@acutech_lib/DateTimePickerRF";
import InputRF from "@acutech_lib/InputRF";
import { AgGridReact } from "ag-grid-react";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import EditIcon from "@mui/icons-material/Edit";
import CalculateIcon from "@mui/icons-material/Calculate";
import PaymentsIcon from "@mui/icons-material/Payments";
import {
  ColDef,
  EditableCallbackParams,
  ICellEditorParams,
  ICellRendererParams,
  IRowNode,
  NewValueParams,
  ValueGetterParams,
} from "ag-grid-community";
import LayoutSet1 from "../../../../../_Layouts/LayoutSet1";
import { IGetSystemProfileValuesEP } from "@acutech_WEP_GLOBAL/SYM/sym_profilesWEB/Isym_profilesWEB";
import { IGetPriceItemAgainstPriceListEP } from "@acutech_WEP_GLOBAL/BMS/bms_price_listsWEB/Ibms_price_listsWEB";
import { IGetAdmissionDetailsAgainstBillDateEP } from "@acutech_WEP_FORMS/HCS/hcs_patient_bedsWEB/Ihcs_patient_bedsWEB";
import Bms_billing_package_entry_sgm from "./bms_billing_package_entry_sgm";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import { IGetBilledPackageItemsEP, IGetIPDFeeSetupListEP, IGetPackageDetailsByItemIdEP, IGetPackageSubItemsByPackageIdEP, IInsertPackageReserveEP } from "@acutech_WEP_GLOBAL/BMS/bms_billingWEB/Ibms_billingWEB";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import {
  GetBilledPackageItemsEP,
  GetIPDFeeSetupListEP,
  GetPackageDetailsByItemIdEP,
  GetPackageReserveitemsByBillHeadIdEP,
  GetPackageSubItemsByPackageIdEP,
  InsertPackageItemsInBillingEP,
  InsertPackageReserveEP,
} from "@acutech_WEP_GLOBAL/BMS/bms_billingWEB/bms_billingWEB";
import AutoCompleteAG from "@acutech_lib/CustomAgGridElements/AutoCompleteAG";
import AutoCompleteCellRender from "@acutech_lib/CustomAgGridElements/AutoCompleteCellRender";
import { GetEmployeesAgainstEmpTypeEP } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/ems_employees";
import { IEmployees1, IFeeItem } from "@acutech_WEP_GLOBAL/EMS/ems_employeesWEB/Iems_employeesWEB";
import Bms_billing_delete_item_floating from "../bms_billing_common_popup/bms_billing_delete_item_floating";
import { iconSize_15px } from "@acutech_appearance/iconSize";
import { toSqlDateTime } from "@acutech_utils/appConstants";
import InputAG, { enumAGFieldTypes } from "@acutech_lib/CustomAgGridElements/InputAG";
import TextAreaCellRender from "@acutech_lib/CustomAgGridElements/TextAreaCellRender";
import Bms_billing_package_billed_items_sgm, { IBilledPackageItemsRef } from "./bms_billing_package_billed_items_sgm";
import { IPackageEntryRef, IPackageLineJsonItem, IPackageRes } from "./Ibms_billing_package";
import {
  useFloating,
  offset,
  flip,
  shift,
  autoUpdate,
  useClick,
  useDismiss,
  useRole,
  useInteractions,
  arrow,
  FloatingPortal,
  FloatingFocusManager,
  FloatingArrow,
} from "@floating-ui/react";
import { useAgGridAutoHeight } from "@acutech_hooks/useAgGridAutoHeight";
import { BackdropContextType } from "@acutech_LAYOUTS/BackdropProvider";
import { useBillingItems } from "../dexie_hooks/useBillingItems";
import SelectAG from "@acutech_lib/CustomAgGridElements/SelectAG";
import SelectAGCellRender from "@acutech_lib/CustomAgGridElements/SelectAGCellRender";
import { GetBillingPriceListDetailsEP } from "@acutech_WEP_GLOBAL/BMS/bms_item_price_listWEB/bms_item_price_listWEB";
import { IGetBillingPriceListDetailsEP } from "@acutech_WEP_GLOBAL/BMS/bms_item_price_listWEB/Ibms_item_price_listWEB";
import format from "date-fns/format";
import { GetDoctorVisitTimeEP } from "@acutech_WEP_GLOBAL/FDS/fds_doctor_visitWEB/fds_doctor_visitWEB";
import { IGetDoctorVisitTimeEP } from "@acutech_WEP_GLOBAL/FDS/fds_doctor_visitWEB/Ifds_doctor_visitWEB";
import { IPatientAdmissionBillingDetails } from "@acutech_WEP_GLOBAL/FDS/fds_patient_detailsWEB/Ifds_patient_detailsWEB";
import { IPatientRegDetailsTem1 } from "@acutech_modules/FDS/fds_templates/Ifds_patient_registration_details_segment";
import SwitchRF from "@acutech_lib/SwitchRF";
import { GetPackageBillingReportEP } from "@acutech_WEP/Report/BMS/bms_billing_line_reserveWEB/bms_billing_line_reserveWEB";

const PRINT_ARROW_WIDTH = 15;
const PRINT_ARROW_HEIGHT = 10;



interface IBmsBillingPackagePrintFloatingProps {
  children: React.ReactNode;
}

interface IPackagePrintColumnItem {
  column_name: string;
  display_name: string;
}


const PACKAGE_PRINT_COLUMN_LIST: IPackagePrintColumnItem[] = [
  { column_name: "slno", display_name: "Sl No" },
  { column_name: "item_name", display_name: "Item Name" },
  { column_name: "qty_uom", display_name: "Qty/UOM" },
  { column_name: "total", display_name: "Total" },
  { column_name: "billno", display_name: "Bill No" },
  { column_name: "servicedate", display_name: "Service Date" },
  { column_name: "doctor", display_name: "Consultant" },
];

const PACKAGE_PRINT_ONLY_BILLED_DEPENDENT_COLUMNS = ["billno", "servicedate"];

interface IPackagePrintFormValues {
  only_billed: boolean;
  swt_is_amount_visible: boolean;
  columns: Record<string, boolean>;
}

const getDefaultPackagePrintColumns = (onlyBilled: boolean): Record<string, boolean> => {
  const defaults: Record<string, boolean> = {};

  PACKAGE_PRINT_COLUMN_LIST.forEach((col) => {
    defaults[col.column_name] =
      !onlyBilled && PACKAGE_PRINT_ONLY_BILLED_DEPENDENT_COLUMNS.includes(col.column_name)
        ? false
        : true;
  });

  return defaults;
};

const getDefaultPackagePrintFormValues = (): IPackagePrintFormValues => ({
  only_billed: true,
  columns: getDefaultPackagePrintColumns(true),
  swt_is_amount_visible: true
});

interface IBmsBillingPackagePrintFloatingProps {
  children: React.ReactNode;
  billingHeaderId?: number;
  packageLineNumber?: number;
  billType?: IBillType;
  backdrop: BackdropContextType;
  billedItems?: IGetBilledPackageItemsEP[];
  isAmountVisible: boolean;
  package_cost: number;
  package_name: string;
}

const Bms_billing_package_print_floating: React.FC<IBmsBillingPackagePrintFloatingProps> = ({
  children,
  billingHeaderId = 0,
  packageLineNumber = 0,
  billType,
  backdrop,
  billedItems,
  isAmountVisible,
  package_cost,
  package_name,
}) => {
  const [open, setOpen] = React.useState(false);
  const [isPrinting, setIsPrinting] = React.useState(false);
  const arrowRef = React.useRef(null);

  const printFormMethods = useForm<IPackagePrintFormValues>({
    defaultValues: getDefaultPackagePrintFormValues(),
  });

  const { control, setValue, getValues, reset, watch } = printFormMethods;
  const onlyBilledWatch = watch("only_billed");

  React.useEffect(() => {

    setTimeout(() => {
      console.log('onlyBilledWatch-', (billedItems?.length ?? 0));

      if ((billedItems?.length ?? 0) < 1) {

        setValue("only_billed", false);
      }
    }, 150)

  }, [billedItems])


  React.useEffect(() => {
    setValue(
      "columns",
      getDefaultPackagePrintColumns(Boolean(onlyBilledWatch))
    );
  }, [onlyBilledWatch, setValue]);


  React.useEffect(() => {
    setValue(
      "swt_is_amount_visible", isAmountVisible)
  }, [onlyBilledWatch, setValue, isAmountVisible]);

  const { refs, floatingStyles, context } = useFloating({
    open,
    onOpenChange: (nextOpen) => {
      setOpen(nextOpen);
      if (nextOpen) {
        const hasBilledItems = (billedItems?.length ?? 0) > 0;

        reset({
          only_billed: hasBilledItems,
          columns: getDefaultPackagePrintColumns(hasBilledItems),
          swt_is_amount_visible: isAmountVisible,
        });
      }
    },
    middleware: [
      offset(6),
      flip({ fallbackAxisSideDirection: "start", crossAxis: true }),
      shift(),
      arrow({ element: arrowRef }),
    ],
    whileElementsMounted: autoUpdate,
  });

  const click = useClick(context);
  const dismiss = useDismiss(context);
  const role = useRole(context, { role: "dialog" });

  const { getReferenceProps, getFloatingProps } = useInteractions([
    click,
    dismiss,
    role,
  ]);

  const handleOnlyBilledChange = (checked: boolean) => {
    setValue("only_billed", checked);
    setValue("columns", getDefaultPackagePrintColumns(checked));
  };

  const handleColumnToggle = (columnName: string, checked: boolean) => {
    setValue(`columns.${columnName}` as const, checked);
  };

  const handlePrint = async () => {
    try {
      setIsPrinting(true);

      const values = getValues();

      const jsonColumnList = PACKAGE_PRINT_COLUMN_LIST.map((col) => ({
        column_name: col.column_name,
        display_name: col.display_name,
        visible: Boolean(values.columns?.[col.column_name]),
      }));

      console.log('packageLineNumber-',
        {
          flag: billType === "IPD" ? "IPD" : "OPD",
          billing_header_id: billingHeaderId,
          package_line_number: packageLineNumber,
          only_billed: values.only_billed,
          json_column_list: jsonColumnList,
          report_code: "PACKAGE_BILLING_PRINT",
          web_page_url: "BMS/bms_opd_billing",
          status: true,
          org_id: 5,
          installation_id: 1,
        }
      );

      console.log('jsonColumnList-', jsonColumnList);



      const res = await GetPackageBillingReportEP({
        flag: billType?.toString() ?? "",
        bill_type: billType?.toString() ?? "",
        billing_header_id: billingHeaderId,
        package_line_number: packageLineNumber,
        only_billed: values.only_billed,
        json_column_list: JSON.stringify(jsonColumnList),
        report_code: "PACKAGE_BILLING_PRINT",
        web_page_url: "BMS/bms_opd_billing",
        status: true,
        org_id: 5,
        installation_id: 1,
        include_billing_amount: values?.swt_is_amount_visible,
        package_cost: Number(package_cost ?? 0),
        package_name: package_name ?? "",
      });

      let url = URL.createObjectURL(res.body as Blob);
      const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

      if (isMobile) {
        window.open(url, "_blank");
      } else {
        const printJS = await import("print-js").then((mod) => mod.default);
        printJS({
          printable: url,
          type: "pdf",
          onLoadingStart: () => {
            backdrop.show("Printing...");
          },
          onLoadingEnd: () => {
            backdrop.update("Printing dialog opening...");
          },
          onPrintDialogClose: () => {
            backdrop.hide();
          },
        });
      }

      URL.revokeObjectURL(url);
      setOpen(false);
    } catch (error) {
      console.error("Error printing package billing report:", error);
      toast.error("Something went wrong. Please again");
    } finally {
      setIsPrinting(false);
    }
  };

  return (
    <>
      <span ref={refs.setReference} {...getReferenceProps()}>
        {children}
      </span>

      {open && (
        <FloatingPortal>
          <FloatingFocusManager context={context} modal={false}>
            <div
              ref={refs.setFloating}
              {...getFloatingProps()}
              style={{
                zIndex: 2000,
                ...floatingStyles,
              }}
            >
              <FloatingArrow
                ref={arrowRef}
                context={context}
                width={PRINT_ARROW_WIDTH}
                height={PRINT_ARROW_HEIGHT}
                fill="#ffffff"
              />

              <Card
                variant="outlined"
                sx={{
                  p: 1.2,
                  minWidth: 230,
                  boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
                }}
              >
                <FormProvider {...printFormMethods}>
                  <Stack spacing={1}>
                    <Stack direction="row" alignItems="center" spacing={4.8}>
                      <Typography level="body-xs" fontWeight={600} >
                        Only Billed
                      </Typography>

                      <SwitchRF
                        size="sm"
                        name="only_billed"
                        startDecorator={"No"}

                      />
                    </Stack>

                    <Stack direction="row" alignItems="center" spacing={1}>
                      <Typography level="body-xs" fontWeight={600}>
                        Show Amount(s)
                      </Typography>

                      <SwitchRF
                        size="sm"
                        name="swt_is_amount_visible"
                        startDecorator={"No"}
                        endDecorator={"Yes"}

                      />
                    </Stack>

                    <Divider />

                    <Typography level="body-xs" fontWeight={600}>
                      Columns
                    </Typography>

                    <Stack spacing={0.3}>
                      {PACKAGE_PRINT_COLUMN_LIST.map((col) => (
                        <Controller
                          key={col.column_name}
                          name={`columns.${col.column_name}` as const}
                          control={control}
                          render={({ field }) => (
                            <Checkbox
                              size="sm"
                              label={col.display_name}
                              checked={Boolean(field.value)}
                              onChange={(event) => {
                                const checked = event.target.checked;
                                field.onChange(checked);
                                handleColumnToggle(col.column_name, checked);
                              }}
                            />
                          )}
                        />
                      ))}
                    </Stack>

                    <Divider />

                    <Button
                      size="sm"
                      variant="solid"
                      color="primary"
                      loading={isPrinting}
                      startDecorator={<PrintIcon sx={iconSize_15px} />}
                      onClick={handlePrint}
                    >
                      Print
                    </Button>
                  </Stack>
                </FormProvider>
              </Card>
            </div>
          </FloatingFocusManager>
        </FloatingPortal>
      )}
    </>
  );
};

interface IServiceDateValue {
  dt_service_date_time: Date | null;
}

const defaultServiceDateValue: IServiceDateValue = {
  dt_service_date_time: new Date(),
};

interface IProps {
  onClose: () => void;
  row: IItemResult | null;
  onHanldeClickPackageSave?: (data: IPackageRes, row: IItemResult | null) => void;
  billDetails: IPatientBillDtDefVal | undefined;
  billType?: IBillType;
  patientId?: number;
  patientEncounterId?: number;
  billingHeaderId?: number;
  isItemLoading: boolean;
  isBillingItemsLoading: boolean;
  systemProfileValues: IGetSystemProfileValuesEP | undefined;
  priceItemList: IGetPriceItemAgainstPriceListEP[] | undefined;
  admissionDetails: IGetAdmissionDetailsAgainstBillDateEP | undefined;
  profileMap: Record<string, string>;
  ssn: string | undefined;
  ref?: React.RefObject<IPackageRef | null>;
  backdrop: BackdropContextType;
  getPermission: IBillingPermission;
  patientDetail: (IPatientAdmissionBillingDetails & IPatientRegDetailsTem1) | null | undefined
}

const Bms_billing_package_sgm = ({
  onClose,
  row,
  billDetails,
  onHanldeClickPackageSave,
  billType,
  patientId = 0,
  patientEncounterId = 0,
  billingHeaderId = 0,
  isItemLoading = false,
  isBillingItemsLoading = false,
  systemProfileValues,
  priceItemList,
  admissionDetails,
  profileMap,
  ssn,
  ref,
  backdrop,
  getPermission,
  patientDetail

}: IProps) => {
  const useBillingItem = useBillingItems();

  const gridRef = React.useRef<AgGridReact<IGetPackageSubItemsByPackageIdEP>>(null);
  const [rowData, setRowData] = React.useState<IGetPackageSubItemsByPackageIdEP[]>([]);
  const entryRef = React.useRef<IPackageEntryRef>(null);
  const billedItemsRef = React.useRef<IBilledPackageItemsRef>(null);
  const [isUpdateLoading, setIsUpdateLoading] = React.useState(false);
  const [isBillNowLoading, setIsBillNowLoading] = React.useState(false);
  const [isEntryVisible, setIsEntryVisible] = React.useState(false);
  const [isGridModified, setIsGridModified] = React.useState(false);
  const [originalData, setOriginalData] = React.useState<IGetPackageSubItemsByPackageIdEP[]>([]);
  const [isServiceDateModified, setIsServiceDateModified] = React.useState(false);

  const containerRef = React.useRef<HTMLDivElement>(null);

  const { updateAgGridContainerHeight } = useAgGridAutoHeight<IGetPackageSubItemsByPackageIdEP>({
    containerRef,
    gridRef,
    minHeight: 50,
    maxHeight: 300,
  });

  const serviceDateFormMethods = useForm<IServiceDateValue>({
    mode: "onBlur",
    defaultValues: defaultServiceDateValue,
  });

  const { getValues, watch } = serviceDateFormMethods;

  const serviceDateWatch = watch("dt_service_date_time");

  const isExistingBillingLine = React.useMemo(() => Number(row?.billing_line_id ?? 0) > 0, [row?.billing_line_id]);

  const isPackageAfterBill = React.useMemo(() => isExistingBillingLine, [isExistingBillingLine]);

  const itemData = React.useMemo(() => { return useBillingItem?.getBillingItems; }, [useBillingItem?.getBillingItems])

  const facility_id = React.useMemo(() => admissionDetails?.facility_id, [admissionDetails?.facility_id])

  const packageLineNumber = React.useMemo(
    () => (row?.billing_line_id ?? 0),
    [row]
  );

  const { data: packageDetails, isLoading: isPackageDetailsLoading } = useQuery<IGetPackageDetailsByItemIdEP>({
    queryKey: [
      "GetPackageDetailsByItemId",
      row?.items?.item_id,
      billDetails?.ddl_price_list_id,
      row?.ref_id
    ],
    enabled: !!row?.items?.item_id && !!billDetails?.ddl_price_list_id,
    queryFn: async () => {
      const res = await GetPackageDetailsByItemIdEP(
        billDetails!.ddl_price_list_id ?? 0,
        row?.items?.item_id ?? 0,
        0,
        0,
        0,
        true,
        5,
        1
      );

      return res?.data;
    },
  });

  const isAmountVisible = React.useMemo(() => (
    packageDetails?.is_amount_show_in_billing === true
  ), [packageDetails?.is_amount_show_in_billing]);


  const getPackageId = React.useMemo(() => {
    return ((row?.package_id ?? 0) > 0 ? row?.package_id : packageDetails?.package_id)
  }, [row?.package_id, packageDetails?.package_id])


  const {
    data: billedItems,
    isLoading: isLoadingBilledItem,
    isFetching: isFetchingBilledItem,
    refetch: onHandleRefreshBilledItem,
  } = useQuery({
    queryKey: [
      "GetBilledPackageItems",
      billingHeaderId,
      packageLineNumber,
      billType,
    ],
    enabled:
      Number(row?.billing_line_id ?? 0) > 0 && Number(packageLineNumber ?? 0) > 0,
    queryFn: async () => {
      const res = await GetBilledPackageItemsEP(
        billingHeaderId ?? 0,
        packageLineNumber ?? 0,
        String((billType as any)?.bill_type_code ?? billType ?? ""),
        true,
        5,
        1
      );

      return (res?.data ?? []) as IGetBilledPackageItemsEP[];
    },
  });


  const { data: packageSubItems, isLoading: isSubPackageLoading } = useQuery({
    queryKey: [
      "GetPackageSubItemsByPackageId",
      getPackageId,
      billDetails?.ddl_price_list_id,
      row?.ref_id
    ],
    enabled: Boolean(!isExistingBillingLine && Number(getPackageId ?? 0) > 0 && !((row?.package_data?.data?.length ?? 0) > 0)),
    queryFn: async () => {
      const res = await GetPackageSubItemsByPackageIdEP(
        getPackageId ?? 0,
        billDetails!.ddl_price_list_id ?? 0,
        true,
        5,
        1,
        "",
        JSON.stringify({
          patient_encounter_id: patientEncounterId ?? 0,
          billing_header_id: billingHeaderId ?? 0,
          billing_date: toSqlDateTime(billDetails?.dt_billing_date_time ?? new Date())
        })
      );
      return res?.data;
    },
  });

  const { data: packageReserveItems,
    isLoading: isPackageReserveLoading,
    isRefetching: isPackageReserveFetching,
    refetch: refetchGetPackageReserveitemsByBillHeadId } = useQuery({
      queryKey: [
        "GetPackageReserveitemsByBillHeadId",
        billingHeaderId,
        getPackageId,
        row?.ref_id,
        row?.billing_line_id
      ],
      enabled:
        Number(billingHeaderId ?? 0) > 0 &&
        Number(getPackageId ?? 0) > 0,

      queryFn: async () => {
        const res = await GetPackageReserveitemsByBillHeadIdEP(
          getPackageId ?? 0,
          billingHeaderId ?? 0,
          row?.billing_line_id ?? 0,
          billDetails?.ddl_price_list_id ?? 0,
          patientEncounterId ?? 0,
          true,
          5,
          1
        );

        return res?.data;
      },
    });

  React.useEffect(() => {
    const sourceData = Number(row?.billing_line_id ?? 0) > 0 ? packageReserveItems : (row?.package_data?.data?.length ?? 0) > 0 ? row?.package_data?.data : packageSubItems;

    if (!sourceData) return;

    const updatedData = sourceData.map((x: any) => ({
      ...x,
      actual_total: Number(x.qty ?? 0) * Number(x.actual_rate ?? 0),
      apply_total: Number(x.qty ?? 0) * Number(x.apply_rate ?? 0),
    }));

    setRowData(updatedData);
    setOriginalData(structuredClone(updatedData));
    setIsGridModified(false);

    if (row?.package_data?.dt_service_date_time) {

      const serviceDate = new Date(
        row.package_data.dt_service_date_time
      );

      serviceDateFormMethods.setValue(
        "dt_service_date_time",
        serviceDate
      );


      setIsServiceDateModified(false);
    }
  }, [packageSubItems, row, packageReserveItems]);

  React.useEffect(() => {
    setIsGridModified(false);
  }, [packageReserveItems, packageSubItems, row]);

  const checkGridModified = React.useCallback(
    (data: IGetPackageSubItemsByPackageIdEP[]) => {
      setIsGridModified(
        JSON.stringify(originalData) !== JSON.stringify(data)
      );
    },
    [originalData]
  );

  const isConsultAllowWithoutSetup = profileMap?.["BMS_ALLOW_OPD_CONSULTATION_BOOKING_WITHOUT_SETUP"]?.toLowerCase() === "yes";


  const handleAddUpdateItem = React.useCallback(
    (pdata: IGetPackageSubItemsByPackageIdEP, isEditMode: boolean) => {


      const hasVisit =
        Number(pdata?.doctor_visit_id) > 0 ||
        Number(pdata?.appointment_visit_type_id) > 0;

      if (
        isConsultAllowWithoutSetup === false &&
        !hasVisit && pdata?.department_group_code === "Consultation"
      ) {
        toast.error("Slot not found."
        );

        return false;
      }

      let data = (pdata?.package_id ?? 0) > 0
        ? { ...pdata }
        : {
          ...pdata,
          package_id: packageDetails?.package_id,
        };


      (data as any).is_newly_added = !isEditMode;

      setRowData((prev) => {
        const existingIndex = prev.findIndex(
          (x) => x.line_ref_id === data.line_ref_id
        );

        let updated: IGetPackageSubItemsByPackageIdEP[];

        if (existingIndex > -1) {
          updated = [...prev];
          updated[existingIndex ?? 0] = data as IGetPackageSubItemsByPackageIdEP;
        } else {
          updated = [data as IGetPackageSubItemsByPackageIdEP, ...prev];
        }
        checkGridModified(updated);
        return updated;
      });



      requestAnimationFrame(() => {
        gridRef.current?.api.ensureIndexVisible(0, "top");
      });
    },
    [packageDetails, checkGridModified, isConsultAllowWithoutSetup]
  );

  const onEdit = React.useCallback(
    (row: IGetPackageSubItemsByPackageIdEP | null | undefined) => {
      if (!row) return;
      entryRef.current?.loadEditData(row);
      setTimeout(() => entryRef.current?.setFocus(), 200);
    },
    []
  );

  const handleDeleteRow = React.useCallback(
    (refId: string) => {
      setRowData((prev) => {
        const updated = prev.filter(
          (x) => x.line_ref_id !== refId
        );

        checkGridModified(updated);

        return updated;
      });
    },
    [checkGridModified]
  );

  const hasAnyReserveLineIdBelowOne = React.useMemo(
    () => rowData.some((x) => Number((x as any)?.reserve_billing_line_id ?? 0) < 1),
    [rowData]
  );

  const hasBillNowItems = React.useMemo(
    () =>
      rowData.some(
        (x) =>
          Number(x.reserve_billing_line_id ?? 0) >= 1 &&
          !x.is_bill_created
      ),
    [rowData]
  );

  const showBillNowButton = React.useMemo(() => {
    return (
      isPackageAfterBill &&
      rowData.length > 0 &&
      !hasAnyReserveLineIdBelowOne &&
      !isGridModified &&
      hasBillNowItems
    );
  }, [
    isPackageAfterBill,
    rowData.length,
    hasAnyReserveLineIdBelowOne,
    isGridModified,
    hasBillNowItems
  ]);

  const showUpdateCloseButton = React.useMemo(() => {
    return (
      !isPackageAfterBill ||
      hasAnyReserveLineIdBelowOne ||
      isGridModified ||
      isServiceDateModified
    );
  }, [
    isPackageAfterBill,
    hasAnyReserveLineIdBelowOne,
    isGridModified,
    isServiceDateModified
  ]);

  const isRowConsultation = (row?: IGetPackageSubItemsByPackageIdEP) => {

    return row?.department_group_code === "Consultation";
  };

  const getEmployeeId = (row?: IGetPackageSubItemsByPackageIdEP) => row?.employee_id ?? 0;

  const fetchIPDFeeSetupItemOptions = React.useCallback(
    async (
      rowNode: IRowNode<IGetPackageSubItemsByPackageIdEP>,
      row: IGetPackageSubItemsByPackageIdEP
    ) => {
      const doctorId = getEmployeeId(row);

      if (!doctorId || (patientEncounterId ?? 0) < 1) {
        return;
      }

      (row as any).is_item_option_loading = true;
      (row as any).is_item_fetched = true;

      try {
        const res = await GetIPDFeeSetupListEP(
          patientEncounterId,
          doctorId,
          0,
          0,
          0,
          true,
          5,
          1
        );

        const ipdOptions = (res?.data ?? []) as IGetIPDFeeSetupListEP[];

        (row as any).item_option = ipdOptions;
      } catch (err) {
        console.error("Error fetching IPD fee setup items:", err);
      } finally {
        (row as any).is_item_option_loading = false;

        gridRef.current?.api?.refreshCells({
          rowNodes: [rowNode],
          columns: ["item_id"],
          force: true,
        });
      }
    },
    [patientEncounterId]
  );

  const buildOpdItemOptions = (doctor?: IEmployees1 | null) => {
    if (!doctor) return [];

    const feeList = doctor?.fee_item_list;

    let filtedItem: IBillingItemWithUom[] = [];

    if ((feeList?.length ?? 0) > 0) {
      filtedItem = itemData?.filter((item: IBillingItemWithUom) => feeList?.some((fee) => fee.item_id === item.item_id)) ?? [];
    } else {

      const opdFirstFeeItemId = Number(doctor?.opd_first_fee ?? 0);
      const emerFirstFeeItemId = Number(doctor?.opd_emergency_fee ?? 0);

      filtedItem = itemData?.filter((item: IBillingItemWithUom) =>
        item.item_id === opdFirstFeeItemId ||
        item.item_id === emerFirstFeeItemId);
    }

    const res = filtedItem?.map((x) => ({
      item_id: x?.item_id,
      item_name: x?.item_name,
    }))

    return res;
  };

  const handleDoctorValueChanged = React.useCallback(
    (
      params: NewValueParams<IGetPackageSubItemsByPackageIdEP>
    ) => {

      const selectedDoctor = params?.data?.employee_option?.find((x) => x?.employee_id === params.data?.employee_id);

      if (!selectedDoctor || !isRowConsultation(params.data)) {
        return;
      }

      params.data.item_option = [];
      params.data.is_item_fetched = false;

      if (billType === "IPD") {
        fetchIPDFeeSetupItemOptions(
          params.node as IRowNode<IGetPackageSubItemsByPackageIdEP>,
          params.data
        );
      } else {
        const opdOptions = buildOpdItemOptions(selectedDoctor);


        params.data.item_option = opdOptions;
        params.data.is_item_fetched = true;

        if (opdOptions.length === 1) {
          params.data.item_id = opdOptions[0].item_id ?? 0;
          params.data.item_name = opdOptions[0].item_name;
        }

        params.data.doctor_id = selectedDoctor?.doctor_id ?? 0;
      }

      if (params.node) {
        params.api.refreshCells({
          rowNodes: [params.node],
          columns: ["item_id", "doctor_id"],
          force: true,
        });
      }

    },
    [billType, fetchIPDFeeSetupItemOptions, buildOpdItemOptions, itemData]
  );

  const fetchDoctorVisitDetails = React.useCallback(
    async (
      rowNode: IRowNode<IGetPackageSubItemsByPackageIdEP>,
      row: IGetPackageSubItemsByPackageIdEP
    ) => {
      if (!isRowConsultation(row)) return;

      if (
        !row.employee_id ||
        !row.item_id ||
        (patientId ?? 0) < 1
      ) {
        return;
      }

      const selectedDoctor = row?.employee_option?.find((x) => x?.employee_id === row?.employee_id);

      try {


        const res = await GetDoctorVisitTimeEP(
          Number(selectedDoctor?.doctor_id ?? 0),
          1,
          "Patient",
          true,
          5,
          1,
          JSON.stringify({
            appointment_date: toSqlDateTime(serviceDateWatch),
            invoice_date_time: toSqlDateTime(billDetails?.dt_billing_date_time),
            patient_id: patientId,
            billing_header_id: billingHeaderId,
            department_id: row.department_id,
            employee_id: row?.employee_id
          })
        );

        const visitData = (res?.data ?? []) as IGetDoctorVisitTimeEP[];

        if (visitData.length < 1) return;

        const matchedFeeList = selectedDoctor?.fee_item_list?.find((x: IFeeItem) => x?.item_id === row?.item_id);

        const matchedSlot = visitData?.find((x) => x?.visit_type_id === matchedFeeList?.visit_type_id)

        const visit = matchedSlot ? matchedSlot : visitData[0];

        row.doctor_visit_id = visit.doctor_visit_id ?? 0;
        row.appointment_visit_type_id =
          visit.appointment_visit_type_id ?? 0;
        row.appointment_id =
          visit.appointment_id ?? 0;

        gridRef.current?.api.refreshCells({
          rowNodes: [rowNode],
          columns: [
            "doctor_visit_id",
            "appointment_visit_type_id",
            "appointment_id",
          ],
          force: true,
        });
      } catch (err) {
        console.error("Error fetching doctor visit details:", err);
      }
    },
    [billType, patientId, serviceDateWatch]
  );

  const fetchPackagePriceDetails = React.useCallback(
    async (
      rowNode: IRowNode<IGetPackageSubItemsByPackageIdEP>,
      row: IGetPackageSubItemsByPackageIdEP,
      matchedItem?: { item_id: number; item_name: string }
    ) => {
      if (!isRowConsultation(row)) return;

      const itemId = matchedItem?.item_id ?? row?.item_id ?? 0;
      const priceListId = billDetails?.ddl_price_list_id ?? 0;

      if (itemId < 1 || priceListId < 1) {
        return;
      }

      (row as any).is_price_loading = true;

      try {
        const billDate = format(
          (billDetails?.dt_billing_date_time as Date) ?? new Date(),
          "yyyy-MM-dd"
        );

        const jsonFilter = {
          facility_id: facility_id ?? 0,
          apoitnment_date: null,
          employee_id: row?.employee_id ?? 0,
          bill_type: billType,
        };

        const res = await GetBillingPriceListDetailsEP(
          itemId,
          priceListId,
          billDetails?.atc_customer?.customer_location_id ?? 0,
          billDate,
          true,
          5,
          1,
          JSON.stringify(jsonFilter),
          row?.department_id ?? 0,
          patientId ?? 0
        );

        const priceData: IGetBillingPriceListDetailsEP | undefined = res?.data;

        if (!priceData) return;

        await fetchDoctorVisitDetails(rowNode, row);

        const rate = Number(priceData.price_amount ?? 0);
        const qty = Number(row.qty ?? 0);

        row.actual_rate = rate;
        row.actual_total = Number((qty * rate).toFixed(2));

        row.doctor_full_fee_flag = priceData?.doctor_full_fee_flag as string;

        gridRef.current?.api.refreshCells({
          rowNodes: [rowNode],
          columns: [
            "actual_rate",
            "actual_total",
          ],
          force: true,
        });
      } catch (err) {
        console.error("Error fetching package price details:", err);
      } finally {
        (row as any).is_price_loading = false;
      }
    },
    [billDetails, billType, patientId, facility_id, fetchDoctorVisitDetails]
  );

  const isRowStockable = (row?: IGetPackageSubItemsByPackageIdEP) => row?.is_stockable === true;

  const hasStockableItem = React.useMemo(() => {
    return rowData.some((x) => isRowStockable(x));
  }, [rowData]);




  const fetchBatchPriceDetails = React.useCallback(
    async (
      rowNode: IRowNode<IGetPackageSubItemsByPackageIdEP>,
      row: IGetPackageSubItemsByPackageIdEP,
      isChange: boolean = true
    ) => {
      const itemId = row?.item_id ?? 0;
      const batchNo = (row as any)?.system_batch_no || row?.batch_number;
      const uomId = row?.uom_id ?? 0;

      if (!isRowStockable(row) || itemId < 1 || !batchNo) return;

      try {
        const res = await GetItemPriceBasedOnUomEP(
          itemId,
          batchNo,
          uomId,
          row?.department_id ?? 0,
          true,
          5,
          1
        );

        const priceData: IGetItemPriceBasedOnUomEP | undefined = res?.data;

        if (!priceData || Number(priceData.uom_avail_qty ?? 0) <= 0) {
          toast.error(`${row?.item_name ?? ""} : Available Quantity is 0.`);
          return;
        }

        row.actual_rate = priceData?.mrp_price ?? row.actual_rate;
        row.apply_rate = priceData?.mrp_price ?? row.apply_rate;
        (row as any).expiry_date = priceData?.exp_date ?? (row as any).expiry_date;
        (row as any).exp_date1 = priceData?.exp_date1 ?? (row as any).exp_date1;

        const qty = Number(row?.qty ?? 0);
        row.actual_total = Number((qty * Number(row.actual_rate ?? 0)).toFixed(2));
        row.apply_total = Number((qty * Number(row.apply_rate ?? 0)).toFixed(2));

        gridRef.current?.api?.refreshCells({
          rowNodes: [rowNode],
          columns: ["actual_rate", "apply_rate", "actual_total", "apply_total", "exp_date1"],
          force: true,
        });
        if (isChange) {
          checkGridModified(getGridRows());
        }

      } catch (err) {
        console.error("Error fetching batch price:", err);
      }
    },
    [checkGridModified, hasStockableItem]
  );

  const columnDefs: ColDef<IGetPackageSubItemsByPackageIdEP>[] = React.useMemo(
    () => {
      const cols: ColDef<IGetPackageSubItemsByPackageIdEP>[] = [
        {
          headerName: "SL#",
          valueGetter: (params: ValueGetterParams<IGetPackageSubItemsByPackageIdEP>) =>
            params.node ? Number(params.node.rowIndex ?? 0) + 1 : "",
          width: 40,
        },
      ];

      if (isPackageAfterBill && !showUpdateCloseButton) {
        cols.push({
          headerName: "",
          width: 40,
          sortable: false,
          filter: false,
          resizable: false,
          checkboxSelection: (params) => Number(params.data?.reserve_billing_line_id ?? 0) >= 1 && !params.data?.is_bill_created,
          headerCheckboxSelection: true,
          headerCheckboxSelectionFilteredOnly: true,
        });
      }

      cols.push(
        {
          field: "department_name",
          headerName: "Department",
          width: 115,
        },
        {
          field: "item_id",
          headerName: "Item",
          tooltipField: 'item_name',
          width: 220,
          editable: (params: EditableCallbackParams<IGetPackageSubItemsByPackageIdEP>) =>
            isRowConsultation(params.data) &&
            !params.data?.is_bill_created &&
            getEmployeeId(params.data) > 0,
          cellEditor: SelectAG,
          cellEditorParams: (params: ICellEditorParams) => {
            const options = (params.data as any)?.item_option ?? [];
            return { children: options };
          },
          cellRendererParams: {
            labelSelector: "item_name",
            valueSelector: "item_id",
            default_value: "item_id",
            autoSelectSingleOption: true,
          },
          cellRenderer: (params: ICellRendererParams<IGetPackageSubItemsByPackageIdEP>) => {
            const isConsultation = isRowConsultation(params.data);
            const doctorId = getEmployeeId(params.data);

            if (
              isConsultation &&
              !params.data?.is_bill_created &&
              doctorId <= 0
            ) {
              return params.data?.item_name ?? "";
            }

            if (isConsultation && !params.data?.is_bill_created) {
              return SelectAGCellRender(params as any);
            }

            return params.data?.item_name ?? "";
          },
          onCellValueChanged: (params: any) => {
            const options: { item_id: number; item_name: string }[] = params.data?.item_option ?? [];
            const matched = options.find((x) => x.item_id === params.newValue);

            if (matched) {
              params.data.item_id = matched.item_id;
              params.data.item_name = matched.item_name;
            }

            if (params.node) {

              fetchPackagePriceDetails(
                params.node as IRowNode<IGetPackageSubItemsByPackageIdEP>,
                params.data as IGetPackageSubItemsByPackageIdEP,
                matched
              );
              params.api.refreshCells({
                rowNodes: [params.node],
                columns: [
                  "item_id",
                  "actual_rate",
                  "apply_rate",
                  "actual_total",
                  "apply_total",
                ],
                force: true,
              });

            }
          },
          valueGetter: (params: ValueGetterParams<IGetPackageSubItemsByPackageIdEP>) => {
            const isConsultation = isRowConsultation(params.data);
            const doctorId = getEmployeeId(params.data);

            if (
              isConsultation && billType === "IPD" &&
              doctorId > 0 &&
              !(params.data as any)?.is_item_fetched &&
              !(params.data as any)?.is_item_option_loading &&
              params.node
            ) {
              fetchIPDFeeSetupItemOptions(
                params.node as IRowNode<IGetPackageSubItemsByPackageIdEP>,
                params.data as IGetPackageSubItemsByPackageIdEP
              );
            }

            return params.data?.item_id || "";
          },
        },
        {
          headerName: "Doctor",
          field: "employee_id",
          tooltipField: 'employee_name',
          width: 160,
          editable: (params) => !params.data?.is_bill_created && !params.data?.has_employee_id,
          cellStyle: (params) => ({
            paddingLeft: 3,
            paddingRight: 0,
            ...(params.node.isSelected() &&
              params.data?.doctor_required === "Y" &&
              !params.data?.is_bill_created
              ? { backgroundColor: "#f0d1bc" }
              : {}),
          }),
          cellRenderer: (params: ICellRendererParams<IGetPackageSubItemsByPackageIdEP>) => {

            if (params.data?.is_bill_created) {
              return params.data?.employee_name ?? "";
            }
            return SelectAGCellRender(params);
          },
          cellEditor: SelectAG,
          cellRendererParams: {
            labelSelector: "employee_name",
            valueSelector: "employee_id",
            default_value: "employee_id",
            autoSelectSingleOption: true,
          },

          cellEditorParams: (params: ICellEditorParams) => ({
            children: params.data?.employee_option ?? [],
          }),

          valueGetter: (params) => {
            if (
              !params.data?.is_employee_fetched &&
              !params.data?.is_employee_option_loading
            ) {

              if (params.data) {
                params.data.is_employee_fetched = true;
                params.data.is_employee_option_loading = true;
              }
              const jsonFilter = {
                patient_id: 0,
                bill_type: billType
              };

              GetEmployeesAgainstEmpTypeEP(
                0,
                "",
                0,
                "DOC",
                params.data?.department_id,
                "",
                "BILLING",
                true,
                5,
                1,
                JSON.stringify(jsonFilter),
                billType as string
              )
                .then((res) => {
                  if (params.data) {
                    params.data.employee_option = res?.data ?? [];
                  }
                  if (params.node) {

                    gridRef.current?.api.refreshCells({
                      rowNodes: [params.node],
                      columns: ["employee_id"],
                      force: true,
                    });

                    handleDoctorValueChanged(params as unknown as NewValueParams<IGetPackageSubItemsByPackageIdEP>);

                  }

                })
                .finally(() => {
                  if (params.data) {
                    params.data.is_employee_option_loading = false;
                  }
                });
            }

            return params.data?.employee_id ?? 0;
          },

          onCellValueChanged: handleDoctorValueChanged,
        },
        {
          field: "qty",
          headerName: "Qty",
          width: 40,
          cellStyle: { textAlign: "right" },
        },
        {
          field: "uom_name",
          headerName: "UOM",
          width: 60,
        },

        {
          field: "batch_number",
          headerName: "Batch",
          width: 95,
          hide: !hasStockableItem,
          editable: (params) => isRowStockable(params.data) && !params.data?.is_bill_created,
          cellEditor: SelectAG,
          cellEditorParams: (params: ICellEditorParams) => {
            const options = (params.data as any)?.batch_option ?? [];
            return { children: options };
          },
          cellRendererParams: {
            labelSelector: "batch_number",
            valueSelector: "batch_number",
            default_value: "batch_number",
            autoSelectSingleOption: true,
          },
          cellRenderer: (params: ICellRendererParams<IGetPackageSubItemsByPackageIdEP>) => {
            if (!isRowStockable(params.data)) return "";
            if (params.data?.is_bill_created) return params.data?.batch_number ?? "";
            return SelectAGCellRender(params as any);
          },
          valueGetter: (params: ValueGetterParams<IGetPackageSubItemsByPackageIdEP>) => {
            const row = params.data;
            const stockable = isRowStockable(row);
            const itemId = row?.item_id ?? 0;

            if (
              stockable &&
              itemId > 0 &&
              !(row as any)?.is_batch_fetched &&
              !(row as any)?.is_batch_loading &&
              params.node
            ) {
              if (row) {
                (row as any).is_batch_loading = true;
                (row as any).is_batch_fetched = true;
              }

              GetItemBatchEP(itemId, row?.department_id ?? 0, true, 5, 1)
                .then((res) => {
                  const batchList: IGetItemBatchEP[] = res?.data ?? [];

                  if (row) {
                    (row as any).batch_option = batchList;

                    if (row.batch_number && batchList.length > 0) {
                      const firstBatch = batchList[0];
                      row.batch_number = firstBatch?.batch_number ?? "";
                      (row as any).system_batch_no = firstBatch?.system_item_lot_number ?? "";

                      fetchBatchPriceDetails(
                        params.node as IRowNode<IGetPackageSubItemsByPackageIdEP>,
                        row,
                        false
                      );
                    }

                    gridRef.current?.api?.refreshCells({
                      rowNodes: [params.node as IRowNode],
                      columns: ["batch_number"],
                      force: true,
                    });
                  }
                })
                .catch((err) => console.error("Error fetching batch list:", err))
                .finally(() => {
                  if (row) (row as any).is_batch_loading = false;
                });
            }

            return row?.batch_number ?? "";
          },
          onCellValueChanged: (params: any) => {
            if (!isRowStockable(params.data)) return;
            const options: IGetItemBatchEP[] = params.data?.batch_option ?? [];
            const matched = options.find((x) => x.batch_number === params.newValue);
            params.data.system_batch_no = matched?.system_item_lot_number ?? params.newValue;

            fetchBatchPriceDetails(params.node, params.data, true);
          },
        },
        {
          field: "exp_date1",
          headerName: "Exp. Date",
          width: 85,
          hide: !hasStockableItem,
          cellStyle: { textAlign: "center" },
          valueGetter: (params: ValueGetterParams<IGetPackageSubItemsByPackageIdEP>) =>
            (params.data as any)?.exp_date1 ?? (params.data as any)?.expiry_date ?? "",
        },
        {
          field: "actual_rate",
          headerName: "Actual Rate",
          width: 85,
          cellStyle: { textAlign: "right" },
          valueFormatter: (params) => Number(params.value ?? 0).toFixed(2),
          hide: !isAmountVisible
        },
        {
          field: "actual_total",
          headerName: "Actual Total",
          width: 90,
          cellStyle: { textAlign: "right" },
          valueFormatter: (params) => Number(params.value ?? 0).toFixed(2),
          hide: !isAmountVisible
        },
        {
          field: "apply_rate",
          headerName: "Apply Rate",
          editable: (params) => !params.data?.is_bill_created,
          width: 80,
          cellEditor: InputAG,
          hide: !isAmountVisible,
          cellRenderer: (params: ICellRendererParams<IGetPackageSubItemsByPackageIdEP>) => {
            if (params.data?.is_bill_created) {
              return Number(params.value ?? 0).toFixed(2);
            }

            return TextAreaCellRender(params);
          },
          cellRendererParams: {
            default_value: "apply_rate",
            fieldType: enumAGFieldTypes.FLOAT,
            onInputChange: (val: number, params: any) => {
              const newValue = Number(val ?? 0);
              const qty = Number(params.data?.qty ?? 0);

              const apply_total = qty * newValue;

              params.node.setDataValue("apply_total", apply_total);

              gridRef.current?.api.refreshCells({
                rowNodes: [params.node],
                columns: ["apply_rate", "apply_total"],
                force: true,
              });
              checkGridModified(getGridRows());
            },
          },
          cellStyle: { textAlign: "right", padding: 0 },
          valueFormatter: (params) => Number(params.value ?? 0).toFixed(2),
        },
        {
          field: "apply_total",
          headerName: "Apply Total",
          width: 88,
          cellStyle: { textAlign: "right" },
          valueFormatter: (params) => Number(params.value ?? 0).toFixed(2),
          hide: !isAmountVisible
        },
        {
          field: "apply_total",
          headerName: "Package Total",
          width: 100,
          cellStyle: { textAlign: "right" },
          valueFormatter: (params) => Number(params.value ?? 0).toFixed(2),
          hide: !isAmountVisible
        },
        {
          headerName: "Action",
          width: 55,
          sortable: false,
          filter: false,
          hide: !hasAnyReserveLineIdBelowOne,

          cellRenderer: (
            params: ICellRendererParams<IGetPackageSubItemsByPackageIdEP>
          ) => {

            const reserveBillingLineId = Number(
              params.data?.reserve_billing_line_id ?? 0
            );

            const showDelete = reserveBillingLineId < 1;

            return (
              <Stack
                direction={"row"}
                spacing={1}
                sx={{ padding: "2px 5px" }}
              >
                {showDelete && (
                  <Bms_billing_delete_item_floating
                    item_name={params.data?.item_name}
                    confirmLabel="Delete"
                    cancelLabel="Cancel"
                    onConfirm={() =>
                      handleDeleteRow(params.data?.line_ref_id ?? "")
                    }
                  >
                    <Tooltip title="Delete">
                      <IconButton
                        size="sm"
                        color="danger"
                        variant="outlined"
                      >
                        <DeleteIcon sx={iconSize_15px} />
                      </IconButton>
                    </Tooltip>
                  </Bms_billing_delete_item_floating>
                )}
              </Stack>
            );
          },
        }
      );

      return cols;
    },
    [handleDeleteRow, onEdit, isPackageAfterBill, showUpdateCloseButton, isAmountVisible, billType, patientId, itemData, serviceDateWatch, hasStockableItem, fetchBatchPriceDetails]
  );

  const getGridRows = React.useCallback(() => {
    const rows: IGetPackageSubItemsByPackageIdEP[] = [];

    gridRef.current?.api.forEachNode((node) => {
      if (node.data) {
        rows.push(node.data);
      }
    });

    return rows;
  }, []);

  const totals = React.useMemo(() => {
    return rowData?.reduce(
      (acc, x) => {
        acc.actualTotal += Number(x.actual_total ?? 0);
        acc.packageTotal += Number(x.apply_total ?? 0);
        return acc;
      },
      { actualTotal: 0, packageTotal: 0 }
    );
  }, [rowData]);

  const getPackageJson = (dt_service_date_time: Date, data: IGetPackageSubItemsByPackageIdEP[], parent_line_ref: string): IPackageLineJsonItem[] => {


    const payload: IPackageLineJsonItem[] = data?.map((x, index) => ({
      billing_head_id: billingHeaderId,
      package_line_number: x.sl_no ?? index + 1,
      billing_date: toSqlDateTime(billDetails?.dt_billing_date_time ?? new Date()),
      service_date: toSqlDateTime(dt_service_date_time ?? new Date()),
      item_id: x.item_id,
      Item_name: x.item_name,
      quantity_uom_id: x.uom_id,
      quantity: x.qty,
      price_list_id: billDetails?.ddl_price_list_id ?? 0,
      unit_price: x.apply_rate ?? x.unit_price ?? 0,
      line_discount: 0,
      line_amount: x.apply_total ?? 0,
      total_discount_amount: 0,
      total_line_amount: x.apply_total ?? 0,
      line_accounted_amount: x.apply_total ?? 0,
      service_department_id: x.department_id,
      doctor_id: x?.doctor_id ?? 0,
      package_id: x.package_id,
      is_package_item: true,
      line_number: index + 1,
      reserve_billing_line_id: x?.reserve_billing_line_id ?? 0,
      original_line_number: 0,
      ssn: ssn ?? "",
      patient_encounter_id: patientEncounterId,
      department_id: x.department_id,
      doctor_full_fee_flag: x.doctor_full_fee_flag ?? null,
      appointment_date: x.dt_appointemnt_date ?? "",
      doctor_visit_id: x.doctor_visit_id ?? 0,
      patient_visit_type: x.patient_visit_type ?? null,
      batch_number: x.batch_number ?? "",
      additional_info_field28: "",
      system_item_lot_number: x.system_batch_no ?? "",
      lot_expiration_date: x.expiry_date || x.exp_date1 || "",
      sgst_amt: x.sgst_amt ?? 0,
      cgst_amt: x.cgst_amt ?? 0,
      igst_amt: x.igst_amt ?? 0,
      ar_tax_code_id: x.ar_tax_code_id ?? null,
      ar_tax_code_detail_id: x.ar_tax_code_detail_id ?? null,
      integrated_tax: x.integrated_tax ?? null,
      taxable_amount: x.taxable_amount ?? null,
      total_tax_amount: x.total_tax_amount ?? null,
      service_employee_id: x?.employee_id ?? 0,
      appointment_id: x.appointment_id ?? 0,
      appointment_visit_type_id: x.appointment_visit_type_id ?? 0,
      parent_ref_id: parent_line_ref,
      created_session_id: ""
    }));

    return payload;
  };

  const handleUpdatePackageReserve = async (
    rowData: IGetPackageSubItemsByPackageIdEP[],
    serviceDate: Date | null,
    isShowToolTip: boolean
  ) => {
    setIsUpdateLoading(true);

    try {
      const jsonPackageList = getPackageJson(
        serviceDate ?? new Date(),
        rowData,
        row?.ref_id ?? ""
      );

      const payload: IInsertPackageReserveEP = {
        parent_ref_id: row?.ref_id ?? null,
        billing_header_id: billingHeaderId ?? 0,
        bill_type: String((billType as any)?.bill_type_code ?? billType ?? ""),
        package_line_number: packageLineNumber,
        line_package_id: getPackageId ?? 0,
        price_list_id: billDetails?.ddl_price_list_id ?? 0,
        json_package_list: JSON.stringify(jsonPackageList),
        status: 1,
      };

      const res = await InsertPackageReserveEP(payload);

      if (isShowToolTip) {
        toast[res?.action as "success" | "error"]?.(res?.title);
      }
      if (res?.action === "success") {
        refetchGetPackageReserveitemsByBillHeadId();
        setIsGridModified(false);
        setIsServiceDateModified(false);
      }

      return res;
    } finally {
      setIsUpdateLoading(false);
    }
  };

  const validatePackageItems = React.useCallback(
    (
      rows: IGetPackageSubItemsByPackageIdEP[],
      checkDoctorValidation: boolean = false
    ) => {

      const invalidItem = rows?.find(
        (x) =>
          Number(x.item_id ?? 0) <= 0 &&
          x?.is_bill_created !== true
      );

      if (invalidItem) {
        const index = rows?.findIndex(
          (x) => x?.item_id === invalidItem?.item_id
        );

        toast.error(
          `Please select item for "${invalidItem.item_name} (${invalidItem.department_name})".`
        );
        return false;
      }

      if (checkDoctorValidation) {
        const invalidDoctor = rows?.find(
          (x) =>
            (x.doctor_required === "Y" ||
              x.doctor_appointment_required === "Y") &&
            Number(x.employee_id ?? 0) <= 0 &&
            x?.is_bill_created !== true
        );

        if (invalidDoctor) {
          const index = rows?.findIndex(
            (x) => x?.item_id === invalidDoctor?.item_id
          );

          toast.error(
            `Please select doctor for "${invalidDoctor.item_name} (${invalidDoctor.department_name})".`
          );
          return false;
        }

        const invalidConsultation = rows.find(
          (x) =>
            billType !== "IPD" &&
            x.department_group_code === "Consultation" &&
            x?.is_bill_created !== true &&
            isConsultAllowWithoutSetup === false &&
            Number(x.doctor_visit_id ?? 0) <= 0 &&
            Number(x.appointment_visit_type_id ?? 0) <= 0
        );

        if (invalidConsultation) {
          toast.error(
            `Row ${invalidConsultation.sl_no} (${invalidConsultation.department_name}) : Slot not found for "${invalidConsultation.item_name}".`
          );
          return false;
        }
      }

      return true;
    },
    [isConsultAllowWithoutSetup, billType]
  );

  const handleUpdateAndClose = async (isShowToolTip: boolean = true) => {
    gridRef.current?.api.stopEditing();
    const vValue = getValues();
    const rowData: IGetPackageSubItemsByPackageIdEP[] = [];

    gridRef.current?.api.forEachNode((node) => {
      if (node.data) {
        rowData.push(node.data);
      }
    });

    if (!validatePackageItems(rowData)) {
      return;
    }

    if ((row?.billing_line_id ?? 0) > 0) {
      await handleUpdatePackageReserve(
        rowData,
        vValue.dt_service_date_time,
        isShowToolTip
      );
      return;
    }

    onHanldeClickPackageSave?.({ dt_service_date_time: vValue?.dt_service_date_time, data: rowData }, row);
    onClose();
  };

  const handleCalculatePackageTotal = React.useCallback(() => {
    const packageCost = Number(row?.txt_price ?? 0);

    if (!rowData?.length) return;

    gridRef.current?.api.stopEditing();

    const currentTotal = rowData.reduce(
      (sum, x) => sum + (Number(x.qty ?? 0) * Number(x.apply_rate ?? 0)),
      0
    );

    let distributedTotal = 0;

    const updatedRows = rowData.map((item, index) => {
      const qty = Number(item.qty ?? 1);
      const isLast = index === rowData.length - 1;

      let applyTotal = 0;
      let applyRate = 0;

      if (isLast) {
        // Remaining amount goes to last row
        applyTotal = Number((packageCost - distributedTotal).toFixed(2));
        applyRate = qty > 0
          ? Number((applyTotal / qty).toFixed(4))
          : 0;
      }
      else {
        let proportion = 0;

        if (currentTotal > 0) {
          proportion =
            (qty * Number(item.apply_rate ?? 0)) / currentTotal;
        } else {
          proportion = 1 / rowData.length;
        }

        // Expected amount
        const expectedTotal = packageCost * proportion;

        // Integer rate
        applyRate = qty > 0
          ? Math.round(expectedTotal / qty)
          : 0;

        // Integer total
        applyTotal = applyRate * qty;

        distributedTotal += applyTotal;
      }

      return {
        ...item,
        apply_rate: applyRate,
        apply_total: applyTotal,
      };
    });

    // Final correction
    const total = updatedRows.reduce(
      (sum, x) => sum + Number(x.apply_total ?? 0),
      0
    );

    const diff = Number((packageCost - total).toFixed(2));

    if (Math.abs(diff) > 0 && updatedRows.length > 0) {
      const last = updatedRows[updatedRows.length - 1];
      const qty = Number(last.qty ?? 1);

      last.apply_total = Number((last.apply_total + diff).toFixed(2));
      last.apply_rate = qty > 0
        ? Number((last.apply_total / qty).toFixed(4))
        : 0;
    }

    setRowData(updatedRows);
    checkGridModified(updatedRows);
  }, [rowData, row?.txt_price]);

  const validateBillNowTotal = React.useCallback((): boolean => {
    const packageCost = Number(row?.txt_price ?? 0);
    const currentPackageTotal = Number(totals.packageTotal.toFixed(2));
    return Math.abs(currentPackageTotal - Number(packageCost.toFixed(2))) < 0.01;
  }, [row?.txt_price, totals.packageTotal]);

  const handleBillNow = React.useCallback(async () => {
    gridRef.current?.api.stopEditing();
    const isValid = validateBillNowTotal();

    if (!isValid && packageDetails?.is_package_cost_fixed !== false) {
      toast.error(
        isAmountVisible
          ? `Package Line Total (${totals.packageTotal.toFixed(2)}) must equal Package Cost (${Number(row?.txt_price ?? 0).toFixed(2)}) before billing.`
          : "Package validation failed. Please update the package before billing."
      );
      return;
    }

    const selectedRows = gridRef.current?.api.getSelectedRows();

    if ((selectedRows?.length ?? 0) === 0) {
      toast.error("Please select at least one bill item.");
      return;
    }


    if (!validatePackageItems(selectedRows ?? [], true)) {
      return;
    }

    setIsBillNowLoading(true);

    try {
      const jsonPackageList = JSON.stringify(
        (selectedRows ?? []).map((x) => ({
          reserve_billing_line_id: (x as any)?.reserve_billing_line_id,
          service_date: toSqlDateTime(serviceDateWatch ?? new Date()),
        }))
      );

      const res = await InsertPackageItemsInBillingEP({
        billing_header_id: billingHeaderId ?? 0,
        json_package_list: jsonPackageList,
        bill_type: String((billType as any)?.bill_type_code ?? billType ?? ""),
        status: true,
        org_id: 5,
        installation_id: 1,
      });

      toast[res?.action as "success"](res?.title);

      if (res?.action === "success") {
        gridRef.current?.api.deselectAll();
        handleUpdateAndClose(false);
        refetchGetPackageReserveitemsByBillHeadId();
        onHandleRefreshBilledItem();
      }

    } catch (error) {
      console.error(error);
      toast.error("Failed to bill selected items. Please try again.");
    } finally {
      setIsBillNowLoading(false);
    }
  },
    [
      totals.packageTotal,
      packageDetails?.is_package_cost_fixed,
      isAmountVisible,
      row,
      billingHeaderId,
      billType,
      serviceDateWatch
    ]
  );

  return (
    <LayoutSet1
      title={"Package Details"}
      toolbarSx={{ flex: 1 }}

      containerSx={{
        height: "calc(90vh - 130px)",
        overflowY: "auto",
        overflowX: "hidden",
      }}

      toolbar={
        <Stack
          direction={"row"}
          spacing={1}
          alignItems={"center"}
          justifyContent={"flex-end"}
          marginRight={"40px"}
          width={"100%"}
        >
          <Stack direction="row" spacing={1} alignItems="center" sx={{ marginLeft: "4px" }}>
            <Tooltip title="Patient Name" arrow>
              <FormLabelAT>
                <b>{patientDetail?.patient_name ?? "-"}</b>
              </FormLabelAT>
            </Tooltip>


            <FormLabelAT>|</FormLabelAT>

            {((!patientDetail?.admission_number || patientDetail?.admission_number === "") &&
              patientDetail?.ssn && patientDetail?.registration_number) && (
                <Tooltip title="UHID" arrow>
                  <FormLabelAT>
                    <b>{patientDetail?.ssn ?? patientDetail?.registration_number ?? "-"}</b>
                  </FormLabelAT>
                </Tooltip>
              )}

            {patientDetail?.admission_number && patientDetail?.admission_number !== "" && (
              <Tooltip title="Admission Number" arrow>
                <FormLabelAT>
                  <b>{patientDetail?.admission_number ?? "-"}</b>
                </FormLabelAT>
              </Tooltip>
            )}




            <FormLabelAT>|</FormLabelAT>

            <Tooltip title="Bill Type" arrow>
              <FormLabelAT>
                <b>{billType}</b>
              </FormLabelAT>
            </Tooltip>


            <FormLabelAT>|</FormLabelAT>
            <FormLabelAT >
              Item Name: <b>{row?.items?.item_name ?? "-"}</b>
            </FormLabelAT>
            <FormLabelAT >|</FormLabelAT>
            <Stack spacing={0.5}>
              <FormLabelAT >
                Package Cost: <b>{Number(row?.txt_price ?? 0).toFixed(2)}</b>
              </FormLabelAT>

              <FormLabelAT >
                Payable: <b>{Number(row?.payable_amount ?? 0).toFixed(2)}</b>
              </FormLabelAT>

            </Stack>


            <FormLabelAT >|</FormLabelAT>
            <FormLabelAT >
              Customer: <b>{billDetails?.atc_customer?.customer_code ?? billDetails?.atc_customer?.customer_name}({billDetails?.atc_customer?.customer_location_name})</b>
            </FormLabelAT>

            {(packageLineNumber ?? 0) > 0 && (
              <React.Fragment>
                <FormLabelAT >|</FormLabelAT>
                <Bms_billing_package_print_floating
                  backdrop={backdrop}
                  billingHeaderId={billingHeaderId}
                  billType={billType}
                  packageLineNumber={packageLineNumber}
                  billedItems={billedItems}
                  package_cost={Number(row?.txt_price ?? 0)}
                  package_name={row?.items?.item_name ?? "-"}
                  isAmountVisible={isAmountVisible}
                >
                  <Tooltip title="Print">
                    <IconButton size="sm" variant="outlined" color="neutral">
                      <PrintIcon sx={iconSize_15px} />
                    </IconButton>
                  </Tooltip>
                </Bms_billing_package_print_floating>
              </React.Fragment>
            )}



            {packageDetails?.is_fixed_item !== true && (
              <Tooltip title={isEntryVisible ? "Close Add Item Panel" : "Add New Item"}>
                <Button
                  size="sm"
                  variant={isEntryVisible ? "solid" : "outlined"}
                  color="primary"
                  onClick={() => setIsEntryVisible((prev) => !prev)}
                  startDecorator={<AddIcon sx={iconSize_15px} />}
                  sx={{
                    padding: "0px 2px"
                  }}
                >
                  Add New Item
                </Button>
              </Tooltip>
            )}
          </Stack>

          <ModalClose
            onClick={() => onClose()}
            sx={{
              position: "static",
              transform: "none",
              ml: 1,
            }}
          />
        </Stack>
      }

      footer={<Stack
        direction="row"
        spacing={5}
        justifyContent="center"
        mt={"8px"}
        mb={"8px"}
      >
        <Button
          variant="outlined"
          color="danger"
          onClick={onClose}
          startDecorator={<CloseRoundedIcon />}
          disabled={isBillNowLoading}
        >
          Close
        </Button>

        {((showBillNowButton && !showUpdateCloseButton)) && (
          <Button
            variant="solid"
            color="success"
            onClick={handleBillNow}
            startDecorator={<PaymentsIcon />}
            loading={isBillNowLoading}
            disabled={isBillNowLoading || isUpdateLoading}
          >
            Bill Now
          </Button>
        )}

        {showUpdateCloseButton && (
          <Button
            variant="solid"
            color="primary"
            onClick={() => { handleUpdateAndClose(true); }}
            startDecorator={<CheckRoundedIcon />}
            disabled={isBillNowLoading}
            loading={isUpdateLoading}
          >
            {((row?.billing_line_id ?? 0) > 0) ? "Update" : "Update & Close"}
          </Button>
        )}
      </Stack>}
    >
      <Grid
        container
        sx={{
          ...containerSpacing2CSS,
          padding: "5px",
        }}
      >
        {(billedItems?.length ?? 0) > 0 && (
          <Grid xs={12}>
            <Bms_billing_package_billed_items_sgm
              ref={billedItemsRef}
              billingHeaderId={billingHeaderId ?? 0}
              packageLineNumber={packageLineNumber}
              billType={billType}
              onHandleSucessfullyCancel={() => {
                refetchGetPackageReserveitemsByBillHeadId();
              }}
              isAmountVisible={isAmountVisible}
              isLoadingBilledItem={isLoadingBilledItem || isFetchingBilledItem}
              billedItems={billedItems}
              onHandleRefreshBilledItem={onHandleRefreshBilledItem}
              backdrop={backdrop}
              facility_id={facility_id ?? 0}
              patientEncounterId={patientEncounterId}
              patientId={patientId}
              serviceDateWatch={serviceDateWatch as Date}
              billDetails={billDetails}
            />
          </Grid>
        )}

        <Grid
          container
          xs={12}
          sx={{ ...containerSpacing2CSS, alignItems: "flex-end" }}
        >

          {(packageDetails?.is_fixed_item !== true && isEntryVisible) && (
            <Grid xs={12} about="accordionToolbarContainer">

              <Bms_billing_package_entry_sgm
                ref={entryRef}
                row={row}
                billDetails={billDetails}
                billType={billType}
                patientId={patientId}
                patientEncounterId={patientEncounterId}
                billingHeaderId={billingHeaderId}
                isItemLoading={isItemLoading}
                isBillingItemsLoading={isBillingItemsLoading}
                systemProfileValues={systemProfileValues}
                priceItemList={priceItemList}
                admissionDetails={admissionDetails}
                profileMap={profileMap}
                onAddUpdateItem={handleAddUpdateItem}
                packageDetails={packageDetails}
                isAmountVisible={isAmountVisible}
                onHandleCloseEntryPanel={() => {
                  setIsEntryVisible(false)
                }}
              />

            </Grid>
          )}



        </Grid>

        <Grid xs={12}>

          <LayoutSet1
            title={"Package Items"}
            toolbarSx={{ flex: 1 }}
            toolbar={
              <FormProvider {...serviceDateFormMethods}>
                <Stack
                  direction="row"
                  justifyContent="flex-end"
                  alignItems="center"
                  spacing={2}
                  sx={{ width: "100%", flexWrap: "wrap" }}
                >
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <FormLabelAT >
                      Service Date & Time :
                    </FormLabelAT>

                    <DateTimePickerRF name="dt_service_date_time" />

                  </Stack>

                  <Stack direction="row" spacing={2} alignItems="center">

                    {isAmountVisible && (
                      <React.Fragment>
                        <FormLabelAT >
                          Actual Total :{" "}
                          <Typography component="span" sx={{ color: "primary.600", fontWeight: '500', fontSize: '11px' }}>
                            {totals.actualTotal.toFixed(2)}
                          </Typography>
                        </FormLabelAT>

                        <FormLabelAT >
                          Package Line Total :{" "}
                          <Typography component="span" sx={{ color: "success.600", fontWeight: '500', fontSize: '11px' }}>
                            {totals.packageTotal.toFixed(2)}
                          </Typography>
                        </FormLabelAT>
                      </React.Fragment>
                    )}

                    {isPackageAfterBill && (
                      <Tooltip title="Distribute apply rate so Package Line Total equals Package Cost">
                        <Button
                          size="sm"
                          variant="outlined"
                          color="primary"
                          startDecorator={<CalculateIcon sx={iconSize_15px} />}
                          onClick={handleCalculatePackageTotal}
                        >
                          Calculate
                        </Button>
                      </Tooltip>
                    )}
                  </Stack>
                </Stack>
              </FormProvider>
            }
          >
            <Grid xs={12} mt={1}>
              <Box
                className="ag-theme-balham"
                id="packageItemsGrid"
                ref={containerRef}
                sx={{
                  width: "100%",
                  height: `290px`,
                  '& .MuiAutocomplete-root': {
                    height: "100%"
                  }
                }}
              >
                <AgGridReact<IGetPackageSubItemsByPackageIdEP>
                  ref={gridRef}
                  loading={isSubPackageLoading || isPackageDetailsLoading || isPackageReserveLoading || isPackageReserveFetching}
                  rowData={rowData}
                  columnDefs={columnDefs}
                  defaultColDef={{
                    resizable: true,
                    wrapHeaderText: true,
                    autoHeaderHeight: true,
                    editable: false,
                    sortable: false,
                    filter: false,
                    tooltipValueGetter: (params) => {
                      return params.value != null ? String(params.value) : "";
                    },
                  }}
                  onCellValueChanged={() => {
                    checkGridModified(getGridRows());
                  }}
                  gridOptions={{
                    theme: agGridThemeAT,
                  }}
                  rowSelection={isPackageAfterBill ? "multiple" : undefined}
                  isRowSelectable={(node) =>
                    Number(node.data?.reserve_billing_line_id ?? 0) >= 1 &&
                    !node.data?.is_bill_created
                  }
                  suppressRowClickSelection={true}
                  overlayNoRowsTemplate={
                    "<span style='padding:8px;font-size:12px;'>No items added yet. Use the panel above to add an item.</span>"
                  }
                  tooltipShowDelay={500}
                  tooltipShowMode='whenTruncated'
                  singleClickEdit
                  onModelUpdated={updateAgGridContainerHeight}

                  onRowSelected={(params) => {
                    params.api.refreshCells({
                      rowNodes: [params.node],
                      columns: ["employee_id"],
                      force: true,
                    });
                  }}

                />
              </Box>
            </Grid>
          </LayoutSet1>


        </Grid>




      </Grid>


    </LayoutSet1>
  );
};

export default React.memo(Bms_billing_package_sgm);
Bms_billing_package_sgm.displayName = "Bms_billing_package_sgm";