"use client";
import React from "react";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import {
  Box,
  Button,
  Grid,
  IconButton,
  Sheet,
  Stack,
  Table,
  Tooltip,
  Typography,
} from "@mui/joy";
import { iconSize_15px } from "@acutech_appearance/iconSize";
import EditIcon from "@mui/icons-material/Edit";
import ReactCardFlip from "react-card-flip";
import Dms_lab_test_method_popup_form_segment from "./dms_lab_test_method_popup_form_segment";
import { IMethodFormType, ITestMethod } from "./Idms_components_master";
import AddIcon from "@mui/icons-material/Add";
import { containerSpacing2CSS } from "@acutech_appearance/customStyle";

const Dms_lab_test_method_popup = () => {
  const tablData = [
    {
      txt_serial_no: 1,
      txt_method_name: "Qwerty",
      txt_method_code: "1234",
      swt_method_status: true,
    },
    {
      txt_serial_no: 2,
      txt_method_name: "Asdfg",
      txt_method_code: "3245",
      swt_method_status: true,
    },
    {
      txt_serial_no: 3,
      txt_method_name: "Zxcvb",
      txt_method_code: "5443",
      swt_method_status: true,
    },
    {
      txt_serial_no: 4,
      txt_method_name: "Qwsed",
      txt_method_code: "4567",
      swt_method_status: true,
    },
    {
      txt_serial_no: 5,
      txt_method_name: "Dsqwq",
      txt_method_code: "8769",
      swt_method_status: true,
    },
    {
      txt_serial_no: 5,
      txt_method_name: "Dsqwq",
      txt_method_code: "8769",
      swt_method_status: true,
    },
    {
      txt_serial_no: 5,
      txt_method_name: "Dsqwq",
      txt_method_code: "8769",
      swt_method_status: true,
    },
    {
      txt_serial_no: 5,
      txt_method_name: "Dsqwq",
      txt_method_code: "8769",
      swt_method_status: true,
    },
    {
      txt_serial_no: 5,
      txt_method_name: "Dsqwq",
      txt_method_code: "8769",
      swt_method_status: true,
    },
    {
      txt_serial_no: 5,
      txt_method_name: "Dsqwq",
      txt_method_code: "8769",
      swt_method_status: true,
    },
  ];

  const [flipedIndex, setFlipedIndex] = React.useState({ back: false });
  const [methodFormData, setMethodFormData] = React.useState<IMethodFormType>({
    methodName: "",
    methodCode: "",
    methodStatus: false,
  });
  const handleClick = (list: ITestMethod) => {
    setMethodFormData({
      ...methodFormData,
      methodName: list.txt_method_name,
      methodCode: list.txt_method_code,
      methodStatus: list.swt_method_status,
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
  const dRef = React.useRef(null);
  return (
    <ReactCardFlip isFlipped={flipedIndex.back}>
      <LayoutSet1
        title="Lab Test Method Details"
        sx={{ margin: 0, overflow: "hidden" }}
      >
        <Grid container sx={containerSpacing2CSS}>
          <Grid sm={12} xs={12} md={12}>
            <Sheet sx={{ overflow: "auto", height: 300, padding: 0 }}>
              <Table aria-label="basic table" stickyHeader>
                <thead>
                  <tr>
                    <th>Sl No.</th>
                    <th>Method Name</th>
                    <th>Method Code</th>
                    <th>Status</th>
                    <th>Edit</th>
                  </tr>
                </thead>
                <tbody>
                  {tablData?.map((list: ITestMethod, index: number) => (
                    <tr key={list.txt_serial_no}>
                      <td>{list?.txt_serial_no}</td>
                      <td>{list?.txt_method_name}</td>
                      <td>{list?.txt_method_code}</td>
                      <td>{list?.swt_method_status ? "Active" : "Deactive"}</td>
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
        <Dms_lab_test_method_popup_form_segment
          ref={dRef}
          methodFormData={methodFormData}
          buttonCallback={buttonCallback}
        ></Dms_lab_test_method_popup_form_segment>
      </Grid>
    </ReactCardFlip>
  );
};
export default React.memo(Dms_lab_test_method_popup);
Dms_lab_test_method_popup.displayName = "Dms_lab_test_method_popup";
