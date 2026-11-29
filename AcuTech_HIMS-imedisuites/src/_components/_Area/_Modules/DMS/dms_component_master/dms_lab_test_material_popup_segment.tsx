"use client";
import React from "react";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import {
  Button,
  Grid,
  IconButton,
  ListItemButton,
  Sheet,
  Stack,
  Table,
  Tooltip,
} from "@mui/joy";
import { iconSize_15px } from "@acutech_appearance/iconSize";
import EditIcon from "@mui/icons-material/Edit";
import Dms_lab_test_material_popup_form_segment from "./dms_lab_test_material_popup_form_segment";
import ReactCardFlip from "react-card-flip";
import { IMaterialFormType, ITestMaterial } from "./Idms_components_master";
import AddIcon from "@mui/icons-material/Add";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";

const Dms_lab_test_material_popup = React.forwardRef((ref) => {
  const tablData = [
    {
      txt_serial_no: 1,
      txt_material_name: "Qwerty",
      txt_material_code: "1234",
      swt_material_status: true,
    },
    {
      txt_serial_no: 2,
      txt_material_name: "Asdfg",
      txt_material_code: "3245",
      swt_material_status: true,
    },
    {
      txt_serial_no: 3,
      txt_material_name: "Zxcvb",
      txt_material_code: "5443",
      swt_material_status: true,
    },
    {
      txt_serial_no: 4,
      txt_material_name: "Qwsed",
      txt_material_code: "4567",
      swt_material_status: true,
    },
    {
      txt_serial_no: 5,
      txt_material_name: "Dsqwq",
      txt_material_code: "8769",
      swt_material_status: true,
    },
    {
      txt_serial_no: 5,
      txt_material_name: "Dsqwq",
      txt_material_code: "8769",
      swt_material_status: true,
    },
    {
      txt_serial_no: 5,
      txt_material_name: "Dsqwq",
      txt_material_code: "8769",
      swt_material_status: true,
    },
    {
      txt_serial_no: 5,
      txt_material_name: "Dsqwq",
      txt_material_code: "8769",
      swt_material_status: true,
    },
  ];
  const [flipedIndex, setFlipedIndex] = React.useState({
    back: false,
  });

  const [materialFormData, setMaterialFormData] = React.useState<
    IMaterialFormType
  >({
    materialName: "",
    materialCode: "",
    materialStatus: false,
  });
  const handleClick = (list: ITestMaterial) => {
    setMaterialFormData({
      ...materialFormData,
      materialName: list.txt_material_name,
      materialCode: list.txt_material_code,
      materialStatus: list.swt_material_status,
    }),
      setFlipedIndex({ back: true });
  };
  const handleOnNew = () => {
    setFlipedIndex({ back: true });
  };

  const buttonCallback = React.useCallback((back: boolean) => {
    setFlipedIndex({
      ...flipedIndex,
      back: false,
    });
  }, []);

  const matRef = React.useRef(null);

  return (
    <ReactCardFlip isFlipped={flipedIndex.back} flipDirection="horizontal">
      <LayoutSet1
        title="Lab Test Material Details"
        sx={{ margin: 0, overflow: "hidden" }}
      >
        <Grid container sx={containerSpacing2CSS}>
          <Grid sm={12} xs={12} md={12}>
            <Sheet sx={{ overflow: "auto", height: 300, padding: 0 }}>
              <Table aria-label="basic table" stickyHeader>
                <thead>
                  <tr>
                    <th>Sl No.</th>
                    <th>Material Name</th>
                    <th>Material Code</th>
                    <th>Status</th>
                    <th>Edit</th>
                  </tr>
                </thead>
                <tbody>
                  {tablData?.map((list: ITestMaterial, index: number) => (
                    <tr key={list.txt_serial_no}>
                      <td>{list?.txt_serial_no}</td>
                      <td>{list?.txt_material_name}</td>
                      <td>{list?.txt_material_code}</td>
                      <td>
                        {list?.swt_material_status ? "Active" : "Deactive"}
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
        <Dms_lab_test_material_popup_form_segment
          ref={matRef}
          materialFormData={materialFormData}
          buttonCallback={buttonCallback}
        ></Dms_lab_test_material_popup_form_segment>
      </Grid>
    </ReactCardFlip>
  );
});
export default React.memo(Dms_lab_test_material_popup);
Dms_lab_test_material_popup.displayName = "Dms_lab_test_material_popup";
