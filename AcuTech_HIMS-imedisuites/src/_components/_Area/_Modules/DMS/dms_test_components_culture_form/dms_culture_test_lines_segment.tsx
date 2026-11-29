
import * as React from 'react'
import SelectAG from "@acutech_lib/CustomAgGridElements/SelectAG";
import SelectAGCellRender from "@acutech_lib/CustomAgGridElements/SelectAGCellRender";
import { ColDef, GetRowIdFunc, GetRowIdParams } from "ag-grid-community";
import { AgGridReact } from "ag-grid-react";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { Stack } from "@mui/joy";
import SwitchAG from "@acutech_lib/CustomAgGridElements/SwitchAG";
import { useForm } from "react-hook-form";
import InputAG, { enumAGFieldTypes } from "@acutech_lib/CustomAgGridElements/InputAG";
import SwitchRender from "@acutech_lib/CustomAgGridElements/SwitchRender";
import TextAreaCellRender from "@acutech_lib/CustomAgGridElements/TextAreaCellRender";
import { useQuery } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { ICultureFormTabDetails, ICultureLine, IDataCultureLine, IItem } from "./IDms_test_components_culture_section";
import { v4 as uuidv4 } from "uuid";
import { GetCultureTestLinesEP } from "@acutech_WEP_MASTER/DMS/dms_culture_test_linesWEB/dms_culture_test_linesWEB";
import { GetAntibioticMedicinesEP } from '@acutech_WEP_GLOBAL/DMS/dms_antibiotic_medicine_listWEB/dms_antibiotic_listWEB';
import { GetCultureStrainEP } from '@acutech_WEP_GLOBAL/DMS/dms_culture_strainsWEB/dms_culture_strainsWEB';
import ClickAwayListener from 'react-click-away-listener';
import { useComponentMasterSection } from '../dms_component_master/dms_component_master_store';
import useMediaQuery from '@mui/material/useMediaQuery';
interface IProps {
  tabIndex?: number,
  tab_culture_test_line?: ICultureFormTabDetails;
  culture_test_header_id?: number | null;
}
const Dms_culture_test_lines_segment = (
  {
    ref,
    ...props
  }: IProps & {
    ref: React.RefObject<unknown>;
  }
) => {
  const matches = useMediaQuery('(max-width:600px)');
  console.log("match",matches)
  const componentMasterStore = useComponentMasterSection();
  const getCultureTestByIndex = React.useMemo(
    () => componentMasterStore?.getCultureTest()[Number(props?.tabIndex)],
    [componentMasterStore?.getCultureTest, props?.tabIndex])
  const columns = props?.tab_culture_test_line?.columns;

  const [componentProperties, setComponentProperty] = React.useState({
    isAPIsLoaded: false,
  });
  const [rowData, setRowData] = React.useState<IDataCultureLine[]>([]);


  const { data: medicine, isLoading } = useQuery({
    queryKey: ["medicineKey"],
    queryFn: async () => {
      return await GetAntibioticMedicinesEP(true)
    }
  });
  const { data: strain } = useQuery({
    queryKey: ["gramStrainQueryKey"],
    queryFn: async () => {
      return await GetCultureStrainEP(true)
    }
  });

  React.useEffect(() => {
    const init = async () => {
      setComponentProperty({
        isAPIsLoaded: true,
      });
    };

    let timerOut = setTimeout(() => {
      init();
    }, 150);
    return () => {
      clearTimeout(timerOut);
    };

  }, [isLoading]);




  const { data: DataCultureLine } = useQuery({
    queryKey: ["linesKey", props?.culture_test_header_id],
    queryFn: async () => {
      return await GetCultureTestLinesEP(Number(props?.culture_test_header_id))
    }
  });

  
 

  console.log("data.....",getCultureTestByIndex?.json_culture_test_lines)

  const gridData= getCultureTestByIndex?.json_culture_test_lines?.map((p)=>{return (
   Object.fromEntries(
      Object.entries(p)
    ) as unknown) as IDataCultureLine
  });
  React.useEffect(()=>{
    let maxSequenceNo = Math.max(
      ...(gridData?.map((item: IItem) => item.sequence_no).filter((sequence_no) => sequence_no != null) as [] || [0])
    );
    
    if (maxSequenceNo === -Infinity) {
      maxSequenceNo = 0;
    }
    let defaultData: IDataCultureLine = {
      culture_test_line_id: uuidv4(),
      sequence_no:(maxSequenceNo)!==Infinity?maxSequenceNo +1:1,
      gram_strain_id: null,
      anti_medicine_list_id: null,
      status: true,
      anti_medicine_list_name: ""
    };
    if(gridData){
      setRowData([...gridData,defaultData])
    }else{
     
            setRowData([defaultData])
     
    }
  },[props.tabIndex])


  const formMethods = useForm({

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

  React.useEffect(() => {
    if (Number(props?.culture_test_header_id) > 0) {
      setValue('culture_test_header_id', props?.culture_test_header_id)
    }
  }, [props?.culture_test_header_id])

  React.useEffect(() => {

    setColumnDefs((prev) => {

      prev[1].cellEditorParams.children = strain?.data ? strain?.data : [];
      prev[2].cellEditorParams.children = medicine?.data ? medicine?.data : [];


      return prev;
    });
    setColumnDefs((prev) => [...prev]);

  }, [strain?.data, medicine?.data]);


  const [columnDefs, setColumnDefs] = React.useState<ColDef[]>([
    {
      headerName: columns?.lbl_sequence?.column_display_name_1,

      field: 'sequence_no',
      editable: true,
      maxWidth: matches?87:189,
      cellEditor: InputAG,
      cellRenderer: TextAreaCellRender,
      cellRendererParams: {
        default_value: 'sequence_no',
        fieldType: enumAGFieldTypes.NUMBER,

      },

    },
    {
      headerName: columns?.lbl_gram_strain?.column_display_name_1,
      field: "gram_strain_id",
      cellStyle: { textAlign: 'center' },
      cellEditor: SelectAG,
      maxWidth:matches?90: 230,
      cellRenderer: SelectAGCellRender,
      cellEditorPopup: true,
      editable: true,
      cellEditorParams: { children: [] },
      cellRendererParams: {
        labelSelector: "strain_name",
        valueSelector: "strain_id",
        default_value: "gram_strain_id"
      },
      onCellValueChanged: (evt) => {


        if (evt.node && evt.node.lastChild === true) {

          let maximumSequenceNo = 0;
          evt.api.forEachNode((rowNode, index) => {

            if (rowNode?.data?.sequence_no && Number(rowNode?.data?.sequence_no) > maximumSequenceNo) {
              maximumSequenceNo = rowNode?.data?.sequence_no
            }
          });

          gridRef.current!.api!.applyTransaction({
            add: [{
              culture_test_line_id: uuidv4(),
              anti_medicine_list_id: 0,
              gram_strain_id: null,
              sequence_no: (maximumSequenceNo + 1),

              strain_id: null,
              anti_medicine_list_name: "",
              status: false
            }],
          });
        }
      },
    },

    {
      headerName: columns?.lbl_antibiotic?.column_display_name_1,
      field: "anti_medicine_list_id",
      cellStyle: { textAlign: 'center' },
      cellEditor: SelectAG,
      cellRenderer: SelectAGCellRender,
      maxWidth:matches?90: 430,
      cellEditorPopup: true,
      editable: true,
      cellEditorParams: { children: [] },

      onCellValueChanged: (evt) => {
        if (evt.node && evt.node.lastChild === true) {

          let maximumSequenceNo = 0;
          evt.api.forEachNode((rowNode, index) => {

            if (rowNode?.data?.sequence_no && Number(rowNode?.data?.sequence_no) > maximumSequenceNo) {
              maximumSequenceNo = rowNode?.data?.sequence_no
            }
          });

          gridRef.current!.api!.applyTransaction({
            add: [{
              culture_test_line_id: uuidv4(),
              anti_medicine_list_id: null,
              gram_strain_id: null,
              sequence_no: (maximumSequenceNo + 1),
              strain_id: null,
              anti_medicine_list_name: "",
              status: false
            }],
          });
        }
      },

      cellRendererParams: {
        labelSelector: "anti_medicine_list_name",
        valueSelector: "anti_medicine_list_id",
        default_value: "anti_medicine_list_id",
        selectedDataLabel: "anti_medicine_list_name",
        selectDataOnLabel: "anti_medicine_list_name",
      }
    },
    {
      headerName: columns?.lbl_status?.column_display_name_1,
      field: "status",
      maxWidth:matches?80: 294,
      cellEditor: SwitchAG,
      cellRenderer: SwitchRender,
      cellStyle: {
        paddingLeft: "2px"
      },
      cellRendererParams: {
        default_value: "status",
        Children: []

      },

      editable: true
    }
  ])
  const gridRef = React.useRef<AgGridReact<ICultureLine>>(null);

  const validate = (node: ICultureLine, usedSequenceNumbers: number[]) => {
    let valid = true;

    if (
      (node.anti_medicine_list_id !== null && node.anti_medicine_list_id !== undefined && node.anti_medicine_list_id !== 0) ||
      (node.gram_strain_id !== null && node.gram_strain_id !== undefined && node.gram_strain_id !== 0)
    ) {
      if (Number(node.sequence_no) < 1) {
        valid = false;
        toast.error("Invalid sequence number.");
        return valid;
      }

      if (usedSequenceNumbers.includes(Number(node.sequence_no))) {
        valid = false;
        toast.error(`Sequence number ${node.sequence_no} already exists.`);
        return valid;
      }

      if (node.gram_strain_id === null && node.anti_medicine_list_id === null) {
        valid = false;
        toast.error("Gram strain and antibiotic both are empty. Please choose any one or both.");
        return valid;
      }

      usedSequenceNumbers.push(Number(node.sequence_no));
    }

    return valid;
  };

  const submit = () => {
    let isValidated = true;
    let vAntiBioticList: ICultureLine[] = [];
    let usedSequenceNumbers: number[] = [];

    gridRef.current?.api.forEachNode((rowNode, index) => {
      if (rowNode?.data) {


        if (validate(rowNode.data, usedSequenceNumbers)) {
          vAntiBioticList.push(rowNode.data);
        } else {
          isValidated = false;
          return;
        }
      } else {
        isValidated = false;
        return;
      }
    });

    return {
      isValidated,
      vAntiBioticList
    };
  };

  React.useImperativeHandle(
    ref,
    () => ({
      async getData() {
        return await submit()
      },
      clearAll: () => {

        const defaultData = {
          culture_test_line_id: uuidv4(),
          sequence_no: 1,
          gram_strain_id: null,
          anti_medicine_list_id: 0,
          status: false,
        };
        gridRef.current?.api.setGridOption("rowData", [defaultData]);
        gridRef.current?.api.hideOverlay();
      }
    }),
    [rowData, gridRef]
  )

  const oncellvaluechanged = () => {

    submit();

  }

  const getRowId = React.useMemo<GetRowIdFunc>(() => {
    return (params: GetRowIdParams) => {

      return `${params.data.culture_test_line_id}`;
    };
  }, []);

  const handlOnclickAway = () => {
    React.startTransition(async () => {
      let culture_test_lines_data = await submit();

    });
  }
  console.log("handle...", getCultureTestByIndex);
  return (
    <React.Fragment>

      <ClickAwayListener onClickAway={() => handlOnclickAway()}>
        <Stack className="ag-theme-balham"
          sx={{ width: "100%", height: "calc(100vh - 305px )" }}>

          <AgGridReact
            rowData={rowData}
            columnDefs={columnDefs}
            reactiveCustomComponents
            singleClickEdit
            defaultColDef={{
              cellStyle: () => ({
                display: "flex",
                alignItems: "center",
              }),
            }}
            getRowId={getRowId}
            ref={gridRef}
            suppressRowClickSelection={true}
            onCellValueChanged={oncellvaluechanged}
          />
        </Stack>
      </ClickAwayListener>
      {/* </LayoutSet1> */}
    </React.Fragment>
  )
}


export default React.memo(Dms_culture_test_lines_segment);

Dms_culture_test_lines_segment.displayName = " Dms_culture_test_lines_segment";
















