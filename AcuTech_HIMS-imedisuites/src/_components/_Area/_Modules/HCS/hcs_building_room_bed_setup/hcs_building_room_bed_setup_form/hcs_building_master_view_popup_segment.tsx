import * as React from "react";
import { Card, CardContent, Modal, ModalClose, ModalDialog, Stack, Typography } from '@mui/joy';
import { Grid, Box } from '@mui/material';
import BusinessIcon from '@mui/icons-material/Business';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import StairsOutlinedIcon from '@mui/icons-material/StairsOutlined';
import { useBuildingSection } from "./hcs_building_room_bed_setup_section_store";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Image from "next/image";
import { getImageFormat } from "@acutech_utils/appConstants";

interface IProps {
  editIndex: number;
  setViewOpen: React.Dispatch<React.SetStateAction<boolean>>;
  viewOpen: boolean
}

interface IDetailItem {
  label: string,
  value: string | undefined,
  icon: React.ReactNode
}

const Hcs_building_master_view_popup_segment = (props: IProps) => {

  function SampleNextArrow(props: {
    className: string | undefined;
    style: React.CSSProperties | undefined;
    onClick: undefined;
  }) {
    const { className, style, onClick } = props;
    return (
      <div
        className={className}
        style={{
          ...style,
          display: "block",
          background: "black",
          borderRadius: "50%",
        }}
        onClick={onClick}
      />
    );
  }

  function SamplePrevArrow(props: {
    className: string | undefined;
    style: React.CSSProperties | undefined;
    onClick: undefined;
  }) {
    const { className, style, onClick } = props;
    return (
      <div
        className={className}
        style={{
          ...style,
          display: "block",
          background: "black",
          borderRadius: "50%",
        }}
        onClick={onClick}
      />
    );
  }

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrow: true,
    // initialSlide: 0,
    nextArrow: (
      <SampleNextArrow
        className={undefined}
        style={undefined}
        onClick={undefined}
      />
    ),
    prevArrow: (
      <SamplePrevArrow
        className={undefined}
        style={undefined}
        onClick={undefined}
      />
    ),

  };


  const buildingSectionStore = useBuildingSection();
  const storeBuildingList = React.useMemo(() => buildingSectionStore.getBuildingDetails(),
    [buildingSectionStore.getBuildingDetails]);
  const edit = storeBuildingList && storeBuildingList[Number(props.editIndex)]

  const vFilterBuildingImg = edit?.upload_documents?.filter((x: { status: boolean; }) => x.status === true) || [];
  return (


    <Modal open={props.viewOpen} onClose={() => props.setViewOpen(false)}>

      <ModalDialog
        sx={{
          overflow: 'auto',
          width: {
            xs: '90%',
            sm: '60%',
          },
          maxWidth: '800px',
          height: {
            xs: '80%',
            sm: '400px',
          },
        }}
      >
        <ModalClose></ModalClose>
        <Grid container spacing={2} alignItems="center">
          {/* Left side with building image */}
          <Grid item md={6} sm={6} xs={12}>
            <Card variant="soft" sx={{ height: '350px', width: '100%', }}>
              <CardContent>
                <Box textAlign="center">
                  <Typography fontSize={'small'}>Building Image</Typography>
                  <div className="slider-container">
                    <Slider {...settings}>
                      {vFilterBuildingImg && vFilterBuildingImg?.map((x: { upload_document_id: number | null }) => (
                        <div key={x.upload_document_id} style={{ position: "relative" }}>
                          <Image
                            src={`${x.upload_document_id !== null && x.upload_document_id > 0 ?
                              getImageFormat('BUILDINGS', x.upload_document_id) : null}`}
                            alt="Building"
                            width={350}
                            height={280}
                            placeholder="blur"
                          />
                        </div>
                      ))}
                    </Slider>
                  </div>


                </Box>
              </CardContent>
            </Card>
          </Grid>

          {/* Right side with building details */}
          <Grid item md={6} sm={6} xs={12}>
            <Stack direction="column" spacing={2} sx={{ paddingLeft: '20px' }}>
              <DetailItem icon={<BusinessIcon fontSize="small" sx={{ color: '#007475' }} />} label="Building Code" value={edit?.txt_building_code} />
              <DetailItem icon={<BusinessIcon fontSize="small" sx={{ color: '#007475' }} />} label="Building Name" value={edit?.txt_building_name} />
              <DetailItem icon={<BusinessIcon fontSize="small" sx={{ color: '#007475' }} />} label="Building Number" value={`${edit?.txt_building_number}`} />
              <DetailItem icon={<LocationOnIcon fontSize="small" sx={{ color: '#007475' }} />} label="Full Address" value={edit?.txt_full_address} />
              <DetailItem icon={<StairsOutlinedIcon fontSize="small" sx={{ color: '#007475' }} />} label="No Of Floor" value={`${edit?.txt_no_of_floor}`} />
            </Stack>
          </Grid>
        </Grid>
      </ModalDialog>
    </Modal>

  )
}

export default React.memo(Hcs_building_master_view_popup_segment);
Hcs_building_master_view_popup_segment.displayName = "Hcs_building_master_view_popup_segment"
const DetailItem = ({ label, value, icon }: IDetailItem) => (
  <Stack direction='row' alignItems='center' spacing={1}>
    {icon}
    <Typography component="div" sx={{ minWidth: '120px', }} fontSize={'small'} fontWeight="bold">
      {label}
    </Typography>
    :
    <Typography fontSize={'small'}>{value}</Typography>
  </Stack>
);