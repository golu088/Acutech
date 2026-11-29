import { IconButton, Sheet, Table } from "@mui/joy";
import * as React from "react";
import EditIcon from "@mui/icons-material/Edit";
import { iconSize_15px } from "@acutech_appearance/iconSize";
import { FormProvider, useForm } from "react-hook-form";

import { IGroupTypeFormTabs } from "./IGroup_type";
import { IGroupTypeList, useComponentMasterSection } from "./dms_component_master_store";
import { CSSTableHeader1 } from "@acutech_appearance/customStyle";
import { useQuery } from "@tanstack/react-query";
import { GetTestComponentEP } from "@acutech_WEP_GLOBAL/DMS/dms_test_componentsWEB/dms_test_componentsWEB";
import { DefaultValue } from "./dms_group_type_tab_seg";

interface IGroupTypeOnEdit {
  tabIndex:number,
  editIndex: number | null
  test_component_id: number | null | undefined;
  groupeType: IGroupTypeList[];
  onEdit: (data: number) => void;
  segmentColValues: IGroupTypeFormTabs | undefined;
}

const Dms_components_master_group_type_list_segment = (
  {
    ref,
    ...props
  }: IGroupTypeOnEdit & {
    ref: React.RefObject<unknown>;
  }
) => {
  const formMethods = useForm<IGroupTypeList>({
    defaultValues: DefaultValue,
  });
  const { getValues, reset, handleSubmit, watch, setValue } = formMethods;
  let columns = props?.segmentColValues?.tab_group_type_list?.columns;
  const componentMasterStore = useComponentMasterSection();
  const getGroupByIndex = React.useMemo(
    () => componentMasterStore.getGroupTypeData()[Number(props?.tabIndex)],
    [componentMasterStore.getGroupTypeData]
  );
  const { data: tesComponentData } = useQuery({
    queryKey: ["test_component_group_master_key"],
    queryFn: async () => {
        return await GetTestComponentEP(true);
    },
});
  const GroupData=getGroupByIndex?.group_type_list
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
        borderAxis="both"
          stickyHeader
          size="sm"
          stripe={"odd"}
           sx={CSSTableHeader1}
        >
          <thead>
            <tr>
              
              <th scope="col">
               Sequence No
              </th>
              <th scope="col">
               Line Code
              </th>
              <th scope="col">
               Short Name
              </th>
              <th scope="col">
              Display Name
              </th>
              <th scope="col">
             UOM
              </th>
              <th scope="col">
              Print Name
              </th>
              <th scope="col">
              Icon Path
              </th>
              <th scope="col">
             Status
              </th>
              <th scope="col">Action</th>
            </tr>
            
          </thead>
          <tbody>
            {GroupData && GroupData?.map((item, index) => {
           return(   <tr key={index} 
              style={{
                cursor: 'pointer',
                backgroundColor: props?.editIndex === index ? 'var(--Highlighter-Background)' : ''
            }}>
            
              
                <td>{item?.txt_sequence_no}</td>
                <td>{item?.txt_line_code}</td>
                <td>{item?.txt_short_name}</td>
                <td>{item?.txt_display_name}</td>
                <td>{item?.ddl_uom}</td>
                <td>{item?.txt_print_name}</td>
                <td>{item?.txt_item_icon_path}</td>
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

export default React.memo(Dms_components_master_group_type_list_segment);
Dms_components_master_group_type_list_segment.displayName =
  "Dms_components_master_group_type_list_segment";
