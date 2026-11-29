"use client";
import * as React from "react";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { Box, Button, Grid } from "@mui/joy";
import Tab from "@mui/joy/Tab";
import TabList from "@mui/joy/TabList";
import Tabs from "@mui/joy/Tabs";
import { AgGridReact } from "ag-grid-react";
import {
  CellClickedEvent,
  CellEditingStoppedEvent,
  CellValueChangedEvent,
  ColDef,
  FirstDataRenderedEvent,
  GetRowIdParams,
  RowEvent,
} from "ag-grid-community";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";
import InputAG, {
  enumAGFieldTypes,
} from "@acutech_lib/CustomAgGridElements/InputAG";
import TextAreaCellRender from "@acutech_lib/CustomAgGridElements/TextAreaCellRender";
import SelectAG from "@acutech_lib/CustomAgGridElements/SelectAG";
import SelectAGCellRender from "@acutech_lib/CustomAgGridElements/SelectAGCellRender";
import DatePickerAG from "@acutech_lib/CustomAgGridElements/DatePickerAG";
import DatePickerCellRenderer from "@acutech_lib/CustomAgGridElements/DatePickerCellRenderer";
import SwitchAG from "@acutech_lib/CustomAgGridElements/SwitchAG";
import SwitchRender from "@acutech_lib/CustomAgGridElements/SwitchRender";
import AddIcon from "@mui/icons-material/Add";
import {
  IPEntry,
  IpopEntry,
  IPopFacility,
  IPopupGrid,
  IpopupReData,
  ISetupEntryTabsDetails,
  ISetupPriceTabsDetails,
  ISetupPriceTempleteTabsDetails,
  QuickCode,
  UnitOfMeasurement,
} from "./Ibms_item_price_list_entry_form";
import Bms_price_set_up_header_segment from "./bms_price_set_up_header_segment";
import { toast } from "react-toastify";
import Bms_price_set_up_new_entry_sgm from "./bms_price_set_up_new_entry_sgm";
import { AllCommunityModule, ModuleRegistry } from "ag-grid-community";
import { useAgGridAutoHeight } from "@acutech_hooks/useAgGridAutoHeight";
ModuleRegistry.registerModules([AllCommunityModule]);
interface IProps {
  tab_setup_price_templete_details?: ISetupPriceTempleteTabsDetails;
  tab_item_setup_price: ISetupPriceTabsDetails;
  popupFacility: IPopFacility;
  isError: boolean;
  isLoading: boolean;
  popupReData?: IpopupReData[];
  UomData: UnitOfMeasurement[];
  overWriteList: QuickCode[];
  popentryData?: IPEntry;
  flipEntryPopup: boolean;
  tab_setup_entry_form_details?: ISetupEntryTabsDetails;
  popupApi: {
    item_id: number;
    facility_id: number;
    facility_code: string;
    price_list_id: number;
  };
}
let count = 1;
const Bms_price_set_up_segment = ({
  ref,
  ...props
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  console.log("count---", ++count);
  const popupFacility = props.popupFacility;
  const popFacilityError = props.isError;
  const isPopuploading = props.isLoading;
  const tab_item_setup_price = props?.tab_item_setup_price;
  const columns = props?.tab_item_setup_price?.columns;
  const containerRef = React.useRef<HTMLDivElement>(null);

  console.log(
    "popupFacility",
    props?.popentryData?.param,
    popupFacility?.tense_with_data,
  );
  const UomData = props.UomData;
  console.log("UomData", UomData);
  const overWriteList = props.overWriteList;

  const containerStyle = React.useMemo(
    () => ({
      width: "100%",
      height: "100%",
      display: "flex",
      flexDirection: "column",
      flexGrow: "1",
    }),
    [],
  );
  const gridStyle = React.useMemo(
    () => ({ height: "40vh", width: "100%" }),
    [],
  );
  const [showNew, setShowNew] = React.useState<boolean>(true);
  const [dataRows, setDataRows] = React.useState<IPopupGrid[]>([]);
  const igridData = popupFacility?.tense_with_data;
  React.useEffect(() => {
    if (
      popupFacility?.tense_with_data &&
      popupFacility?.tense_with_data !== null
    ) {
      setDataRows(popupFacility?.tense_with_data);
    }
  }, [popupFacility?.tense_with_data]);
  const nGridData = props.popupReData;
  const popupEntryRef = React.useRef<IpopEntry>(null);

  const matchingData = nGridData?.find(
    (x) =>
      x.item_id === props?.popupApi?.item_id &&
      x.facility_id === props?.popupApi.facility_id,
  );

  React.useEffect(() => {
    if (matchingData) {
      setDataRows(matchingData.newData);
    }
  }, [nGridData, popupFacility, props?.popupApi]);
  const gridRef = React.useRef<AgGridReact>(null);

  React.useEffect(() => {
    if (props?.UomData) {
      setColumnDefs((prev) => {
        prev[1].cellEditorParams.children = props?.UomData;
        return prev;
      });
    }
  }, [props?.UomData]);
  React.useEffect(() => {
    if (props?.overWriteList) {
      setColumnDefs((prev) => {
        prev[7].cellEditorParams.children = props?.overWriteList;
        return prev;
      });
    }
  }, [props?.overWriteList]);
  const [itemPriceListId, setItemPriceListId] = React.useState<number>(0);
  const [checkLastDate, setCheckLastDate] = React.useState<Date | string>(
    new Date(),
  );
  const updateColumnDefs = (newCheckLastDate: string | Date, id: number) => {
    const updatedColumnDefs = columnDefs.map((colDef) => {
      if (colDef.field === "effective_date_to") {
        return {
          ...colDef,
          cellRendererParams: {
            ...colDef.cellRendererParams,
            param_data: {
              ...colDef.cellRendererParams.param_data,
              minDate: new Date(newCheckLastDate),
            },
          },
        };
      }
      if (colDef.field === "price_amount") {
        return {
          ...colDef,
          cellRendererParams: {
            ...colDef.cellRendererParams,
            param_data: {
              id: id,
            },
          },
        };
      }
      if (colDef.field === "max_discount_allowed") {
        return {
          ...colDef,
          cellRendererParams: {
            ...colDef.cellRendererParams,
            param_data: {
              id: id,
            },
          },
        };
      }
      return colDef;
    });

    setColumnDefs(updatedColumnDefs);
  };

  React.useEffect(() => {
    updateColumnDefs(checkLastDate, itemPriceListId);
  }, [itemPriceListId, checkLastDate]);

  const [columnDefs, setColumnDefs] = React.useState<ColDef[]>([
    {
      headerName: `${columns?.lbl_serial_no?.column_display_name_1}`,
      field: "serial_no",
      minWidth: 80,
      maxWidth: 100,
      editable: false,
      valueGetter: "node.rowIndex + 1",
      hide: !columns?.lbl_serial_no?.column_display_name_1,
      checkboxSelection: true,
    },
    {
      headerName: `${columns?.txt_uom?.column_display_name_1}`,
      field: "price_uom_id",
      minWidth: 100,
      editable: true,
      cellEditor: SelectAG,
      hide: !columns?.txt_uom?.column_visibility,
      cellRenderer: SelectAGCellRender,
      cellEditorPopup: true,
      cellEditorParams: { children: [] },
      cellRendererParams: {
        labelSelector: "uom_display_name",
        valueSelector: "uom_id",
        default_value: "price_uom_id",
      },
    },
    {
      headerName: `${columns?.txt_rate?.column_display_name_1}`,
      field: "price_amount",
      minWidth: 120,
      cellStyle: { paddingLeft: 0, paddingRight: 0 },
      editable: true,
      hide: !columns?.txt_rate?.column_visibility,
      cellEditor: InputAG,
      cellRenderer: TextAreaCellRender,
      cellRendererParams: {
        default_value: "price_amount",
        fieldType: enumAGFieldTypes.FLOAT,
        param_data: {
          id: 0,
        },
        startDecorator: () => {
          return "₹";
        },
      },
    },
    {
      headerName: `${columns?.dt_start_date?.column_display_name_1}`,
      field: "effective_date_from",
      minWidth: 160,
      cellDataType: "date",
      editable: true,
      hide: !columns?.dt_start_date?.column_visibility,
      cellStyle: { paddingLeft: 0, paddingRight: 0 },
      cellEditor: DatePickerAG,
      cellRenderer: DatePickerCellRenderer,
      onCellValueChanged(event) {
        if (
          event?.data?.effective_date_from &&
          event?.data?.effective_date_from !== null
        ) {
          setCheckLastDate(event?.data?.effective_date_from);
        }
      },
      cellRendererParams: {
        default_value: "effective_date_from",
        pickerMode: "DATETIME",
        param_data: {
          maxDate: new Date(),
          minDate: null,
        },
      },
    },
    {
      headerName: `${columns?.dt_end_date?.column_display_name_1}`,
      field: "effective_date_to",
      cellDataType: "date",
      minWidth: 160,
      editable: true,
      hide: !columns?.dt_end_date?.column_visibility,
      cellStyle: { paddingLeft: 0, paddingRight: 0 },
      cellEditor: DatePickerAG,
      cellRenderer: DatePickerCellRenderer,
      cellRendererParams: {
        default_value: "effective_date_to",
        pickerMode: "DATETIME",
        param_data: {
          minDate: new Date(checkLastDate),
          maxDate: null,
        },
      },
    },
    {
      headerName: `${columns?.swt_discount_allowed?.column_display_name_1}`,
      field: "is_discount_allowed",
      minWidth: 100,
      editable: true,
      hide: !columns?.swt_discount_allowed?.column_visibility,
      cellStyle: { paddingLeft: 0, paddingRight: 0 },
      cellEditor: SwitchAG,
      cellRenderer: SwitchRender,
      cellRendererParams: {
        default_value: "is_discount_allowed",
        Children: [],
      },
    },
    {
      headerName: `${columns?.txt_discount_percentage?.column_display_name_1}`,
      field: "max_discount_allowed",
      minWidth: 120,
      editable: true,
      hide: !columns?.txt_discount_percentage?.column_visibility,
      cellStyle: { paddingLeft: 0, paddingRight: 0 },
      cellEditor: InputAG,
      cellRenderer: TextAreaCellRender,
      cellRendererParams: {
        default_value: "max_discount_allowed",
        fieldType: enumAGFieldTypes.FLOAT,
        param_data: {
          id: 0,
        },
      },
    },
    {
      headerName: `${columns?.ddl_overwrite?.column_display_name_1}`,
      field: "ddl_overwrite",
      minWidth: 120,
      editable: true,
      hide: !columns?.ddl_overwrite?.column_visibility,
      cellEditor: SelectAG,
      cellRenderer: SelectAGCellRender,
      cellEditorPopup: true,
      cellEditorParams: { children: [] },
      cellRendererParams: {
        default_value: "ddl_overwrite",
        labelSelector: "description",
        valueSelector: "value",
      },
    },
    {
      headerName: `${columns?.swt_status?.column_display_name_1}`,
      field: "status_new",
      minWidth: 100,
      editable: true,
      cellStyle: { paddingLeft: "2px" },
      cellEditor: SwitchAG,
      hide: !columns?.swt_status?.column_visibility,
      cellRenderer: SwitchRender,
      cellRendererParams: {
        default_value: "status_new",
      },
    },
  ]);

  const defaultColDef = React.useMemo<ColDef>(() => {
    return {
      flex: 1,
      editable: true,
    };
  }, []);
  const onCellClick = (event: CellClickedEvent) => {
    console.log("onCellClick", event);
    setItemPriceListId(event.data.item_price_list_id);
  };
  const onCellValueChanged = (
    event: FirstDataRenderedEvent | CellValueChangedEvent,
  ) => {
    console.log("prevRowData", event);
    //
    let prevRowData: IPopupGrid[] = [];
    event.api.forEachNode((node: { data: IPopupGrid }, index: number) =>
      prevRowData.push(node.data),
    );
    const currentindex = (event as CellValueChangedEvent)?.rowIndex as number;

    const lastRowIndex = prevRowData.length - 1;
    const lastRow = prevRowData[lastRowIndex];

    if (prevRowData[currentindex]) {
      const currentRow = prevRowData[currentindex];
      const validate = prevRowData.map((item: IPopupGrid, index: number) => {
        if (currentindex === index) {
          if (item?.effective_date_from && item?.effective_date_from !== null) {
            setCheckLastDate(item?.effective_date_from);
          }
          if (Number(currentRow?.max_discount_allowed) < 0) {
            toast.error(`Discount Percentage should more then 0`);
          } else if (Number(currentRow?.max_discount_allowed) >= 100) {
            toast.error(`Discount Percentage should less then 100`);
          }
          if (
            currentRow?.effective_date_from === null &&
            currentRow?.effective_date_to !== null
          ) {
            toast.error(`Start Date can not be empty`);
          }
          if (
            currentRow?.effective_date_from !== null &&
            currentRow?.effective_date_to !== null
          ) {
            if (
              currentRow?.effective_date_from > currentRow?.effective_date_to
            ) {
              toast.error(`Start Date can not be greater then End Date`);
            }
          }
        }
      });
    }
  };

  const getRowData = React.useCallback(() => {
    let validated = true;
    const selectedNodes = gridRef?.current?.api?.getSelectedNodes();
    const rowData = selectedNodes?.map((node) => node.data) as IPopupGrid[];
    return { rowData, validated };
  }, []);

  const oncellEditingStopped = (event: CellEditingStoppedEvent) => {
    console.log("oncellEditingStopped", event);
    if (
      event.data.effective_date_from &&
      event.data.effective_date_from <= new Date() &&
      (event.data.effective_date_to === null ||
        event.data.effective_date_to > new Date())
    ) {
      setIndex(0);
    } else if (
      event.data.effective_date_to &&
      event.data.effective_date_to < new Date()
    ) {
      setIndex(1);
    } else if (
      event.data.effective_date_from &&
      event.data.effective_date_from > new Date()
    ) {
      setIndex(2);
    }
  };
  const getRowId = React.useCallback((params: GetRowIdParams) => {
    return `${params.data.item_id}`;
  }, []);
  const [tempData, setTempData] = React.useState<IPopupGrid[]>();
  const abbs = () => {
    const rowData: IPopupGrid[] = [];
    gridRef.current!.api.forEachNode(function (node, index) {
      gridRef.current?.api.stopEditing();
      if (node.data.price_amount !== null) {
        rowData.push(node.data);
      }
    });
    setTempData((prev) => {
      if (!prev) {
        return [...rowData];
      } else {
        const updatedData = [...prev];

        rowData.forEach((newItem) => {
          const existingIndex = updatedData.findIndex(
            (item) => item.reference_id === newItem.reference_id,
          );

          if (existingIndex !== -1) {
            updatedData[existingIndex] = {
              ...updatedData[existingIndex],
              ...newItem,
            };
          } else {
            updatedData.push(newItem);
          }
        });

        return updatedData;
      }
    });
  };

  const [index, setIndex] = React.useState(0);
  const tenseFilter = React.useCallback(
    (event: React.SyntheticEvent | null, index: number | string | null) => {
      setIndex(index as number);
      abbs();
      const tenses = ["PRESENT", "PAST", "FUTURE"];
      const selectedTense =
        index !== null && index !== undefined ? tenses[index as number] : null;
      const now = new Date();
      let filtData: IPopupGrid[] | undefined;
      if (index === 0) {
        filtData = tempData?.filter(
          (y) =>
            y.effective_date_from === null ||
            (y.effective_date_from <= now &&
              (y.effective_date_to === null || y.effective_date_to >= now)),
        );
      } else if (index === 1) {
        filtData = tempData?.filter(
          (y) => y.effective_date_to !== null && y.effective_date_to < now,
        );
      } else if (index === 2) {
        filtData = tempData?.filter(
          (y) => y.effective_date_from !== null && y.effective_date_from > now,
        );
      }
      const filteredRows = dataRows.filter((x) => x?.tense === selectedTense);

      const filteredRow2 = matchingData?.newData.filter(
        (y) => y.tense === selectedTense,
      );
      const filteredData3 = igridData?.filter((z) => z.tense === selectedTense);
      const combinedData = [
        ...filteredRows,
        ...(filteredRow2 || []),
        ...(filtData || []),
        ...(filteredData3 || []),
      ];
      setDataRows(combinedData);
    },
    [dataRows, tempData, matchingData, setIndex, abbs],
  );

  React.useEffect(() => {
    dataRows?.map((item) => {
      if (item?.effective_date_from) {
        setCheckLastDate(item?.effective_date_from);
      }
    });
  }, [dataRows]);
  React.useImperativeHandle(
    ref,
    () => ({
      getData: async () => {
        gridRef.current?.api.stopEditing();
        return getRowData();
      },
      refresh: async () => {
        await gridRef.current?.api.setGridOption("rowData", []);
        setDataRows([]);
      },
      getpopEntryData: async () => {
        return await popupEntryRef?.current?.getData();
      },
    }),
    [gridRef.current, getRowData],
  );

  const onNewClick = () => {
    setShowNew(true);
  };
  // React.useEffect(() => {
  //   if (props?.popentryData?.param) {
  //     if (
  //       dataRows.find(
  //         (x) =>
  //           x.effective_date_to !== null &&
  //           x?.effective_date_from &&
  //           x?.effective_date_from <= new Date()
  //       )
  //     ) {
  //       const newItems = [...dataRows];
  //       const qIndex = dataRows.findIndex((x) => x.effective_date_to !== null);

  //       newItems[qIndex] = {
  //         ...newItems[qIndex],
  //         effective_date_to: props?.popentryData?.param?.effective_date_from
  //           ? new Date(
  //               new Date(
  //                 props?.popentryData?.param?.effective_date_from
  //               )?.setMinutes(
  //                 new Date(
  //                   props?.popentryData?.param?.effective_date_from
  //                 ).getMinutes() - 1
  //               )
  //             )
  //           : "",
  //       };
  //       if (newItems) {
  //         setDataRows(newItems);
  //       }
  //     }
  //   }
  // }, [props?.popentryData?.param, dataRows]);
  // console.log("dataRows--1", dataRows);
  const { updateAgGridContainerHeight } = useAgGridAutoHeight({
    containerRef,
    gridRef,
    minHeight: 100,
    maxHeight: 385,
  });
  const autoSizeColumns = React.useCallback(() => {
    const api = gridRef.current?.api;
    if (!api) return;

    requestAnimationFrame(() => {
      api.autoSizeAllColumns();
      updateAgGridContainerHeight();
    });
  }, [updateAgGridContainerHeight]);

  React.useEffect(() => {
    if (!dataRows?.length) return;

    autoSizeColumns();
  }, [dataRows, autoSizeColumns]);

  React.useEffect(() => {
    if (props?.popentryData?.isValidated === true) {
      setShowNew(false);

      if (
        props?.popentryData?.param?.effective_date_from &&
        props?.popentryData?.param?.effective_date_from <= new Date() &&
        (props?.popentryData?.param?.effective_date_to === null ||
          props?.popentryData?.param?.effective_date_to > new Date())
      ) {
        setDataRows((prev) =>
          prev
            ? ([
                ...prev?.filter(
                  (x) =>
                    x.effective_date_from &&
                    x.effective_date_from <= new Date() &&
                    (x.effective_date_to === null ||
                      x.effective_date_to > new Date()),
                ),
                props?.popentryData?.param,
              ] as IPopupGrid[])
            : ([props?.popentryData?.param] as IPopupGrid[]),
        );
        setIndex(0);
      } else if (
        props?.popentryData?.param?.effective_date_to &&
        props?.popentryData?.param?.effective_date_to < new Date()
      ) {
        setDataRows((prev) =>
          prev
            ? ([
                ...prev.filter(
                  (x) =>
                    x.effective_date_to && x.effective_date_to < new Date(),
                ),
                props?.popentryData?.param,
              ] as IPopupGrid[])
            : ([props?.popentryData?.param] as IPopupGrid[]),
        );
        setIndex(1);
      } else if (
        props?.popentryData?.param?.effective_date_from &&
        props?.popentryData?.param?.effective_date_from > new Date()
      ) {
        setDataRows((prev) =>
          prev
            ? ([
                ...prev.filter(
                  (x) =>
                    x.effective_date_from && x.effective_date_from > new Date(),
                ),
                props?.popentryData?.param,
              ] as IPopupGrid[])
            : ([props?.popentryData?.param] as IPopupGrid[]),
        );
        setIndex(2);
      }
    }
  }, [props?.popentryData?.isValidated, props?.popentryData?.param, gridRef]);
  React.useEffect(() => {
    if (dataRows?.length > 0) {
      setShowNew(false);
      const presentData = dataRows?.filter(
        (y) =>
          y.effective_date_from === null ||
          (y.effective_date_from
            ? (y.effective_date_from <= new Date() &&
                y.effective_date_to === null) ||
              (y.effective_date_to
                ? y.effective_date_from <= new Date() &&
                  y.effective_date_to >= new Date()
                : false)
            : false),
      );
      const pastData = dataRows?.filter(
        (y) => y?.effective_date_to && y?.effective_date_to < new Date(),
      );
      const futureData = dataRows?.filter(
        (y) => y?.effective_date_from && y?.effective_date_from > new Date(),
      );
      if (presentData?.length > 0) {
        setIndex(0);
      } else if (pastData?.length > 0) {
        setIndex(1);
      } else if (futureData?.length > 0) {
        setIndex(2);
      }
    }
  }, [igridData, dataRows, dataRows?.length]);

  React.useEffect(() => {
    if (igridData === null) {
      setShowNew(true);
    } else if (igridData !== null) {
      setShowNew(false);
    }
  }, [igridData]);

  React.useEffect(() => {
    if (props.popentryData === undefined && props.popupReData === undefined) {
      if (index === 0 && popupFacility?.tense_with_data) {
        const presentData = popupFacility?.tense_with_data.filter(
          (x) => x.tense === "PRESENT",
        );
        setDataRows(presentData);
      } else if (index === 1 && popupFacility?.tense_with_data) {
        const pastData = popupFacility?.tense_with_data.filter(
          (x) => x.tense === "PAST",
        );
        setDataRows(pastData);
      } else if (index === 2 && popupFacility?.tense_with_data) {
        const futureData = popupFacility?.tense_with_data.filter(
          (x) => x.tense === "FUTURE",
        );
        setDataRows(futureData);
      }
    }
    if (popupFacility?.tense_with_data) {
      const presentData = popupFacility?.tense_with_data.filter(
        (x) => x.tense === "PRESENT",
      );
      const pastData = popupFacility?.tense_with_data.filter(
        (x) => x.tense === "PAST",
      );
      const futureData = popupFacility?.tense_with_data.filter(
        (x) => x.tense === "FUTURE",
      );
      if (presentData.length > 0) {
        setIndex(0);
        setDataRows(presentData);
      } else if (pastData.length > 0) {
        setIndex(1);
        setDataRows(pastData);
      } else if (futureData.length > 0) {
        setIndex(2);
        setDataRows(futureData);
      }
    }
  }, [popupFacility?.tense_with_data, matchingData, props.popupReData]);

  const nRef = React.useRef<null>(null);
  return (
    <React.Fragment>
      {props.tab_setup_price_templete_details?.tab_visibility && (
        <Grid xs={12} sm={12} md={12}>
          <Bms_price_set_up_header_segment
            ref={nRef}
            popupFacility={popupFacility}
            tab_setup_templete_details={props.tab_setup_price_templete_details}
            popFacilityError={popFacilityError}
            isPopuploading={isPopuploading}
          ></Bms_price_set_up_header_segment>
        </Grid>
      )}
      <Grid sm={12} md={12}>
        <LayoutSet1
          toolbar={
            <Button
              startDecorator={<AddIcon />}
              variant="soft"
              onClick={() => onNewClick()}
            >
              New
            </Button>
          }
        >
          {showNew && (
            <Bms_price_set_up_new_entry_sgm
              ref={popupEntryRef}
              UomData={UomData}
              overWriteList={overWriteList}
              popupFacility={popupFacility}
              popupApi={props?.popupApi}
              tab_setup_entry_form_details={props.tab_setup_entry_form_details}
            />
          )}
          {showNew === false && (
            <Grid>
              <Tabs
                variant="outlined"
                aria-label="Pricing plan"
                value={index}
                defaultValue={0}
                onChange={tenseFilter}
              >
                <TabList disableUnderline tabFlex={1}>
                  {columns?.btn_current?.column_visibility && (
                    <Tab
                      disableIndicator
                      variant="soft"
                      value={0}
                      sx={{
                        flexGrow: 1,
                        order: columns?.btn_current?.column_sequence_no,
                      }}
                    >
                      {columns?.btn_current?.column_display_name_1}
                    </Tab>
                  )}

                  {columns?.btn_past?.column_visibility && (
                    <Tab
                      disableIndicator
                      variant="soft"
                      value={1}
                      sx={{
                        flexGrow: 1,
                        order: columns?.btn_past?.column_sequence_no,
                      }}
                    >
                      {columns?.btn_past?.column_display_name_1}
                    </Tab>
                  )}
                  {columns?.btn_future?.column_visibility && (
                    <Tab
                      disableIndicator
                      variant="soft"
                      value={2}
                      sx={{
                        flexGrow: 1,
                        order: columns?.btn_future?.column_sequence_no,
                      }}
                    >
                      {columns?.btn_future?.column_display_name_1}
                    </Tab>
                  )}
                </TabList>

                <Box sx={containerStyle} className={"ag-theme-balham"}>
                  <Box sx={gridStyle}>
                    <AgGridReact
                      rowData={dataRows === null ? null : dataRows}
                      ref={gridRef}
                      columnDefs={columnDefs}
                      defaultColDef={defaultColDef}
                      rowBuffer={5}
                      debounceVerticalScrollbar={true}
                      gridOptions={{
                        theme: agGridThemeAT,
                      }}
                      rowSelection={"multiple"}
                      // getRowId={getRowId}
                      singleClickEdit
                      // rowMultiSelectWithClick={true}
                      onCellValueChanged={onCellValueChanged}
                      onFirstDataRendered={onCellValueChanged}
                      onCellEditingStopped={oncellEditingStopped}
                      onCellClicked={onCellClick}
                    />
                  </Box>
                </Box>
                {/* </TabPanel> */}
              </Tabs>
            </Grid>
          )}
        </LayoutSet1>
      </Grid>
    </React.Fragment>
  );
};
export default React.memo(Bms_price_set_up_segment);
Bms_price_set_up_segment.displayName = "Bms_price_set_up_segment";
