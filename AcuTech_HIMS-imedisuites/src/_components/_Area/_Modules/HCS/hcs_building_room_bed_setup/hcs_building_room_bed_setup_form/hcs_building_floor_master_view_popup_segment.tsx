import * as React from "react";
import { Card, CardContent, Modal, ModalClose, ModalDialog, Stack, Typography } from '@mui/joy';
import { Grid, } from '@mui/material';
import FormatListNumberedIcon from '@mui/icons-material/FormatListNumbered';
import LayersIcon from '@mui/icons-material/Layers';
import { IBuildingFloorDefault } from "./hcs_building_floor_master_segment";
import { useBuildingSection } from "./hcs_building_room_bed_setup_section_store";
import StairsIcon from '@mui/icons-material/Stairs';
interface IProps {
  editIndex: number | null;
  buildingIndex: number | undefined;
  setViewOpen: React.Dispatch<React.SetStateAction<boolean>>;
  viewOpen: boolean
  rows?: IBuildingFloorDefault
}
interface IDetailItem {
  label: string,
  value: string | undefined,
  icon: React.ReactNode
}

const Hcs_building_floor_master_view_popup_segment = (props: IProps) => {
  const floorStore = useBuildingSection();
  const floorStoreList = React.useMemo(() => floorStore.getFloorDetailsByIndex(Number(props.buildingIndex)),
    [floorStore.getFloorDetailsByIndex]);
  const edit: IBuildingFloorDefault = floorStoreList[Number(props.editIndex)]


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

                <DetailItem icon={<StairsIcon fontSize="small" sx={{ color: '#007475' }} />} label="Floor Code:" value={edit?.txt_floor_code} />
                <DetailItem icon={<StairsIcon fontSize="small" sx={{ color: '#007475' }} />} label="Floor Name:" value={edit?.txt_floor_name} />
                <DetailItem icon={<StairsIcon fontSize="small" sx={{ color: '#007475' }} />} label="Floor Number:" value={`${edit?.txt_floor_number}`} />
                <DetailItem icon={<FormatListNumberedIcon fontSize="small" sx={{ color: '#007475' }} />} label="Sequence No:" value={`${edit?.txt_sequence_no}`} />
                <DetailItem icon={<LayersIcon fontSize="small" sx={{ color: '#007475' }} />} label="Facility Type:" value={`${edit?.ddl_facility_type}`} />

              </CardContent>
            </Card>
          </Grid>

        </Grid>
      </ModalDialog>
    </Modal>

  )
}

export default React.memo(Hcs_building_floor_master_view_popup_segment);
Hcs_building_floor_master_view_popup_segment.displayName = "Hcs_building_floor_master_view_popup_segment"


const DetailItem = ({ label, value, icon }: IDetailItem) => (
  <Stack direction='row' alignItems='center' spacing={1}>
    {/* <BusinessIcon /> */}
    {icon}

    <Typography component="div" sx={{ minWidth: '100px' }} fontSize={'small'} fontWeight="bold">
      {label}
    </Typography>
    :
    <Typography fontSize={'small'}>{value}</Typography>
  </Stack>
);