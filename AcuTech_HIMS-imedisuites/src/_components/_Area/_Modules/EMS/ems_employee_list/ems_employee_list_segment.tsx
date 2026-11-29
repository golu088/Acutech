//@ts-nocheck
//@ts-ignore
import * as React from "react"
import { Avatar, Button, Divider, Grid, Typography, Card, Tooltip, CardContent, Box, Stack } from "@mui/joy"
import { CardActions } from "@mui/material"
import { deepOrange, red } from "@mui/material/colors"
import { useRouter } from "next/navigation"

import ReactCardFlip from "react-card-flip"
import { FormProvider, useForm } from "react-hook-form"
import EditIcon from "@mui/icons-material/Edit";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1"
import TextAreaRF from "@acutech_lib/TextAreaRF"
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ReadMoreIcon from "@mui/icons-material/ReadMore";
import { GridComponents, Virtuoso, VirtuosoGrid } from "react-virtuoso"
import { IRegistrationFormTabDetails } from "./Iems_employee_list"

interface IList {
  id: number;
  value: string;
}

interface IServiceProviderList {
  request_service_id: number;
  request_service_provider: string;
}

interface IEmployeeList {
  employee_id: number;
  request_service_id: number | null;
  request_service_provider: string;
  employee_code: string;
  location_name: string;
  full_name: string;
  avtar: string;
  gender_id: number;
  gender: string;
  age: string;
  religion: string;
  primary_language: string;
  secondary_language: string;
  aadhar_number: string;
  experience_id: number;
  experience: string;
  degree_label: string;
  email: string;
  cell_phone: string;
  user_type_id: number | null;
  flag?: number | null;
}

interface IUserType {
  user_type_id: number;
  user_type: string;
  display_name: string;
  description: string;
  status: boolean;
}
interface IEmployeeProps {

  employee_id: number;
  employee_name: string;
  employee_code: string;
  status_new: boolean;
  cellphone: string;
  email: string | null;
  job_title: string;
  degree: string | null;
  gender: string;
  specialization_type: string | null;
  state_name: string | null;
  first_name: string;
  middle_name: string;
  age: string;
  salutation: string;
  primary_language: string | null,
  secondary_language: string | null

}
interface IProps {
  EmployeeList: IEmployeeProps[]
  tab_employee_list_segment: IRegistrationFormTabDetails | undefined;
}
interface IGridComponent {
  style: React.CSSProperties;
  children: React.ReactNode;
}
interface Iitem {

  employeeId: number;
  employeeName: string;
  employeeCode: string;
  statusNew: boolean;
  cellphone: string;
  email: string;
  jobTitle: string;
  degree: string | null;
  gender: string;
  providerType: string;
  stateName: string | null;
  firstName: string;
  middleName: string;
  age: string;
  salutation: string;
  empTypeDesc: string;
  primaryLanguage: string | null;
  secondaryLanguage: string | null;

}
interface MyWrapperProps {
  item: Iitem;
  index: number;
}

const gridListComponent = (
  {
    ref,
    style,
    children,
    ...props
  }: IGridComponent & {
    ref: React.RefObject<HTMLDivElement>;
  }
) => (<Box
  about="box"
  ref={ref}

  {...props}
  style={{
    display: "flex",
    flexWrap: "wrap",

    ...style,
    paddingTop: '3px'
  }}
  sx={{
    '--Grid-columns': '12',
    '--Grid-columnSpacing': '15px',
    '--Grid-rowSpacing': '15px',
    'flex-direction': 'row',
    'min-width': '50px',
    'box-sizing': 'border-box',
    p: 1
  }}
>
  {children}
</Box>);
gridListComponent.displayName = "gridListComponent";

// const gridComponents = {
//   List: gridListComponent,

//   Item: ({ children, ...props }: IGridComponent) => (
//     <Grid {...props} sm={4} xs={12} md={4}> {children} </Grid>
//   )
// };
const GridList = (
  {
    ref,
    style,
    children,
    ...props
  }: IGridComponent & {
    ref: React.RefObject<HTMLDivElement>;
  }
) => (<div

  ref={ref}
  {...props}
  style={{
    display: "flex",
    flexWrap: "wrap",
    ...style,
  }}
>
  {children}
</div>)
GridList.displayName = "List";

const gridComponents = {
  List: GridList,
  Item: ({ children, ...props }: IGridComponent) => (
    <Grid {...props} sx={{ display: "flex", flex: "1 1 auto" }}> {children} </Grid>
  ),


}

const ItemWrapper = ({ children, ...props }: IGridComponent) => (
  <div
    {...props}
    style={{
      display: "flex",
      flex: "1 1 auto",
      /// textAlign: "center",
      //padding: "1rem 1rem",
      //  border: "1px solid gray",
      //whiteSpace: "nowrap",
    }}
  >
    {children}
  </div>
);
// const ItemWrapper = ({ children, ...props }) => (
//   <div
//     {...props}
//     style={{
//       display: "flex",
//       flex: 1,
//       textAlign: "center",
//       padding: "1rem 1rem",
//       border: "1px solid gray",
//       whiteSpace: "nowrap",
//     }}
//   >
//     {children}
//   </div>
// );

const Ems_employee_list_segment = (props: IProps) => {
  const router = useRouter();
  const column = props?.tab_employee_list_segment?.columns
  // const { user } = useUser({ redirectTo: false });
  const employeeListMemo = React.useMemo(() => {
    return props.EmployeeList;
  }, [props.EmployeeList]);
  const [flipedIndex, setFlipedIndex] = React.useState(-1);
  const initValues = {
    gender_id: 0,
    request_service_id: 0,
    searchText: "",
    experience_id: 0,
    user_type_id: 0,
    specialization_type_id: 0,
  };
  const formMethods = useForm({
    defaultValues: initValues,
  });
  const { getValues, watch } = formMethods;
  const selectedGender = watch("gender_id");
  const selectedService = watch("request_service_id");
  const searchEmployee = watch("searchText");
  const selectedExperience = watch("experience_id");
  const selectedUserType = watch("user_type_id");
  const selectedSpecializationTypeId = watch("specialization_type_id");
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    alert(JSON.stringify(getValues()));
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  const getStatusValues = async (flag: any) => {
    //let res = await GetStatusValuesEP(flag);
    // if (res.status === enumHttpData.OK) {
    //   if (flag === "Gender") {
    //     setGenderList(res.body as IList[]);
    //   } else if (flag === "Experience") {
    //     setExperienceList(res.body as IList[]);
    //   }
    // }
  };
  const handleViewClick = React.useCallback(
    (vemp?: any) => {

      try {
        if (vemp && vemp.employee_id) {
          //router.push(`/EMS/ems_employee_master_form?Employee_id=${encodeURIComponent(btoa(vemp.employee_id as string))}`);
          router.push(`/EMS/ems_employee_master_form?Employee_id=${vemp.employee_id}`);

        } else {
          //router.push(`/EMS/ems_employee_master_form/${encodeURIComponent(btoa("0"))}`);
          //router.push(`/EMS/ems_employee_master_form/${encodeURIComponent(btoa("0"))}`);

        }
      } catch (es) { }
    },
    [router]
  );
  const handleOnShowMore = React.useCallback(
    (index: number) => {
      if (flipedIndex === index) {
        setFlipedIndex(-1);
      } else {
        setFlipedIndex(index);
      }
    },
    [flipedIndex]
  );




  console.log("EmployeeListList", employeeListMemo)
  function MyWrapper({ item, index }: any) {/// To do Later Raja
    return (
      <Card

        sx={{
          minHeight: 200,
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: flipedIndex === index ? "#fff8e1" : undefined,
          padding: "unset",
          margin: "unset",
          overflow: "hidden",
          flex: "1 1 auto",

        }}
        //elevation={3}
        variant="outlined"
      >

        <Box sx={{ p: 1, flexGrow: 1 }}>
          <Box
            sx={{
              //   position: 'relative', '&::before': {
              //           content: '""',
              //           position: 'absolute',
              //           top: 100,
              //           left: 0,
              //           bottom: 0,
              //           right: 0,
              //           m: '-2px',
              //          borderRadius: '50%',

              //                     },
              paddingBottom: "10px"
            }}
          >
            <Stack
              direction={"row"}
              style={{
                alignItems: "center",
                justifyContent: "flex-start",
              }}
              spacing={2}
            >
              <Avatar sx={{
                bgcolor: deepOrange[500],
                color: "#ffffff",
                width: 40,
                height: 40,
                fontSize: "15px",
                fontWeight: 400,
                alignItems: "center",
              }} >
                {item?.first_name ? item?.first_name?.charAt(0).toUpperCase() : ""}
                {item?.middle_name ? item?.middle_name?.charAt(0).toUpperCase() : ""}
              </Avatar>

              <Stack

                direction={"column"}
                style={{ textAlign: "start" }}
              >
                <Tooltip fontSize={"md"} title={item.employee_name}>
                  <Typography fontSize={"14px"} textOverflow="ellipsis" whiteSpace="nowrap" overflow="hidden">
                    {item.salutation} {item.first_name} {item.middle_name}
                  </Typography>

                </Tooltip>
                <Typography fontSize={"12px"}>
                  {item.employee_code}
                </Typography>
              </Stack>

            </Stack>
          </Box>
          <React.Fragment>
            <ReactCardFlip isFlipped={flipedIndex === index}>
              <Box>
                {item.provider_type ? (
                  <Box>
                    <Typography fontSize={"14px"}>
                      {column?.lbl_provider_type?.column_display_name_1}
                      <span >{item.provider_type}</span>
                    </Typography>
                  </Box>
                ) : (
                  <React.Fragment>

                    <Box>
                      <Typography fontSize={"14px"}>
                        Type :
                        <span >{"EMP"}</span>
                      </Typography>
                    </Box>

                  </React.Fragment>
                )}
                {item.gender && item.age ? (
                  <Box>
                    <Typography fontSize={"14px"}>
                      {column?.lbl_gender?.column_display_name_1}
                      <span
                        className={
                          item.gender === "Female"
                            ? "font-weight-bold text-danger"
                            : "font-weight-bold text-primary"
                        }
                      >
                        {item.gender}, {item.age}
                      </span>
                    </Typography>
                  </Box>
                ) : ""}
                <Box>

                  <Typography fontSize={"14px"}>
                    {column?.lbl_location?.column_display_name_1}
                    <span className={"font-weight-bold"}>{"Bihar"}</span>
                  </Typography>
                </Box>
                <Box>
                  <Typography fontSize={"14px"} >  {column?.lbl_Identity?.column_display_name_1}{"221450240070"}</Typography>
                </Box>
                <Box>
                  <Typography fontSize={"14px"}>{column?.lbl_qualification?.column_display_name_1} {item.degree}</Typography>
                </Box>
                <Box>
                  <Typography fontSize={"14px"}>{column?.lbl_experience?.column_display_name_1} {"1"}</Typography>
                </Box>
              </Box>
              <Box>
                <Box>
                  <Typography fontSize={"14px"} >{column?.lbl_cellphone?.column_display_name_1} {item.cellphone}</Typography>
                </Box>
                <Box>
                  <Typography fontSize={"14px"}>{column?.lbl_email?.column_display_name_1} {item.email}</Typography>
                </Box>
                {item.primary_language && item.secondary_language ? (
                  <Box>
                    <Typography fontSize={"14px"}>
                      {column?.lbl_language?.column_display_name_1} {item.primary_language},{item.secondary_language}
                    </Typography>
                  </Box>) : ""}
                {item.specialization_type ? (
                  <Box>
                    <Typography fontSize={"14px"}>Specialization : {item.specialization_type}</Typography>
                  </Box>) : ""}

              </Box>
            </ReactCardFlip>
          </React.Fragment>

        </Box>
        <CardActions>
          <Button
            size="sm"

            startDecorator={<EditIcon />}
            onClick={() => {
              handleViewClick(item);
            }}
          >
            Edit
          </Button>
          <Divider  ></Divider>
          <Button
            size="sm"
            fullWidth

            startDecorator={flipedIndex === index ? <ArrowBackIcon></ArrowBackIcon> : <ReadMoreIcon></ReadMoreIcon>}
            onClick={() => {
              handleOnShowMore(index);
            }}
          >
            {flipedIndex === index ? "Show Less" : "Show More"}
          </Button>
        </CardActions>
      </Card>)
  }

  console.log("EmployeeListList", employeeListMemo)
  return (
    <React.Fragment>
      {employeeListMemo?.length > 0 ? (
        <VirtuosoGrid<IEmployeeProps>
          data={employeeListMemo}
          about='VirtuosoGrid<IEmployeeProps[]>'
          totalCount={employeeListMemo.length}
          components={gridComponents as GridComponents}
          style={{
            height: 500,
          }}

          itemContent={(index, item) => <ItemWrapper> <MyWrapper index={index} item={item}></MyWrapper></ItemWrapper>}

        ></VirtuosoGrid>
      ) : <center> {"Data not found "}</center>}
    </React.Fragment>

  );

}
export default React.memo(Ems_employee_list_segment);
Ems_employee_list_segment.displayName = 'Ems_employee_list_segment';