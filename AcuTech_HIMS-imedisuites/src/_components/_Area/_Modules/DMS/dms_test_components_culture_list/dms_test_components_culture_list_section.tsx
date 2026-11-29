import React from 'react';
import { Button, Grid, Stack, Option, IconButton } from '@mui/joy';
import { GetUserFormRuleEP } from '@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB';
import { useQuery } from '@tanstack/react-query';
import { FormProvider, useForm } from 'react-hook-form';
import ActionContainer from '@acutech_CONTAINTER/ActionContainer';
import ButtonContainer, { buttonCodes } from '@acutech_CONTAINTER/ButtonContainer';
import { containerSpacing1CSS, headerStackFluid1CSS } from '@acutech_appearance/customStyle';
import Loader1 from '../../../../_Layouts/Loader1';
import { v4 as uuidv4 } from "uuid";
import ReplayIcon from '@mui/icons-material/Replay';
import { useRouter } from 'next/navigation';
import { GetSupplierListEP } from '@acutech_WEP_MASTER/HCS/pus_suppliersWEB/pus_suppliersWEB';
import InputRF from '@acutech_lib/InputRF';
import DatePickerRF from '@acutech_lib/DatePickerRF';
import SwitchRF from '@acutech_lib/SwitchRF';
import SelectRF from '@acutech_lib/SelectRF';
import { GetSupplierTypesEP } from '@acutech_WEP_GLOBAL/PUS/pus_suppliersWEB/pus_suppliers';
import { FormLabelAT } from '@acutech_lib/FormLabelAT';
import SearchIcon from '@mui/icons-material/Search';
import ClearAllIcon from '@mui/icons-material/ClearAll';
import { CustomPageLoadError } from '@acutech_utils/uErrors/CustomPageLoadError';
import { ErrorBoundary } from 'react-error-boundary';
import CommonSubheaderButton1 from "../../../../_Layouts/CommonSubheaderButton1";
import Dms_test_components_culture_list_segment from "./dms_test_components_culture_list_segment";
import { ICultureListTabs } from "./Idms_test_components_culture_list_section";
import { Save } from "@mui/icons-material";
import { GetCultureTestHeadersListEP } from '@acutech_WEP_MASTER/DMS/dms_culture_test_component_listWEP/dms_test_culture_component_listWEP';
import { useCheckAuthentication } from '@acutech_hooks/useAuthentication';

interface IinitValues {
	// ddl_supplier_type: string,
	from_date: Date | null,
	to_date: Date | null,
	txt_search_key: string,
	swt_status: boolean
}
const initValues: IinitValues = {
	// ddl_supplier_type: '',
	from_date: null,
	to_date: null,
	txt_search_key: "",
	swt_status: true
};
const Dms_test_components_culture_list_section = () => {
	const { SessionUser, isAuthLoading } = useCheckAuthentication();
	const [sectionProperty, setSectionProperties] = React.useState({
		isNewLoading: false,
		isSavingLoading: false,
		sectionKey: uuidv4()
	});

	const formMethods = useForm({
		defaultValues: initValues,
	});
	const {
		getValues,
		reset,
		handleSubmit,
		watch,
		setValue,
		control,
		register,
	
		formState: { isValid: fromIsValid },
	  } = formMethods;
	const router = useRouter()
	const onHandleButtonClick = (flag: string, value: string): void => {
		if (flag == 'NEW') {


			router.push(
				`/DMS/dms_test_components_culture_form`
			)


		}
	};
	const {
		isLoading: isFormLoading,
		error: formError,
		data: formData,
		isFetching: isFormFetching,
		isRefetching: isFormRefetching,
		refetch: formref,
		isError: isFormError,
	} = useQuery({
		queryKey: ["CultureListKey"],
		refetchOnWindowFocus: false,
		queryFn: async () => {

			let res = await GetUserFormRuleEP("dms_test_components_culture_list");

			if (res) {
				return res.data[0];
			} else {
				return {};
			}
		},
	});
	const segmentColValues: ICultureListTabs | undefined = React.useMemo(() => {

		const segmentValues: ICultureListTabs = {};

		if (!isFormError && (formData)) {

			for (const [key, value] of Object.entries(formData)) {

				if (Array.isArray(value)) {

					for (const f_tabs of value) {

						segmentValues[f_tabs.tab_internal_control_id as unknown as "tab_culture_list"] = f_tabs;

						for (const c_tabs of Object.entries(f_tabs)) {

							var ccl = new Map();
							if (Array.isArray(c_tabs[1])) {
								for (const f_ccl of c_tabs[1]) {
									ccl.set(f_ccl.column_internal_control_id, f_ccl);
								}
								if (segmentValues) {

									segmentValues[f_tabs?.tab_internal_control_id as unknown as "tab_culture_list"]!.columns = Object.fromEntries(ccl);
								}

							}
						}
					}
				}
			}
			return {
				...segmentValues as ICultureListTabs,
				column_form_rule_id: formData?.column_form_rule_id as Number,
				form_name: formData?.form_name as string,
				display_name: formData?.display_name as string
			} as ICultureListTabs;
		}

	}, [formData]);
	  const {
		isLoading: iscultureTestListLoading,
		error: cultureTestListError,
		data: cultureTestList,
		isFetching: isSupplierListFetching,
		isError: iscultureTestListError,
		isRefetching: iscultureTestListRefetching,
		refetch: cultureTestRefetch
	  } = useQuery({
		queryKey: ['CultureTestListKey'],
		queryFn: async () => {
		  const vValues = getValues();
		  return await GetCultureTestHeadersListEP(vValues.from_date?.toLocaleString() ?? '', vValues.to_date?.toLocaleString() ?? '', vValues.txt_search_key, vValues.swt_status, SessionUser?.org_id, SessionUser?.installation_id)
		},
	  })
	  const handleOnSearchClick = () => {
		cultureTestRefetch()
	
	  }
	  const handleOnClear = () => {
		reset({ ...initValues })
	  }
	  if (isFormLoading === true && isFormError === false) {
		return <Loader1 msg={isFormLoading === true ? "Loading..." : "Checking.."}></Loader1>
	  }
 const handleOnSubheaderButtonClick = (flag: buttonCodes, value: string) => {
	if (flag === "NEW") {
		router.push(
			`/DMS/dms_test_components_culture_form`
		)
	}

  };

	return (
	
		<FormProvider {...formMethods}>
			{isFormError ? (
				<Button sx={{ alignSelf: "center", my: 1, mx: 1 }} startDecorator={<ReplayIcon></ReplayIcon>} variant='soft' loading={isFormLoading || isFormFetching || isFormRefetching} color='warning' onClick={() => {
					setSectionProperties(prev => ({ ...prev, sectionKey: uuidv4() }))
				}}>Reload</Button>
			) : (
				<Stack sx={{ flexDirection: "row", gap: '12px' }}>
					<ErrorBoundary fallback={<div>Something went wrong...!</div>}>
						<Stack sx={{ flexDirection: "column", gap: '12px' }}>
							<ActionContainer renderFilters={undefined} renderMain={
								<Grid container xs={12} spacing={1}>
									<Grid xs={12} sm={3} md={2}>
										<Stack
											direction={"column"}
											sx={{
												display: "flex",
											}}
										>
											<FormLabelAT>Status</FormLabelAT>
											<SwitchRF
												sx={{ display: "flex", alignSelf: "start" }}
												size="sm"
												name="swt_status"
												startDecorator={"Inactive"}
												endDecorator={"Active"}
											/>
										</Stack>
									</Grid>
									{/* <Grid xs={12} sm={3} md={2}>
										<SelectRF name='ddl_supplier_type' label='Supplier Type'>
											{
												supplierTypes?.data?.map((data: { supplier_type_id: number, supplier_type_code: string }) =>
													<Option key={data.supplier_type_id} value={data.supplier_type_id}>{data.supplier_type_code}</Option>
												)
											}
										</SelectRF>
									</Grid> */}
									<Grid xs={12} sm={3} md={3}>
										<DatePickerRF
											label="From "
											name="from_date"
											format="dd/MM/yyyy"
											inputFormat="dd/MM/yyyy"
											formControlSx={{ width: '100%' }}
										/>
									</Grid>
									<Grid xs={12} sm={3} md={3}>
										<DatePickerRF
											label="To"
											name="to_date"
											format="dd/MM/yyyy"
											inputFormat="dd/MM/yyyy"
											formControlSx={{ width: '100%' }}
										/>
									</Grid>
									<Grid xs={12} sm={6} md={2}>
										<InputRF
											fullWidth
											name="txt_search_key"
											label="Search"
											type="text"
										></InputRF>
									</Grid>
									<Grid xs={12} md={2} sm={6}>
										<Stack
											marginTop={2}
											spacing={2}
											direction="row"
											height={"28px"}
										>

											<Button
												// sx={{ padding: "5px 10px" }}
												size="sm"
												title="Search"
												onClick={handleOnSearchClick}
												loading={isSupplierListFetching}
												variant="soft"
												color="warning"
												startDecorator={<SearchIcon />}
											>
												Search
											</Button>

											<IconButton
												// sx={{ padding: "5px 10px" }}
												variant="soft"
												color="danger"
												title="Clear"
												size="sm"
											>
												<ClearAllIcon onClick={handleOnClear}></ClearAllIcon>
											</IconButton>
										</Stack>
									</Grid>
								</Grid>
							}>
								{/* <Divider></Divider> */}

								<Stack about="actionstack" sx={headerStackFluid1CSS}>

									<ButtonContainer P_ButtonSet={{ isNewVisible: true }}
										handleOnSubheaderButtonClick={handleOnSubheaderButtonClick}
									>

									</ButtonContainer>
								</Stack>


							</ActionContainer>
							<Grid key={sectionProperty.sectionKey} container sx={{ ...containerSpacing1CSS }}>
								{segmentColValues?.tab_culture_list?.tab_visibility && (
									<Grid sm={12} md={12} xs={12}>
										{/* <Pus_supplier_list_segment tab_supplier_list={segmentColValues?.tab_supplier_list} supplierList={supplierList?.data ?? []}>
										</Pus_supplier_list_segment> */}
										<Dms_test_components_culture_list_segment tab_culture_list={segmentColValues?.tab_culture_list} cultureTestList={cultureTestList?.data ?? []} />
									</Grid>

								)}
							</Grid>
						</Stack>
					</ErrorBoundary>
				</Stack >
			)}
		</FormProvider >

	)
}

export default React.memo(Dms_test_components_culture_list_section);
Dms_test_components_culture_list_section.displayName = "Dms_test_components_culture_list_section";