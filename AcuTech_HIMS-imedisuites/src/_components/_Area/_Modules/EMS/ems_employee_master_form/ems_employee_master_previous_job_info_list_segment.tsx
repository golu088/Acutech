import { Grid, Stack, Table, Typography } from "@mui/joy"
import * as React from "react"

interface Idetails {


    txt_company_name: string;
    txt_job_title: string;
    dt_joining: string;
    dt_leaving: string;
    txt_Response: string;
    txt_rea_leaving: string;
    ddl_state: number;
    ddl_district: number;
    txt_pin: string;
    txt_city: string;
    txt_work_deatil: string;
    txt_address: string;

}
interface Iprops {


    billList:Idetails[]

}


const Ems_employee_master_previous_job_info_list_segment = (
    {
        ref,
        ...props
    }: Iprops & {
        ref: React.RefObject<unknown>;
    }
) => { 
    const [stripe, setStripe] = React.useState("odd");
    console.log("billList", props?.billList.length)

    React.useEffect(() => { } ,[props?.billList])
    return (
        <Grid xs={12} sm={12} md={12} sx={{ paddingTop: "10px" }}>

            <Table
                className="list_table"
                size="sm"
                aria-label="striped table"
                stripe={stripe}
                borderAxis="xBetween"

            >
                <thead //style={{ display: display }}
                >

                    <tr>
                        
                            <th scope="col" style={{ width: 140 }}>
                            {"Company Name" }
                            </th>
                   
                            <th scope="col" style={{ width: 110 }}>
                            {"Job Title"}
                            </th>

                        
                        <th scope="col" style={{ width: 110 }}>
                            { "Joining Date"}
                              
                            </th>
                        <th scope="col" style={{ width: 110 }}>
                            {"Leaving Date"}

                        </th>
                        <th scope="col" style={{ width: 110 }}>
                            {"State"}

                        </th>
                        
                          
                    </tr>
                </thead>

                <tbody>
                    {...props?.billList.map((item, index) => (
                        <tr key={index} >
                     

                            <td data-label="Company Name">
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
                                                direction={"column"}
                                                style={{ textAlign: "start" }}
                                            >
                                                <Typography fontSize={11}>

                                                {item?.txt_company_name}
                                                </Typography>
                                            </Stack>
                                        </Stack>
                                    </td>
                                </td> 
                        
                        




                        </tr>
                ))} 
                </tbody>
            </Table>




        </Grid>

)

}
export default React.memo(Ems_employee_master_previous_job_info_list_segment)
Ems_employee_master_previous_job_info_list_segment.displayName ='Ems_employee_master_previous_job_info_list_segment'