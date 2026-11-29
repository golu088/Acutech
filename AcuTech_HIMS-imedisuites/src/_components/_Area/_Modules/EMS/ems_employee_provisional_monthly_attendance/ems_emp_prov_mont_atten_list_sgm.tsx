import * as React from "react";
import { AgGridReact } from "ag-grid-react";
import { agGridThemeAT } from "@acutech_appearance/agGridThemes";
import {
  Box,
  Button,
  Stack,
  Typography,
  List,
  ListItem,
  Divider,
  Grid,
  ListDivider,
  ListItemDecorator,
  Avatar,
  Tooltip,
} from "@mui/joy";
import { ColDef, ICellRendererParams } from "ag-grid-community";
import { GlobalDateFormat } from "@acutech_utils/appConstants";
import { format } from "date-fns";
import EditIcon from "@mui/icons-material/Edit";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import { colorTealCss } from "@acutech_appearance/customStyle";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import { SxProps } from "@mui/joy/styles/types";

type AttendanceSession = {
  checked_in: {
    checked_in_id: string;
    checked_in_time: string;
  };
  checked_out: {
    checked_out_id: string;
    checked_out_time: string;
  };
};

const parseInOutDataToJSON = (value: string | null): AttendanceSession[] => {
  if (!value) return [];

  try {
    const sessions = value.split("@");

    return sessions.map((session) => {
      const [inRaw, outRaw] = session.split("$");

      const inIdMatch = inRaw.match(/IN_ID\s*:\s*(\d+)/);
      const inTimeMatch = inRaw.match(/IN\s*:\s*([\d\-:\s]+)/);

      const outIdMatch = outRaw?.match(/OUT_ID\s*:\s*(\d+)/);
      const outTimeMatch = outRaw?.match(/OUT\s*:\s*([\d\-:\s]+)/);

      return {
        checked_in: {
          checked_in_id: inIdMatch?.[1] || "",
          checked_in_time: inTimeMatch?.[1] || "",
        },
        checked_out: {
          checked_out_id: outIdMatch?.[1] || "",
          checked_out_time: outTimeMatch?.[1] || "",
        },
      };
    });
  } catch (error) {
    console.warn("Error parsing IN/OUT data:", error);
    return [];
  }
};

const CustomTypography = React.memo(
  ({
    label,
    value,
    sxLabel,
    sxValue,
    order,
  }: {
    label: string;
    value: string | React.ReactNode;
    sxLabel?: SxProps;
    sxValue?: SxProps;
    order?: number;
  }) => {
    return (
      <Stack
        direction={"row"}
        sx={{
          marginLeft: "0px",
          order: order,
          gap: "7px",
        }}
      >
        <Typography
          sx={{
            fontSize: "12px",
            fontWeight: "bold",
            alignSelf: "left",
            paddingTop: "5px",
            ...sxLabel,
          }}
        >
          {label}
        </Typography>
        <Typography
          sx={{ minWidth: "2px", fontWeight: "bold", alignSelf: "left" }}
        >
          :
        </Typography>
        <Typography
          component="div"
          sx={{
            ...sxValue,
            width: "100%",
            fontSize: "12px",
            fontWeight: "500",
            paddingTop: "5px",
            alignSelf: "left",
          }}
        >
          {value}
        </Typography>
      </Stack>
    );
  }
);

CustomTypography.displayName="CustomTypography";

interface IFormattedProps{
value: string | null;
onHandleEditClick:(value:string)=>void
}
const FormattedInOutCell = React.memo(({value,onHandleEditClick}:IFormattedProps) => {
  const sessions = parseInOutDataToJSON(value);
  if (!sessions.length) return <Typography level="body-sm">--</Typography>;

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
      }}
    >
      {sessions.map((s, index) => {
        const checkedIn =
          s.checked_in.checked_in_time && s.checked_in.checked_in_time !== ""
            ? format(new Date(s.checked_in.checked_in_time), GlobalDateFormat())
            : "";

        const checkedOut =
          s.checked_out.checked_out_time &&
          s.checked_out.checked_out_time !== ""
            ? format(
                new Date(s.checked_out.checked_out_time),
                GlobalDateFormat()
              )
            : "";

        return (
          <Stack direction={"row"} key={index} justifyContent={"space-between"}>
            <CustomTypography label="IN" value={checkedIn}></CustomTypography>
            <CustomTypography
              label="OUT"
              value={checkedOut}
              sxLabel={{ fontSize: "11.5px", paddingTop: "6px", }}
            ></CustomTypography>
          </Stack>
        );
      })}

      <ListDivider inset="startContent" sx={{ marginTop: "4px" }} />

      <Tooltip arrow title="Edit Attendance">
        <Button
          size="sm"
          sx={{
            fontSize: "10px",
            minHeight: "unset",
            height: "20px",
            alignSelf: "center",
            "& .MuiSvgIcon-root": {
              fontSize: "13px",
            },
            margin: "5px",
          }}
          startDecorator={<EditIcon></EditIcon>}
          onClick={()=>onHandleEditClick(value as string)}
        >
          EDIT
        </Button>
      </Tooltip>
    </Box>
  );
});

FormattedInOutCell.displayName="FormattedInOutCell";

const Ems_emp_prov_mont_atten_list_sgm = () => {

  const[segmentProp,setSegmentProp] = React.useState({
    isEditPopupVisible:false,
    selectedValue:""
  })

  const rowData = [
    {
      "01 May 2025": null,
      "02 May 2025":
        "IN_ID : 14#IN : 2025-05-06 13:20$OUT_ID : 15#OUT: 2025-05-06 13:42@IN_ID : 16#IN : 2025-05-06 13:45$OUT_ID : 17#OUT: 2025-05-06 13:49@IN_ID : 18#IN : 2025-05-06 13:59$OUT_ID : 19#OUT: 2025-05-06 14:03@IN_ID : 20#IN : 2025-05-06 14:38$OUT_ID : 21#OUT: 2025-05-06 14:42@IN_ID : 22#IN : 2025-05-06 14:46$OUT_ID : 23#OUT: 2025-05-06 14:49@IN_ID : 24#IN : 2025-05-06 15:06$OUT_ID : 25#OUT: 2025-05-06 15:22",
      "03 May 2025": null,
      "04 May 2025": null,
      "05 May 2025": null,
      "06 May 2025":
        "IN_ID : 14#IN : 2025-05-06 13:20$OUT_ID : 15#OUT: 2025-05-06 13:42@IN_ID : 16#IN : 2025-05-06 13:45$OUT_ID : 17#OUT: 2025-05-06 13:49@IN_ID : 18#IN : 2025-05-06 13:59$OUT_ID : 19#OUT: 2025-05-06 14:03@IN_ID : 20#IN : 2025-05-06 14:38$OUT_ID : 21#OUT: 2025-05-06 14:42@IN_ID : 22#IN : 2025-05-06 14:46$OUT_ID : 23#OUT: 2025-05-06 14:49@IN_ID : 24#IN : 2025-05-06 15:06$OUT_ID : 25#OUT: 2025-05-06 15:22",
      "07 May 2025": null,
      "08 May 2025": null,
      "09 May 2025": null,
      "10 May 2025": null,
      "11 May 2025": null,
      "12 May 2025": null,
      "13 May 2025": null,
      "14 May 2025": null,
      "15 May 2025": null,
      "16 May 2025": null,
      "17 May 2025": null,
      "18 May 2025": null,
      "19 May 2025": null,
      "20 May 2025": null,
      "21 May 2025": null,
      "22 May 2025": null,
      "23 May 2025": null,
      "24 May 2025": null,
      "25 May 2025": null,
      "26 May 2025": null,
      "27 May 2025": null,
      "28 May 2025": null,
      "29 May 2025": null,
      "30 May 2025": null,
      "31 May 2025": null,
    },
  ];

  const data = rowData[0];

  const onHandleEditClick = React.useCallback((value:string)=>{
    setSegmentProp((prev)=>({...prev,selectedValue:value,isEditPopupVisible:true}));
  },[])

    const onHandlePopupClose = React.useCallback(()=>{
    setSegmentProp((prev)=>({...prev,selectedValue:"",isEditPopupVisible:false}));
  },[])

  return (
    <Box p={2}>
      <Grid
        container
        sx={{
          gap: "13px",
        }}
      >
        {Object.entries(data).map(([date, entry], index) => {
          console.log("container-", entry);

          if (entry && entry !== "") {
            return (
              <Grid
                key={`${date}_${entry}`}
                xs={12}
                sm={6}
                md={3}
                sx={{
                  border: "1px solid #007475",
                  borderRadius: "5px",
                  padding: "7px",
                  paddingBottom: "0px",
                }}
              >
                <Tooltip arrow title="Attendance Date">
                  <ListItemDecorator sx={{ columnGap: "5px" }}>
                    <CalendarMonthIcon
                      fontSize="small"
                      sx={{ color: "#007475" }}
                    />
                    {
                      <FormLabelAT
                        sx={{
                          ...colorTealCss,
                          display: "contents",
                          fontSize: "14px",
                        }}
                      >
                        {date}
                      </FormLabelAT>
                    }
                  </ListItemDecorator>
                </Tooltip>

                <ListDivider
                  inset="startContent"
                  sx={{ marginBottom: "7px" }}
                />
                <FormattedInOutCell 
                value={entry}
                onHandleEditClick={onHandleEditClick}
                ></FormattedInOutCell>
              </Grid>
            );
          }
        })}
      </Grid>
    </Box>
  );
};

export default React.memo(Ems_emp_prov_mont_atten_list_sgm);
Ems_emp_prov_mont_atten_list_sgm.displayName =
  "Ems_emp_prov_mont_atten_list_sgm";
