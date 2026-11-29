"use client";
import React from "react";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import {
  Button,
  Grid,
  IconButton,
  Sheet,
  Stack,
  Table,
  Tooltip,
} from "@mui/joy";
import EditIcon from "@mui/icons-material/Edit";
import { iconSize_15px } from "@acutech_appearance/iconSize";
import ReactCardFlip from "react-card-flip";
import Dms_sample_type_popup_form_segment from "./dms_sample_type_popup_form_segment";
import { ISampleFormType, ISampleType } from "./Idms_components_master";
import AddIcon from "@mui/icons-material/Add";
import { useRouter } from "next/navigation";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";
import { IComponentDetailsFormTabs } from "./IDms_components_details";
interface IProps {
  segmentColValues: IComponentDetailsFormTabs | undefined;
}
const Dms_sample_type_popup = ({
  ref,
  ...props
}: IProps & {
  ref: React.RefObject<unknown>;
}) => {
  let columns = props?.segmentColValues?.tab_component_details?.columns;
  const [sampleFormData, setSampleFormData] = React.useState<ISampleFormType>({
    sampleTypeName: "",
    sampleTypeCode: "",
    sampleTypeStatus: false,
  });

  const sampleRef = React.useRef(null);
  const tablData = [
    {
      txt_serial_no: 1,
      txt_sample_type_name: "Qwerty",
      txt_sample_type_code: "1234",
      swt_sample_type_status: true,
    },
    {
      txt_serial_no: 2,
      txt_sample_type_name: "Asdfg",
      txt_sample_type_code: "3245",
      swt_sample_type_status: true,
    },
    {
      txt_serial_no: 3,
      txt_sample_type_name: "Zxcvb",
      txt_sample_type_code: "5443",
      swt_sample_type_status: true,
    },
    {
      txt_serial_no: 4,
      txt_sample_type_name: "Qwsed",
      txt_sample_type_code: "4567",
      swt_sample_type_status: true,
    },
    {
      txt_serial_no: 5,
      txt_sample_type_name: "Dsqwq",
      txt_sample_type_code: "8769",
      swt_sample_type_status: true,
    },
    {
      txt_serial_no: 1,
      txt_sample_type_name: "Qwerty",
      txt_sample_type_code: "1234",
      swt_sample_type_status: true,
    },
    {
      txt_serial_no: 2,
      txt_sample_type_name: "Asdfg",
      txt_sample_type_code: "3245",
      swt_sample_type_status: true,
    },
    {
      txt_serial_no: 3,
      txt_sample_type_name: "Zxcvb",
      txt_sample_type_code: "5443",
      swt_sample_type_status: true,
    },
    {
      txt_serial_no: 4,
      txt_sample_type_name: "Qwsed",
      txt_sample_type_code: "4567",
      swt_sample_type_status: true,
    },
    {
      txt_serial_no: 5,
      txt_sample_type_name: "Dsqwq",
      txt_sample_type_code: "8769",
      swt_sample_type_status: true,
    },
    {
      txt_serial_no: 1,
      txt_sample_type_name: "Qwerty",
      txt_sample_type_code: "1234",
      swt_sample_type_status: true,
    },
    {
      txt_serial_no: 2,
      txt_sample_type_name: "Asdfg",
      txt_sample_type_code: "3245",
      swt_sample_type_status: true,
    },
    {
      txt_serial_no: 3,
      txt_sample_type_name: "Zxcvb",
      txt_sample_type_code: "5443",
      swt_sample_type_status: true,
    },
    {
      txt_serial_no: 4,
      txt_sample_type_name: "Qwsed",
      txt_sample_type_code: "4567",
      swt_sample_type_status: true,
    },
    {
      txt_serial_no: 5,
      txt_sample_type_name: "Dsqwq",
      txt_sample_type_code: "8769",
      swt_sample_type_status: true,
    },
    {
      txt_serial_no: 1,
      txt_sample_type_name: "Qwerty",
      txt_sample_type_code: "1234",
      swt_sample_type_status: true,
    },
    {
      txt_serial_no: 2,
      txt_sample_type_name: "Asdfg",
      txt_sample_type_code: "3245",
      swt_sample_type_status: true,
    },
    {
      txt_serial_no: 3,
      txt_sample_type_name: "Zxcvb",
      txt_sample_type_code: "5443",
      swt_sample_type_status: true,
    },
    {
      txt_serial_no: 4,
      txt_sample_type_name: "Qwsed",
      txt_sample_type_code: "4567",
      swt_sample_type_status: true,
    },
    {
      txt_serial_no: 5,
      txt_sample_type_name: "Last",
      txt_sample_type_code: "8769",
      swt_sample_type_status: true,
    },
  ];
  const [flipedIndex, setFlipedIndex] = React.useState({ back: false });
  const handleClick = (list: ISampleType) => {
    setSampleFormData({
      ...sampleFormData,
      sampleTypeName: list.txt_sample_type_name,
      sampleTypeCode: list.txt_sample_type_code,
      sampleTypeStatus: list.swt_sample_type_status,
    }),
      setFlipedIndex({ back: true });
  };

  console.log("9090", sampleFormData);
  const buttonCallback = React.useCallback((back: boolean) => {
    setFlipedIndex({
      ...flipedIndex,
      back: false,
    });
  }, []);

  const handleOnNew = () => {
    setFlipedIndex({ back: true });
  };

  return (
    <ReactCardFlip isFlipped={flipedIndex.back}>
      <LayoutSet1
        title="Sample Type Material Details"
        sx={{ margin: 0, overflow: "hidden" }}
      >
        <Grid container sx={containerSpacing2CSS}>
          <Grid sm={12} xs={12} md={12}>
            <Sheet sx={{ overflow: "auto", height: 300, padding: 0 }}>
              <Table aria-label="table with sticky header" stickyHeader>
                <thead>
                  <tr>
                    {/* <th >Sl No.</th> */}
                    <th>{columns?.lbl_sl?.column_display_name_1}</th>
                    {/* <th>Material Name</th> */}
                    <th>{columns?.lbl_material_name?.column_display_name_1}</th>
                    <th>
                      {/* Material Code */}
                      {columns?.lbl_material_code?.column_display_name_1}
                    </th>
                    <th>
                      {/* Status */}
                      {columns?.lbl_status?.column_display_name_1}
                    </th>
                    <th>
                      {/* Edit */}
                      {columns?.lbl_edit?.column_default_display_name_1}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {tablData?.map((list: ISampleType, index: number) => (
                    <tr key={index}>
                      <td>{list?.txt_serial_no}</td>
                      <td>{list?.txt_sample_type_name}</td>
                      <td>{list?.txt_sample_type_code}</td>
                      <td>
                        {list?.swt_sample_type_status ? "Active" : "Deactive"}
                      </td>
                      <td>
                        <td scope="row">
                          <Stack
                            direction={"row"}
                            style={{
                              alignItems: "center",
                              justifyContent: "flex-end",
                            }}
                            spacing={1}
                          >
                            <Stack
                              direction={"row"}
                              spacing={1}
                              style={{ textAlign: "start" }}
                            >
                              <Tooltip title={"Edit"}>
                                <IconButton
                                  sx={{
                                    minHeight: "1.6rem",
                                    width: "20px",
                                  }}
                                  onClick={() => {
                                    handleClick(list);
                                  }}
                                  size="sm"
                                  variant="solid"
                                >
                                  <EditIcon sx={{ ...iconSize_15px }} />
                                </IconButton>
                              </Tooltip>
                            </Stack>
                          </Stack>
                        </td>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Sheet>
          </Grid>
          <Grid
            sm={12}
            xs={12}
            md={12}
            display={"flex"}
            justifyContent={"center"}
            marginTop={1.5}
          >
            <Button
              startDecorator={<AddIcon />}
              size="sm"
              onClick={() => {
                handleOnNew();
              }}
            >
              New
            </Button>
          </Grid>
        </Grid>
      </LayoutSet1>

      <Grid>
        <Dms_sample_type_popup_form_segment
          ref={sampleRef}
          sampleFormData={sampleFormData}
          buttonCallback={buttonCallback}
        ></Dms_sample_type_popup_form_segment>
      </Grid>
    </ReactCardFlip>
  );
};
export default React.memo(Dms_sample_type_popup);
Dms_sample_type_popup.displayName = "Dms_sample_type_popup";
