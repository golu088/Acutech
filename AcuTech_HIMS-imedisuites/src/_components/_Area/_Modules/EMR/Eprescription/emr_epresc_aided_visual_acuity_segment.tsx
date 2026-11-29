/*
 * @Author: Pradum Kumar
 * @Date: 2024-06-16 17:12:05
 * @Last Modified by:   Pradum Kumar
 * @Last Modified time: 2024-06-16 17:12:05
 */

import * as React from "react";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import { Box } from "@mui/joy";
import { GetQuickCodesEP } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/sym_quick_codesWEB";
import { useQueries } from "@tanstack/react-query";
import { IQuickCode } from "@acutech_WEP_GLOBAL/SYM/sym_quick_codesWEB/Isym_quick_codesWEB";
import { AgGridReact } from "ag-grid-react";
import AutoCompleteCellRender from "@acutech_lib/CustomAgGridElements/AutoCompleteCellRender";
import { ColDef, ICellEditorParams } from "ag-grid-community";
import AutoCompleteAG from "@acutech_lib/CustomAgGridElements/AutoCompleteAG";

import { IAidedVisualActivityTabDetails } from "./IEPrescriptionFormRule";
import { IAidedVisualAcuity, IUnaidedFieldData } from "./IEprescription";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";
import { AllCommunityModule, ModuleRegistry } from 'ag-grid-community';
 ModuleRegistry.registerModules([AllCommunityModule]);
interface IAddedVisualAcuity {
  rx: string;
  spherical_code: IQuickCode | null;
  cylinder_code: IQuickCode | null;
  axis_code: IQuickCode | null;
  vision_acuity: IQuickCode | null;
  near_add_code: IQuickCode | null;
  near_vision_code: IQuickCode | null;
}

interface IProps {
  tab_aided_visual_acuity: IAidedVisualActivityTabDetails | undefined;
  selectedValue?: IAidedVisualAcuity;
  isFinal: boolean;
}

const defaultValue: IAddedVisualAcuity[] = [
  {
    rx: "RE (O.D)",
    spherical_code: null,
    cylinder_code: null,
    axis_code: null,
    vision_acuity: null,
    near_add_code: null,
    near_vision_code: null,
  },
  {
    rx: "LE (O.S)",
    spherical_code: null,
    cylinder_code: null,
    axis_code: null,
    vision_acuity: null,
    near_add_code: null,
    near_vision_code: null,
  },
];

const Emr_epresc_aided_visual_acuity_segment = ({
  ref,
  tab_aided_visual_acuity,
  selectedValue,
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  const columns = tab_aided_visual_acuity?.columns;

  console.log(
    "Emr_epresc_aided_visual_acuity_segment-",
    tab_aided_visual_acuity
  );

  const gridRef = React.useRef<AgGridReact<IAddedVisualAcuity>>(null);

  const [rowData, setRowData] = React.useState<IAddedVisualAcuity[]>(
    defaultValue
  );

  const [
    sphUQ,
    cylVisionUQ,
    axisVisionUQ,
    vaVisionUQ,
    addViosionUQ,
    nvVisionUk,
  ] = useQueries({
    queries: [
      {
        refetchOnWindowFocus: false,
        queryKey: [
          "Emr_epresc_aided_visual_acuity_segment",
          "optho_sph_vision",
        ],
        queryFn: async () =>
          await GetQuickCodesEP("OPTHO_SPH_VISION", true, 5, 1),
      },
      {
        refetchOnWindowFocus: false,
        queryKey: [
          "Emr_epresc_aided_visual_acuity_segment",
          "optho_cyl_visoin",
        ],
        queryFn: async () =>
          await GetQuickCodesEP("OPTHO_CYL_VISION", true, 5, 1),
      },
      {
        refetchOnWindowFocus: false,
        queryKey: [
          "Emr_epresc_aided_visual_acuity_segment",
          "optho_axis_vision",
        ],
        queryFn: async () =>
          await GetQuickCodesEP("OPTHO_AXIS_VISION", true, 5, 1),
      },
      {
        refetchOnWindowFocus: false,
        queryKey: ["Emr_epresc_aided_visual_acuity_segment", "optho_va_vision"],
        queryFn: async () =>
          await GetQuickCodesEP("OPTHO_VA_VISION", true, 5, 1),
      },
      {
        refetchOnWindowFocus: false,
        queryKey: [
          "Emr_epresc_aided_visual_acuity_segment",
          "optho_add_vision",
        ],
        queryFn: async () =>
          await GetQuickCodesEP("OPTHO_SPH_VISION", true, 5, 1),
      },
      {
        refetchOnWindowFocus: false,
        queryKey: ["Emr_epresc_aided_visual_acuity_segment", "optho_nv_vision"],
        queryFn: async () =>
          await GetQuickCodesEP("OPTHO_NV_VISION", true, 5, 1),
      },
    ],
  });

  const { data: sphList, isLoading: isSphLoading } = sphUQ;
  const { data: cylList, isLoading: isCylLoading } = cylVisionUQ;
  const { data: axisList, isLoading: isAxisLoading } = axisVisionUQ;
  const { data: vaList, isLoading: isVaLoading } = vaVisionUQ;
  const { data: addList, isLoading: isAddLoading } = addViosionUQ;
  const { data: nvList, isLoading: isNvsLoading } = nvVisionUk;

  React.useEffect(() => {
    setColumnDefs((prev) => {
      prev[1].cellEditorParams.children = sphList?.data ? sphList?.data : [];
      prev[2].cellEditorParams.children = cylList?.data ? cylList?.data : [];
      prev[3].cellEditorParams.children = axisList?.data ? axisList?.data : [];
      prev[4].cellEditorParams.children = vaList?.data ? vaList?.data : [];
      prev[5].cellEditorParams.children = addList?.data ? addList?.data : [];
      prev[6].cellEditorParams.children = nvList?.data ? nvList?.data : [];
      return prev;
    });

    setColumnDefs((prev) => [...prev]);
  }, [
    sphList?.data,
    cylList?.data,
    axisList?.data,
    vaList?.data,
    addList?.data,
    nvList?.data,
  ]);

  React.useEffect(() => {
    if (selectedValue) {
      const vValue: IAddedVisualAcuity[] = [
        {
          rx: "RE (O.D)",
          spherical_code: {
            value: selectedValue.right_sph.value ?? "",
            description: selectedValue.right_sph.value ?? "",
          },
          cylinder_code: {
            value: selectedValue.right_cyl.value ?? "",
            description: selectedValue.right_cyl.value ?? "",
          },
          axis_code: {
            value: selectedValue.right_axis.value ?? "",
            description: selectedValue.right_axis.value ?? "",
          },
          vision_acuity: {
            value: selectedValue.right_va.value ?? "",
            description: selectedValue.right_va.value ?? "",
          },
          near_add_code: {
            value: selectedValue.right_add.value ?? "",
            description: selectedValue.right_add.value ?? "",
          },
          near_vision_code: {
            value: selectedValue.right_nv.value ?? "",
            description: selectedValue.right_nv.value ?? "",
          },
        },
        {
          rx: "LE (O.S)",
          spherical_code: {
            value: selectedValue.left_sph.value ?? "",
            description: selectedValue.left_sph.value ?? "",
          },
          cylinder_code: {
            value: selectedValue.left_cyl.value ?? "",
            description: selectedValue.left_cyl.value ?? "",
          },
          axis_code: {
            value: selectedValue.left_axis.value ?? "",
            description: selectedValue.left_axis.value ?? "",
          },
          vision_acuity: {
            value: selectedValue.left_va.value ?? "",
            description: selectedValue.left_va.value ?? "",
          },
          near_add_code: {
            value: selectedValue.left_add.value ?? "",
            description: selectedValue.left_add.value ?? "",
          },
          near_vision_code: {
            value: selectedValue.left_nv.value ?? "",
            description: selectedValue.left_nv.value ?? "",
          },
        },
      ];

      setRowData(vValue);
    } else {
      setRowData(defaultValue);
    }
  }, [selectedValue]);

  const columnWidth = 162;
  const cellStyle = { paddingLeft: "6px", paddingRight: "1px" };

  const [columnDefs, setColumnDefs] = React.useState<ColDef[]>([
    {
      headerName: columns?.lbl_rx?.column_display_name_1,
      hide: !columns?.lbl_rx?.column_visibility,
      field: "rx",
      width: 73,
    },
    {
      headerName: columns?.lbl_spherical_code?.column_display_name_1,
      hide: !columns?.lbl_spherical_code?.column_visibility,
      field: "spherical_code",
      width: 140,
      editable: true,
      cellEditorPopup: false,

      cellStyle: cellStyle,
      cellEditorParams: { children: [] },
      cellEditorSelector: (params: ICellEditorParams<IAddedVisualAcuity>) => {
        return {
          component: AutoCompleteAG,
          params: {
            labelSelector: "description",
            valueSelector: "value",
          },
        };
      },
      cellRenderer: AutoCompleteCellRender,
      cellRendererParams: {
        labelSelector: "description",
        valueSelector: "value",
        default_value: "spherical_code",
      },
    },
    {
      headerName: columns?.lbl_cylinder_code?.column_display_name_1,
      hide: !columns?.lbl_cylinder_code?.column_visibility,
      field: "cylinder_code",
      width: columnWidth,
      editable: true,
      cellStyle: cellStyle,

      cellEditorParams: { children: [] },
      cellEditorSelector: (params: ICellEditorParams<IAddedVisualAcuity>) => {
        return {
          component: AutoCompleteAG,

          params: {
            labelSelector: "description",
            valueSelector: "value",
          },
        };
      },
      cellRenderer: AutoCompleteCellRender,
      cellRendererParams: {
        labelSelector: "description",
        valueSelector: "value",
        default_value: "cylinder_code",
      },
    },
    {
      headerName: columns?.lbl_axis_code?.column_display_name_1,
      hide: !columns?.lbl_axis_code?.column_visibility,
      field: "axis_code",
      width: columnWidth,
      editable: true,
      cellStyle: cellStyle,
      cellEditorParams: { children: [] },
      cellEditorSelector: (params: ICellEditorParams<IAddedVisualAcuity>) => {
        return {
          component: AutoCompleteAG,

          params: {
            labelSelector: "description",
            valueSelector: "value",
          },
        };
      },
      cellRenderer: AutoCompleteCellRender,
      cellRendererParams: {
        labelSelector: "description",
        valueSelector: "value",
        default_value: "axis_code",
      },
    },
    {
      headerName: columns?.lbl_vision_acuity?.column_display_name_1,
      hide: !columns?.lbl_vision_acuity?.column_visibility,
      field: "vision_acuity",
      width: columnWidth,
      editable: true,

      cellEditorParams: { children: [] },
      cellStyle: cellStyle,
      cellEditorSelector: (params: ICellEditorParams<IAddedVisualAcuity>) => {
        return {
          component: AutoCompleteAG,

          params: {
            labelSelector: "description",
            valueSelector: "value",
          },
        };
      },
      cellRenderer: AutoCompleteCellRender,
      cellRendererParams: {
        labelSelector: "description",
        valueSelector: "value",
        default_value: "vision_acuity",
      },
    },
    {
      headerName: columns?.lbl_near_add_code?.column_display_name_1,
      hide: !columns?.lbl_near_add_code?.column_visibility,
      field: "near_add_code",
      width: columnWidth,
      editable: true,

      cellEditorParams: { children: [] },
      cellStyle: cellStyle,
      cellEditorSelector: (params: ICellEditorParams<IAddedVisualAcuity>) => {
        return {
          component: AutoCompleteAG,

          params: {
            labelSelector: "description",
            valueSelector: "value",
          },
        };
      },
      cellRenderer: AutoCompleteCellRender,
      cellRendererParams: {
        labelSelector: "description",
        valueSelector: "value",
        default_value: "near_add_code",
      },
    },
    {
      headerName: columns?.near_vision_code?.column_display_name_1,
      hide: !columns?.near_vision_code?.column_visibility,
      field: "near_vision_code",
      width: columnWidth,
      editable: true,

      cellEditorParams: { children: [] },
      cellStyle: cellStyle,
      cellEditorSelector: (params: ICellEditorParams<IAddedVisualAcuity>) => {
        return {
          component: AutoCompleteAG,

          params: {
            labelSelector: "description",
            valueSelector: "value",
          },
        };
      },
      cellRenderer: AutoCompleteCellRender,
      cellRendererParams: {
        labelSelector: "description",
        valueSelector: "value",
        default_value: "near_vision_code",
      },
    },
  ]);

  React.useImperativeHandle(ref, () => ({
    getData: async () => {
      const listData: IAddedVisualAcuity[] = getAllGridRow();

      let data: IUnaidedFieldData[] = [];
      Object.entries(listData).map(([key, values], index) => {
        const value: IAddedVisualAcuity = values;

        if (index === 0) {
          data = [
            ...data,
            {
              patient_prescribed_ocular_id: Number(
                selectedValue?.right_sph.prescribed_ocular_id ?? 0
              ),
              for: "RIGHT_AIDED_SPHERICAL",
              ocular_examination_date: new Date(),
              ocular_examination: value?.spherical_code?.value as string,
              entry_mode: "AUTOCOMPLETE",
              status: 1,
            },
            {
              patient_prescribed_ocular_id: Number(
                selectedValue?.right_cyl.prescribed_ocular_id ?? 0
              ),
              for: "RIGHT_AIDED_CYLINDER",
              ocular_examination_date: new Date(),
              ocular_examination: value.cylinder_code?.value as string,
              entry_mode: "AUTOCOMPLETE",
              status: 1,
            },
            {
              patient_prescribed_ocular_id: Number(
                selectedValue?.right_axis.prescribed_ocular_id ?? 0
              ),
              for: "RIGHT_AIDED_VISUAL_AXIS",
              ocular_examination_date: new Date(),
              ocular_examination: value.axis_code?.value as string,
              entry_mode: "AUTOCOMPLETE",
              status: 1,
            },
            {
              patient_prescribed_ocular_id: Number(
                selectedValue?.right_va.prescribed_ocular_id ?? 0
              ),
              for: "RIGHT_AIDED_VA",
              ocular_examination_date: new Date(),
              ocular_examination: value.vision_acuity?.value as string,
              entry_mode: "AUTOCOMPLETE",
              status: 1,
            },
            {
              patient_prescribed_ocular_id: Number(
                selectedValue?.right_add.prescribed_ocular_id ?? 0
              ),
              for: "RIGHT_AIDED_NEAR_ADD",
              ocular_examination_date: new Date(),
              ocular_examination: value.near_add_code?.value as string,
              entry_mode: "AUTOCOMPLETE",
              status: 1,
            },
            {
              patient_prescribed_ocular_id: Number(
                selectedValue?.right_nv.prescribed_ocular_id ?? 0
              ),
              for: "RIGHT_AIDED_NEAR_VISION",
              ocular_examination_date: new Date(),
              ocular_examination: value.near_vision_code?.value as string,
              entry_mode: "AUTOCOMPLETE",
              status: 1,
            },
          ];
        }

        if (index === 1) {
          data = [
            ...data,
            {
              patient_prescribed_ocular_id: Number(
                selectedValue?.left_sph.prescribed_ocular_id ?? 0
              ),
              for: "LEFT_AIDED_SPHERICAL",
              ocular_examination_date: new Date(),
              ocular_examination: value.spherical_code?.value as string,
              entry_mode: "AUTOCOMPLETE",
              status: 1,
            },
            {
              patient_prescribed_ocular_id: Number(
                selectedValue?.left_cyl.prescribed_ocular_id ?? 0
              ),
              for: "LEFT_AIDED_CYLINDER",
              ocular_examination_date: new Date(),
              ocular_examination: value.cylinder_code?.value as string,
              entry_mode: "AUTOCOMPLETE",
              status: 1,
            },
            {
              patient_prescribed_ocular_id: Number(
                selectedValue?.left_axis.prescribed_ocular_id ?? 0
              ),
              for: "LEFT_AIDED_AXIS",
              ocular_examination_date: new Date(),
              ocular_examination: value.axis_code?.value as string,
              entry_mode: "AUTOCOMPLETE",
              status: 1,
            },
            {
              patient_prescribed_ocular_id: Number(
                selectedValue?.left_va.prescribed_ocular_id ?? 0
              ),
              for: "LEFT_AIDED_VA",
              ocular_examination_date: new Date(),
              ocular_examination: value.vision_acuity?.value as string,
              entry_mode: "AUTOCOMPLETE",
              status: 1,
            },
            {
              patient_prescribed_ocular_id: Number(
                selectedValue?.left_add.prescribed_ocular_id ?? 0
              ),
              for: "LEFT_AIDED_NEAR_ADD",
              ocular_examination_date: new Date(),
              ocular_examination: value.near_add_code?.value as string,
              entry_mode: "AUTOCOMPLETE",
              status: 1,
            },
            {
              patient_prescribed_ocular_id: Number(
                selectedValue?.left_nv.prescribed_ocular_id ?? 0
              ),
              for: "LEFT_AIDED_NEAR_VISION",
              ocular_examination_date: new Date(),
              ocular_examination: value.near_vision_code?.value as string,
              entry_mode: "AUTOCOMPLETE",
              status: 1,
            },
          ];
        }
      });
      return data;
    },
    clearAll: async () => {},
  }));

  const getAllGridRow = () => {
    let medicineList: IAddedVisualAcuity[] = [];
    gridRef.current?.api.forEachNode((rowNode, index) => {
      medicineList.push(rowNode?.data as IAddedVisualAcuity);
    });
    return medicineList;
  };

  const tabExpend = tab_aided_visual_acuity?.tab_column_default_value;

  return (
    <React.Fragment>
      {tab_aided_visual_acuity?.tab_visibility && (
        <LayoutSet2
          expanded={tabExpend === "true" ? true : false}
          unmountOnExit={false}
          title={tab_aided_visual_acuity?.tab_display_name_1}
        >
          <Box
            className="ag-theme-balham"
            id="medicineGrid"
            sx={{
              width: "100%",
              height: "100px",
            }}
          >
            <AgGridReact<IAddedVisualAcuity>
              rowData={rowData}
              columnDefs={columnDefs}
              ref={gridRef}
              gridOptions={{
                theme: agGridThemeAT,
              }}
              singleClickEdit
            ></AgGridReact>
          </Box>
        </LayoutSet2>
      )}
    </React.Fragment>
  );
};

export default React.memo(Emr_epresc_aided_visual_acuity_segment);
Emr_epresc_aided_visual_acuity_segment.displayName =
  "Emr_epresc_aided_visual_acuity_segment";
