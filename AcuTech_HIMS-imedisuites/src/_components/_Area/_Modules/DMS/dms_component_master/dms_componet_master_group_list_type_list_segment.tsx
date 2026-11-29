import { IconButton, Sheet, Table } from "@mui/joy";
import * as React from "react";
import EditIcon from "@mui/icons-material/Edit";
import { iconSize_15px } from "@acutech_appearance/iconSize";
import { FormProvider, useForm } from "react-hook-form";
import {
  DefaultValue,
  IGroupList,
  IGroupListType,
  ITestComponent,
} from "./dms_componet_master_group_list_type_segment";
import { IGroupTypeFormTabs } from "./IGroup_type";
import { useComponentMasterSection } from "./dms_component_master_store";
import { CSSTableHeader1 } from "@acutech_appearance/customStyle";
import { useQuery } from "@tanstack/react-query";
import { GetTestComponentEP } from "@acutech_WEP_GLOBAL/DMS/dms_test_componentsWEB/dms_test_componentsWEB";

interface IGroupTypeOnEdit {
  tabIndex:number,
  editIndex: number | null
  test_component_id: number | null | undefined;
  groupeType: IGroupListType[];
  onEdit: (data: number) => void;
  segmentColValues: IGroupTypeFormTabs | undefined;
}

const Dms_componet_master_group_list_type_list_segment = (
  {
    ref,
    ...props
  }: IGroupTypeOnEdit & {
    ref: React.RefObject<unknown>;
  }
) => {
  const formMethods = useForm<IGroupList>({
    defaultValues: DefaultValue,
  });
  const { getValues, reset, handleSubmit, watch, setValue } = formMethods;
  let columns = props?.segmentColValues?.tab_group_type_list?.columns;
  const componentMasterStore = useComponentMasterSection();
  const getMultipleGroupByIndex = React.useMemo(
    () => componentMasterStore.getMultipleGroupTypeData()[Number(props?.tabIndex)],
    [componentMasterStore.getMultipleGroupTypeData]
  );
  const { data: tesComponentData } = useQuery({
    queryKey: ["test_component_group_master_key"],
    queryFn: async () => {
        return await GetTestComponentEP(true);
    },
});
  const multipleGroupData=getMultipleGroupByIndex?.multiple_group_type
  return (
    <FormProvider {...formMethods}>
     

     
      <Sheet
        sx={{
          overflowX: "auto",
          maxHeight: props?.groupeType.length > 5 ? "calc(5 * 48px)" : "auto",
          overflowY: props?.groupeType.length > 5 ? "scroll" : "auto",
        }}
      >
        <Table
          stickyHeader
          size="sm"
          //  sx={CSSTableHeader1}
          stripe={"odd"}
           sx={CSSTableHeader1}
        >
          <thead>
            <tr>
              <th scope="col">
                {columns?.txt_sequence_no_list?.column_display_name_1
                  ? columns?.txt_sequence_no_list?.column_display_name_1
                  : ""}
              </th>
              <th scope="col">
                {columns?.txt_test_display_name?.column_display_name_1
                  ? columns?.txt_test_display_name?.column_display_name_1
                  : ""}
              </th>
              <th scope="col">
                {columns?.txt_test_methology_name?.column_display_name_1
                  ? columns?.txt_test_methology_name?.column_display_name_1
                  : ""}
              </th>
              <th scope="col">
                {columns?.atc_test_component?.column_display_name_1
                  ? columns?.atc_test_component?.column_display_name_1
                  : ""}
              </th>
              <th scope="col">
                {columns?.swt_status?.column_display_name_1
                  ? columns?.swt_status?.column_display_name_1
                  : ""}
              </th>
              <th scope="col">
                {columns?.action?.column_display_name_1
                  ? columns?.action?.column_display_name_1
                  : ""}
              </th>
            </tr>
          </thead>
          <tbody>
            {multipleGroupData && multipleGroupData?.map((item, index) => {
                 let atc_test_component = tesComponentData?.data?.find(
                  (x: ITestComponent) =>
                      x?.test_component_id === Number(item?.atc_test_component_id)
              );
              console.log("atc_test_component",atc_test_component)
           return(   <tr key={index} 
              style={{
                cursor: 'pointer',
                backgroundColor: props?.editIndex === index ? 'var(--Highlighter-Background)' : ''
            }}>
            
              
                <td>{item?.txt_sequence_no_list}</td>
                <td>{item?.txt_test_display_name}</td>
                <td>{item?.txt_test_methodology_name}</td>
                <td>{atc_test_component?.test_component_print_name??""}</td>
                <td>{item?.swt_status ? "Active" : "Inactive"}</td>
                <td>
                  <IconButton
                    title={"Edit"}
                    sx={{
                      minHeight: "1.6rem",
                      width: "20px",
                    }}
                    onClick={() => props?.onEdit(index)}
                    size="sm"
                    variant="solid"
                  >
                    <EditIcon sx={{ ...iconSize_15px }} />
                  </IconButton>
                </td>
              </tr>)
})}
          </tbody>
        </Table>
      </Sheet>
        
    </FormProvider>
  );
};

export default React.memo(Dms_componet_master_group_list_type_list_segment);
Dms_componet_master_group_list_type_list_segment.displayName =
  "Dms_componet_master_group_list_type_list_segment";
