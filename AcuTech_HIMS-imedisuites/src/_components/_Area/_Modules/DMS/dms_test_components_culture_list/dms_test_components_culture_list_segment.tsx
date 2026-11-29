"use client";
import { CSSListTextStyleTitle1 } from "@acutech_appearance/customStyle";
import { iconSize_15px } from "@acutech_appearance/iconSize";
import "@acutech_appearance/responsive_tabel.css";
import EditIcon from '@mui/icons-material/Edit';
import ListIcon from '@mui/icons-material/List';
import { Avatar, IconButton, Stack, Table, Typography } from "@mui/joy";
import { deepOrange } from "@mui/material/colors";
import { useRouter } from "next/navigation";
import * as React from "react";
import LayoutSet1 from "../../../../_Layouts/LayoutSet1";
import { IProps } from "./Idms_test_components_culture_list_section";
// import { ListLoadingCenter1CSS } from "@acutech_appearance/customStyle";


interface IListApiData {
	test_component_id: number,
	status: boolean,
	test_component_print_name: string,
	culture_code: number,
	culture_test_header_id: number


}
const Dms_test_components_culture_list_segment = (
    {
        ref,
        ...props
    }: IProps & {
        ref?: React.RefObject<unknown>;
    }
) => {
	const tab_culture_list = props?.tab_culture_list;
	const columns = props?.tab_culture_list?.columns;
	const [stripe, setStripe] = React.useState("odd");

	const router = useRouter()
	const handleOnEdit = (data: IListApiData) => {

		router.push(
			`/DMS/dms_test_components_culture_form?test_component_id=${data?.test_component_id}&header_id=${data?.culture_test_header_id}`
		)
	}
	return (
		<LayoutSet1
			widgetIcon={<ListIcon sx={{ color: '#007475' }}></ListIcon>}
			title={tab_culture_list?.tab_display_name_1}

		>
			<Table
				className="list_table"
				size="sm"
				aria-label="striped table"
				stripe={stripe}
				borderAxis="xBetween"
			>

				<thead>
					<tr>
						{
							columns?.lbl_sl?.column_visibility && (
								<th>{columns?.lbl_sl?.column_display_name_1}</th>
							)
						}
						{
							columns?.lbl_test_component_print_name?.column_visibility && (
								<th>{columns?.lbl_test_component_print_name?.column_display_name_1}</th>
							)
						}
						{
							columns?.lbl_culture_code?.column_visibility && (
								<th>{columns?.lbl_culture_code?.column_display_name_1}</th>
							)
						}


						{
							columns?.lbl_status?.column_visibility && (
								<th>{columns?.lbl_status?.column_display_name_1}</th>
							)
						}

						{
							columns?.lbl_action?.column_visibility && (
								<th>{columns?.lbl_action?.column_display_name_1}</th>
							)
						}

					</tr>
				</thead>
				<tbody>
					{
						props?.cultureTestList?.map((item: IListApiData, index: number) => (
							<tr key={item.test_component_id}>
								{
									columns?.lbl_sl?.column_visibility && (
										<td data-label={columns?.lbl_sl?.column_display_name_1}>{index + 1}</td>
									)
								}
								{
									columns?.lbl_test_component_print_name?.column_visibility && (
										<td data-label={columns?.lbl_test_component_print_name?.column_display_name_1}>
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
														gap={1}
														style={{ textAlign: "center" }}
													>
														<Avatar sx={{
															bgcolor: deepOrange[500],
															color: "#ffffff",
															width: {
																xs:20,
																sm:30
															},
															height: {
																xs:20,
																sm:30
															},
															fontSize: "12px",
															fontWeight: 400,
															alignItems: "center",
														}}>
															{item.test_component_print_name.charAt(0)}
														</Avatar>
														<Typography
															sx={{ ...CSSListTextStyleTitle1, alignSelf: "center" }}>
															{item.test_component_print_name}
														</Typography>
													</Stack>
												</Stack>
											</td>
										</td>
									)}
								{
									
									columns?.lbl_culture_code?.column_visibility && (
										<td data-label={columns?.lbl_culture_code?.column_display_name_1}>{item.culture_code}</td>
									)
								}


								{
									columns?.lbl_status?.column_visibility && (
										<td data-label={columns?.lbl_status?.column_display_name_1}>{item.status == true ? <Typography>Active</Typography> : <Typography>Inactive</Typography>}</td>
									)
								}

								{
									columns?.lbl_action?.column_visibility && (
										<td data-label={columns?.lbl_action?.column_display_name_1}> <IconButton
											title={"Edit"}
											sx={{
												minHeight: "1.6rem",
												width: "20px",
											}}
											onClick={() => {
												handleOnEdit(item)
											}}
											size="sm"
											variant="solid"
										>
											<EditIcon sx={{ ...iconSize_15px }} />

										</IconButton></td>
									)
								}




							</tr>
						))
					}
				</tbody>
			</Table>
		</LayoutSet1 >
	)
}

export default React.memo(Dms_test_components_culture_list_segment);
Dms_test_components_culture_list_segment.displayName = "Dms_test_components_culture_list_segment"