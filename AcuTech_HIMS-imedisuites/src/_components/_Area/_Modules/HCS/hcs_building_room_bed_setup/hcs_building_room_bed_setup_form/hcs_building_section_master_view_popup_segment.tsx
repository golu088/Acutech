import * as React from "react";
import { Card, CardContent, Modal, ModalClose, ModalDialog, Stack, Typography } from '@mui/joy';
import { Grid } from '@mui/material';
import LayersIcon from '@mui/icons-material/Layers';
import { IBuildingSectionDefault } from "./hcs_building_section_master_segment";
import { useBuildingSection } from "./hcs_building_room_bed_setup_section_store";
import CategoryIcon from '@mui/icons-material/Category';
interface IProps {
  buildingIndex: number;
  editIndex: number | null;
  floorIndex: number | undefined;
  setViewOpen: React.Dispatch<React.SetStateAction<boolean>>;
  viewOpen: boolean
  rows?: IBuildingSectionDefault
}
interface IDetailItem {
  label: string,
  value: string | undefined,
  icon: React.ReactNode
}

const Hcs_building_section_master_view_popup_segment = (props: IProps) => {
  const sectionStore = useBuildingSection();
  const sectionStoreList = React.useMemo(() => sectionStore.getSectionDetailsByIndex(Number(props.buildingIndex), Number(props.floorIndex)),
    [sectionStore.getSectionDetailsByIndex]);
  const edit: IBuildingSectionDefault | null = sectionStoreList ? sectionStoreList[Number(props.editIndex)] : null

  return (

    <Modal open={props.viewOpen} onClose={() => props.setViewOpen(false)}>
      <ModalDialog
        sx={{
          overflow: 'auto',
          width: {
            sm: '30%',
            xs: "90%"
          },
          height: 'auto',
        }}
      >
        <ModalClose sx={{ mt: "-10px" }} />
        <Grid container spacing={2} alignItems="center" >
          <Grid item md={12} sm={12} xs={12}>
            <Card variant="soft" sx={{ display: 'flex', alignItems: 'center', height: '200px', width: '100%' }}>
              <CardContent sx={{ display: 'flex', justifyContent: 'center' }}>
                <DetailItem icon={<CategoryIcon fontSize="small" sx={{ color: '#007475' }} />} label="Section Name" value={edit?.txt_section_name} />
                <DetailItem icon={<CategoryIcon fontSize="small" sx={{ color: '#007475' }} />} label="Section Number" value={`${edit?.txt_section_number}`} />
                <DetailItem icon={<LayersIcon fontSize="small" sx={{ color: '#007475' }} />} label="Facility Type" value={edit?.ddl_section_facility_type} />

              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </ModalDialog>
    </Modal>

  )
}

export default React.memo(Hcs_building_section_master_view_popup_segment);
Hcs_building_section_master_view_popup_segment.displayName = "Hcs_building_section_master_view_popup_segment"


const DetailItem = ({ label, value, icon }: IDetailItem) => (
  <Stack direction='row' alignItems='center' spacing={1}>
    {icon}
    <Typography component="div" sx={{ minWidth: '110px' }} fontSize={'small'} fontWeight="bold">
      {label}
    </Typography>
    :
    <Typography sx={{ width: '100%' }} fontSize={'small'}>{value}</Typography>
  </Stack>
);
