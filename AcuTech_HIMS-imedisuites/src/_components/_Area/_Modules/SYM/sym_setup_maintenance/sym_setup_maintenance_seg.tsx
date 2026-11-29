"use client";
import * as React from "react";
import { FieldErrors, FormProvider, useForm } from "react-hook-form";
import { v4 as uuidv4 } from "uuid";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { ColDef, ICellRendererParams } from "ag-grid-community";
import { Box, Button, Grid, Option, Stack, Typography,Dropdown,
  Menu,
  MenuButton,
  MenuItem,
  ButtonGroup, 
  Modal,
  ModalDialog,
  DialogTitle,
  Divider,
  ModalClose} from "@mui/joy";
import { AgGridReact } from "ag-grid-react";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";
import { useQuery } from "@tanstack/react-query";
import SearchIcon from "@mui/icons-material/Search";
import { GetBillDetailsForReturnRequisitionEP } from "@acutech_WEP_FORMS/HCS/hcs_requisition_headersWEB/hcs_requisition_headersWEB";
import InputAG, {
  enumAGFieldTypes,
} from "@acutech_lib/CustomAgGridElements/InputAG";
import { iconSize_13px, iconSize_15px } from "@acutech_appearance/iconSize";
import TextAreaCellRender from "@acutech_lib/CustomAgGridElements/TextAreaCellRender";
import { toast } from "react-toastify";
import { Any } from "@react-spring/web";

import { SxProps } from "@mui/material";
import {
  GlobalDateTimeFormat,
  isParseDateFormatter,
} from "@acutech_utils/appConstants";
import {
  containerSpacing2CSS,
  CSSToolbarTextStyleTitle1,
} from "@acutech_appearance/customStyle";
import SelectRF from "@acutech_lib/SelectRF";
import InputRF from "@acutech_lib/InputRF";
import debounce from "lodash/debounce";
import { IPatientReqDetailsTabDetails } from "@acutech_modules/HCS/hcs_requisition_internal/Ihcs_requisition_internal_section";
const columnPaddding = { paddingLeft: 4, paddingRight: 4 };
const CustomHeader = (props: { displayName: string }) => {
  return (
    <div style={{ paddingLeft: "4px", paddingRight: "4px", margin: "0px" }}>
      {props?.displayName}
    </div>
  );
};
interface IDefaultValue {
  ddl_primary_consultant_department_id?: number;
  ddl_primary_consultant_id?: number;
  ddl_order_by?: string;
  txt_search: string;
}
const intialValue: IDefaultValue = {
  ddl_primary_consultant_department_id: 0,
  ddl_primary_consultant_id: 0,
  ddl_order_by: "",
  txt_search: "",
};

const TextBoxRenderer = (props: any) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    props.setValue(e.target.value);
  };

  return (
    <input
      type="text"
      min={0}
      value={props.value ?? ""}
      onChange={handleChange}
      className="ag-input-field-input ag-text-field-input"
      style={{ width: "100%" }}
    />
  );
};

// const NumberInputRenderer = (props: any) => {
//   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {

//     props.setValue(e.target.value);
//   };

//   return (
//     <input
//       type="number"
//       value={props.value ?? ""}
//       onChange={handleChange}
//       className="ag-input-field-input ag-text-field-input"
//       style={{ width: "100%" }}
//     />
//   );
// };

import ArrowDropDown from "@mui/icons-material/ArrowDropDown";


interface Props {
  params: ICellRendererParams;
openInIframe: (url: string, params: ICellRendererParams) => void;

}

const ActionSplitButtonJoy: React.FC<Props> = ({ params, openInIframe }) => {
  const url = params?.data?.web_page_url;

  console.log("url",url)
   const handleOpenNewTab = () => {
    debugger
    if (!url) {
      console.log("web_page_url is missing", params.data);
      return;
    }
    window.open("../"+url, "_blank");
  //window.open("../" + url, "_self");
  };

   const handleSameTab = () => {
    debugger
    if (!url) {
      console.log("web_page_url is missing", params.data);
      return;
    }
  //  window.open("../"+url, "_blank");
  window.open("../" + url, "_self");
  };

  return (
    <ButtonGroup size="sm" variant="soft">
      <Button
        onClick={handleSameTab}
      >
        Open
      </Button>

      <Dropdown>
        <MenuButton>
          <ArrowDropDown />
        </MenuButton>

       <Menu placement="bottom-end">
 <MenuItem onClick={() => openInIframe(url, params)}>
  Open in popup
</MenuItem>

 <MenuItem onClick={() => handleOpenNewTab()}>
  Open in new 
</MenuItem>

</Menu>

      </Dropdown>
    </ButtonGroup>
  );
};




const NumberInputRenderer = (props: any) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;

    // Allow only digits (0-9)
    if (/^\d*$/.test(val)) {
      props.setValue(val);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (
      !(
        (e.key >= "0" && e.key <= "9") || // digits
        ["Backspace", "ArrowLeft", "ArrowRight", "Delete", "Tab"].includes(
          e.key
        )
      )
    ) {
      e.preventDefault();
    }
  };

  return (
    <input
      type="number" // type=text prevents decimal/negative input
      value={props.value ?? ""}
      onChange={handleChange}
      onKeyDown={handleKeyDown}
      className="ag-input-field-input ag-text-field-input"
      style={{ width: "100%", textAlign: "left" }}
    />
  );
};

interface Iprops {
  patient_encounter_id?: number;
  billDetailsList?: any;
  tab_medicine_requisition?: IPatientReqDetailsTabDetails | undefined;
  handleOnClickOrderBy: (order_by: string) => void;
  handleOnClickSearch: (searchKey: string) => void;
  isBillDetailsLoading: boolean;
}
const Sym_setup_maintenance_seg = ({
  ref,
  ...props
}: Iprops & {
  ref: React.RefObject<unknown>;
}) => {
  const tab_medicine_requisitions = props?.tab_medicine_requisition;
  const column = props?.tab_medicine_requisition?.columns;
  const formMethods = useForm<IDefaultValue>({
    mode: "onBlur",
    defaultValues: intialValue,
  });
  const gridRef = React.useRef<AgGridReact>(null);
  const gridApiRef = React.useRef<any>(null);
  const gridColumnApiRef = React.useRef<any>(null);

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

  const searchValue = watch("txt_search");

  React.useImperativeHandle(
    ref,
    () => ({
      getPrimaryData: async () => {
        let isValidated = true;
        let params: IDefaultValue = intialValue;
        await handleSubmit(
          (param: IDefaultValue) => {
            // params = param
            params = { ...param };
          },
          (param: FieldErrors<IDefaultValue>) => {
            isValidated = false;
            const fieldError = (Object.keys(
              param
            )[0] as unknown) as IDefaultValue;
            const eProperty = (fieldError as unknown) as keyof FieldErrors<
              IDefaultValue
            >;
            toast.error(param[eProperty]?.message);
          }
        )();
        return { isValidated, params };
      },
      async getData() {
        const selectedNodes = await gridRef?.current?.api;
        gridRef.current?.api.stopEditing();
        const allRows: any[] = [];
        gridRef.current?.api?.forEachNode((node) => {
          const data = node.data;
          if (
            data?.return_qty !== "" &&
            data?.return_qty !== null &&
            Number(data?.return_qty) !== 0
          ) {
            allRows.push(data);
          }
        });
        console.log("selectedData", selectedNodes);

        console.log("selectedData1", allRows);
        return allRows;
      },
      async clearAll() {
        setRowData([]);
        return rowData;
      },
    }),
    [gridRef]
  );

  const onGridReady = (params: any) => {
    gridApiRef.current = params.api;
    gridColumnApiRef.current = params.columnApi;
  };

  const [rowData, setRowData] = React.useState<any[]>([]);

  const gridStyle = React.useMemo(
    () => ({ height: "60vh", width: "100%" }),
    []
  );
  const itemDetails = (props: ICellRendererParams) => (
    <Box
      sx={{
        display: "flex",
        justifyContent: "start",
        marginTop: "2px",
      }}
      px={1}
    >
      <Stack
        display="flex"
        pl={0.5}
        alignItems="flex-start"
        spacing={0.5}
        sx={{
          justifyContent: "left",
          "& .MuiTypography-root": {
            textAlign: "left !important",
          },
        }}
      >
        <Typography
          sx={{
            fontSize: { xs: "0.715rem", sm: "0.715rem" },
            fontWeight: "bold",
            whiteSpace: "break-spaces",
            textAlign: "left !important",
          }}
          lineHeight={1}
        >
          {props?.data?.item_code} {props?.data?.item_name}
        </Typography>

        {/* <Box lineHeight={0.5}>
          <Typography
            lineHeight={0.5}
            level="title-md"
            sx={{ fontSize: { xs: "0.685rem", sm: "0.685rem" } }}
          >
            {props?.data?.department_name}
          </Typography>
        </Box> */}
      </Stack>
    </Box>
  );
  const commonStyle: SxProps = {
    fontSize: "11px",
    fontWeight: "bold",
  };

  const billDetails = (props: ICellRendererParams) => (
    <Box
      sx={{
        display: "flex",
        justifyContent: "start",
        marginTop: "4px",
      }}
      px={1}
    >
      {/* <Avatar
        sx={{
          background: "#556cd6 ",
          width: 22,
          height: 22,
          mt: "2px",
          fontSize: "0.9rem",
          padding: "5px",
          color: "white",
        }}
      >
        {props?.data?.doctor_details?.avtar ?? ""}
      </Avatar> */}
      <Stack
        display="flex"
        pl={0.5}
        alignItems="flex-start"
        spacing={0.5}
        sx={{
          justifyContent: "center",
        }}
      >
        <Box lineHeight={0.5}>
          <Typography
            lineHeight={0.5}
            //  level="title-md"
            sx={{
              fontSize: { xs: "0.715rem", sm: "0.715rem", fontWeight: "bold" },
            }}
          >
            {props?.data?.billing_date ??
              isParseDateFormatter(
                props.data.billing_date,
                GlobalDateTimeFormat()
              )}
          </Typography>
        </Box>
        <Typography
          sx={{
            fontSize: { xs: "0.715rem", sm: "0.715rem" },
          }}
          lineHeight={1}
        >
          {props?.data?.temp_bill_no}
        </Typography>
      </Stack>
    </Box>
  );

  const quantityDetails = (props: ICellRendererParams) => (
    <Box
      sx={{
        display: "flex",
        justifyContent: "end",
        marginTop: "4px",
      }}
      px={1}
    >
      <Stack
        display="flex"
        pl={0.5}
        alignItems="flex-start"
        spacing={0.5}
        sx={{
          justifyContent: "center",
        }}
      >
        <Box lineHeight={0.5}>
          <Typography
            lineHeight={0.5}
            // level="title-md"
            sx={{
              fontSize: { xs: "0.715rem", sm: "0.715rem", fontWeight: "bold" },
            }}
          >
            {Number(props?.data?.quantity).toFixed(2)}
          </Typography>
        </Box>
        <Typography
          sx={{
            fontSize: { xs: "0.715rem", sm: "0.715rem" },
            display: "flex",
            justifyContent: "end",
          }}
          lineHeight={1}
        >
          {props?.data?.uom}
        </Typography>
      </Stack>
    </Box>
  );

  const expBatchDetails = (props: ICellRendererParams) => (
    <Box
      sx={{
        display: "flex",
        justifyContent: "start",
        marginTop: "4px",
      }}
      px={1}
    >
      <Stack
        display="flex"
        pl={0.5}
        alignItems="flex-start"
        spacing={0.5}
        sx={{
          justifyContent: "center",
        }}
      >
        <Box lineHeight={0.5}>
          <Typography
            lineHeight={0.5}
            //level="title-md"
            sx={{
              fontSize: { xs: "0.715rem", sm: "0.715rem", fontWeight: "bold" },
            }}
          >
            {props?.data?.exp_date_show}
          </Typography>
        </Box>
        <Typography
          sx={{
            fontSize: { xs: "0.715rem", sm: "0.715rem" },
          }}
          lineHeight={1}
        >
          {props?.data?.batch_number}
        </Typography>
      </Stack>
    </Box>
  );
  const [iframeOpen, setIframeOpen] = React.useState(false);
const [iframeUrl, setIframeUrl] = React.useState<string>("");
const [iframeName, setIframeName] = React.useState<string>("");



  const gettooglelist = React.useMemo(() => {
    const fValue = tab_medicine_requisitions?.tab_filter_values;
    const filterOption: [{ value: string; code: string }] =
      fValue && fValue !== "" ? JSON.parse(fValue) : undefined;
    return filterOption;
  }, [tab_medicine_requisitions, tab_medicine_requisitions?.tab_filter_values]);

  console.log("gettooglelist121", gettooglelist);
  const [columnDefs, setColumnDefs] = React.useState<ColDef[]>([
    {
      headerName: column?.lbl_sl_number?.column_display_name_1,
      field: "sl_no",
      maxWidth: 65,
      headerComponentParams: { style: columnPaddding },
      valueGetter: (params: any) => params.node.rowIndex + 1,
      cellStyle: { ...columnPaddding, textAlign: "center" },
      headerComponent: CustomHeader,
      //pinned: true,
    },
    {
      headerName: "Web Page Name",
      field: "web_page_name",
      width: 600,
    //     cellStyle: {
    //     textAlign: "center",
    //   },
    },
{
  headerName: "Action",
  field: "action",
  width: 150,
  cellEditorParams: { children: [] },
cellRenderer: (params: ICellRendererParams) => {
  return (
    <ActionSplitButtonJoy
      params={params}
      openInIframe={(p) => {
        

        setIframeUrl( "../" + params?.data?.web_page_url);
        setIframeName(params?.data?.web_page_name)
        setIframeOpen(true);
      }}
    />
  );
}

}



 



  ]);

 
  const handleOnSearchClick = () => {
    const value = (getValues("txt_search") ?? "").toString().trim();
    const api = gridApiRef.current ?? gridRef.current?.api;
    if (api && typeof api.setQuickFilter === "function") {
      api.setQuickFilter(value);
      return;
    }

    const tryGetFilterInstance = () => {
      if (!api) return null;
      if (typeof api.getFilterInstance === "function")
        return api.getFilterInstance("web_page_name");
      if (typeof api.getColumnFilterInstance === "function")
        return api.getColumnFilterInstance("web_page_name");
      const colApi =
        gridColumnApiRef.current ??
        (typeof api.getColumnApi === "function" ? api.getColumnApi() : null);
      if (colApi && typeof colApi.getFilterInstance === "function")
        return colApi.getFilterInstance("web_page_name");
      return null;
    };

    const filterInstance = tryGetFilterInstance();
    if (filterInstance && typeof filterInstance.setModel === "function") {
      filterInstance.setModel(
        value ? { type: "contains", filter: value } : null
      );
      if (typeof api.onFilterChanged === "function") api.onFilterChanged();
      return;
    }

    const source = props?.billDetailsList?.data ?? [];
    if (!value) {
      setRowData(source);
      return;
    }
    const lower = value.toLowerCase();
    const filtered = source.filter((r: any) => {
      const text = `${r.web_page_name ?? ""}`.toLowerCase();
      return text.includes(lower);
    });
    setRowData(filtered);
  };

  const order_by = watch("ddl_order_by");

  React.useEffect(() => {
    const api = gridApiRef.current ?? gridRef.current?.api;
    const colApi =
      gridColumnApiRef.current ??
      (api && typeof api.getColumnApi === "function"
        ? api.getColumnApi()
        : null);

    const applySortUsingApi = (colId: string | null) => {
      if (!api && !colApi) return;

      // 1) Try grid API setSortModel
      if (api && typeof api.setSortModel === "function") {
        if (!colId) {
          api.setSortModel([]);
        } else {
          api.setSortModel([{ colId, sort: "asc" }]);
        }
        return;
      }

      // 2) Try columnApi.applyColumnState (works when setSortModel not available)
      if (colApi && typeof colApi.applyColumnState === "function") {
        if (!colId) {
          // clear sorting
          colApi.applyColumnState({ state: [], applyOrder: false });
        } else {
          colApi.applyColumnState({
            state: [{ colId, sort: "asc" }],
            applyOrder: false,
          });
        }
        return;
      }

      // 3) Fallback: client-side sort of the source data and setRowData
      const source = props?.billDetailsList?.data ?? [];
      if (!colId) {
        setRowData(source);
        return;
      }

      const sorted = [...source].sort((a: any, b: any) => {
        const A = a[colId];
        const B = b[colId];

        if (colId === "billing_date") {
          // try parse dates robustly; fall back to string compare
          const da = new Date(A);
          const db = new Date(B);
          if (!isNaN(da.getTime()) && !isNaN(db.getTime())) {
            return da.getTime() - db.getTime();
          }
          return String(A ?? "").localeCompare(String(B ?? ""));
        }

        // default: numeric-aware string compare
        return String(A ?? "").localeCompare(String(B ?? ""), undefined, {
          numeric: true,
        });
      });
      setRowData(sorted);
    };

    if (order_by === "billing_date") {
      applySortUsingApi("billing_date");
    } else if (order_by === "temp_bill_no") {
      applySortUsingApi("temp_bill_no");
    } else {
      applySortUsingApi(null);
    }
    // Re-run when order_by or data source changes
  }, [order_by, props?.billDetailsList?.data]);

  React.useEffect(() => {
    setRowData(props?.billDetailsList?.data ?? []);
  }, [props?.billDetailsList?.data]);
  console.log("rowData", rowData);

  const debouncedSearch = React.useMemo(
    () =>
      debounce(() => {
        handleOnSearchClick();
      }, 150),
    [gridApiRef, gridColumnApiRef, props?.billDetailsList?.data]
  );

  React.useEffect(() => {
    debouncedSearch();
    return debouncedSearch.cancel;
  }, [searchValue, debouncedSearch]);

  return (
    <FormProvider {...formMethods}>
      <LayoutSet1
        title={"Web Page List"}
        toolbar={
          <Stack direction={"row"} spacing={1}>
            <Stack
              direction={"row"}
              spacing={0.5}
              sx={{ display: "inline-flex" }}
            >
              <InputRF
                name="txt_search"
                sx={{ marginTop: -17 }}
                label={null}
                placeholder="Filter"
              />

              {/* <Button
                onClick={handleOnSearchClick}
                variant="soft"
                color="warning"
                loading={props?.isBillDetailsLoading}
                sx={{
                  flexGrow: 1,
                  fontSize: "11px",
                  minHeight: "0px",
                  height: "25px",
                  alignSelf: "center",
                }}
                startDecorator={<SearchIcon sx={{ ...iconSize_13px }} />}
              ></Button> */}
            </Stack>
         
          </Stack>
        }
        // toolbar={
        //   <Grid container sx={containerSpacing2CSS}>
        //     <Grid xs={12} sm={12} md={12} lg={12}>
        //       <SelectRF
        //         name="ddl_order_by"
        //         // label={tab_medicine_requisitions?.tab_display_name_2}
        //       >
        //         {gettooglelist?.map((x: { value: string; code: string }) => (
        //           <Option key={x.code} value={x.code}>
        //             {x.value}
        //           </Option>
        //         ))}
        //       </SelectRF>
        //     </Grid>
        //   </Grid>
        // }
      >
        <Box
          className="ag-theme-balham"
          sx={{
            height: "calc(100vh - 230px )",
            "--ag-cell-horizontal-padding": 0,
          }}
        >
          <AgGridReact
            ref={gridRef}
            rowData={rowData}
            columnDefs={columnDefs}
            loading={props?.isBillDetailsLoading}
            defaultColDef={{
           //   filter: true,
                resizable: true,
              wrapHeaderText: true,
              autoHeaderHeight: true,
            }}
           gridOptions={{
                        theme: agGridThemeAT,
                        rowSelection: "single",
                      }}
            onGridReady={onGridReady}
          />
        </Box>
      </LayoutSet1>
      {/* {iframeOpen && (
  <Box
    sx={{
      position: "fixed",
      top: 0,
      left: 0,
      width: "100vw",
      height: "100vh",
      backgroundColor: "rgba(0,0,0,0.5)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      zIndex: 1300,
    }}
  >
    <Box
      sx={{
        width: "90%",
        height: "90%",
        backgroundColor: "#fff",
        borderRadius: "8px",
        overflow: "hidden",
        position: "relative",
      }}
    >
      <Button
        size="sm"
        variant="soft"
        color="danger"
        sx={{
          position: "absolute",
          top: 8,
          right: 8,
          zIndex: 10,
        }}
        onClick={() => setIframeOpen(false)}
      >
        Close
      </Button>

      <iframe
        src={iframeUrl}
        width="100%"
        height="100%"
        style={{ border: "none" }}
        title="Web Page Popup"
      />
    </Box>
  </Box>
)} */}

<Modal
  open={iframeOpen}
  onClose={() => setIframeOpen(false)}
  sx={{ zIndex: 2000 }}
>
  <ModalDialog
    layout="fullscreen"
    sx={{
      padding: 0,
      backgroundColor: "#fff",
    }}
  >
    <ModalClose />
       <DialogTitle sx={{ color: "#20a6bb", padding: "5px" }}>
             {iframeName}
            </DialogTitle>
            <Divider />

    <iframe
      src={iframeUrl+"?Glayout=IFRAME"}
      width="100%"
      height="100%"
      style={{ border: "none" }}
      title="Web Page Popup"
    
    />
  
  </ModalDialog>
</Modal>
    </FormProvider>
  );
};

export default React.memo(Sym_setup_maintenance_seg);
Sym_setup_maintenance_seg.displayName =
  "Sym_setup_maintenance_seg";
