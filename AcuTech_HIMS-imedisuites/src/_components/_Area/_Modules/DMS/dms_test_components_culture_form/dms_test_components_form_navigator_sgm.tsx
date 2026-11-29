import { containerSpacing2CSS } from '@acutech_appearance/customStyle';
import InputRF from '@acutech_lib/InputRF';
import SelectRF from '@acutech_lib/SelectRF';
import { AV_FadeInOut } from '@acutech_utils/AnimationVariant';
import { Avatar, Box, Button, Grid, IconButton, List, ListDivider, ListItem, ListItemButton, ListItemContent, ListItemDecorator, ListItemProps, Option, Stack, Typography } from '@mui/joy';
import { useQuery } from '@tanstack/react-query';
import { AnimatePresence, motion } from 'framer-motion';
import React from 'react'
import { FormProvider, useForm } from 'react-hook-form';
import SearchIcon from '@mui/icons-material/Search';
import ClearAllIcon from '@mui/icons-material/ClearAll';
import { Components, Virtuoso } from 'react-virtuoso';
import { useRouter } from 'next/navigation';
import { deepOrange } from "@mui/material/colors"
import { GetCultureTestHeadersListEP } from '@acutech_WEP_MASTER/DMS/dms_culture_test_component_listWEP/dms_test_culture_component_listWEP';

type MUIComponentsListProps = {
	style?: React.CSSProperties;
	children: React.ReactNode;
};
const MUIComponentsList = (
    {
        ref: listRef,
        style,
        children
    }: MUIComponentsListProps & {
        ref: React.RefObject<HTMLDivElement>;
    }
) => {
	return (
		<List size="sm" style={{ padding: 0, ...style, margin: 0, '--ListItemDecorator-size': '56px' } as React.CSSProperties} component="div" ref={listRef}>
			{children}
		</List>
	)
};

MUIComponentsList.displayName = 'MUIComponentsList';
type MUIComponentsItemProps = {
	children?: React.ReactNode;
} & ListItemProps;
const MUIComponents = {
	List: MUIComponentsList,

	Item: ({ children, ...props }: MUIComponentsItemProps) => {
		return (

			<React.Fragment>


				<ListItem component="div" {...props} style={{ margin: 0 }}>


					{children}


				</ListItem>
				<ListDivider inset={'gutter'} />
			</React.Fragment>
		)
	},


} as Components;
type IonHandleItemClick = {
	onHandleItemClick: (pCultureID: number) => void
}
const Dms_test_component_form_navigator_sgm = (
    {
        ref,
        onHandleItemClick
    }: IonHandleItemClick & {
        ref: React.RefObject<unknown>;
    }
) => {
	const router = useRouter();
	const formMethods = useForm({
		mode: "onBlur",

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

	const [segmentProperties, setSegmentProperty] = React.useState({
		navFlag: "LOADED",
		navLabel: "Searching..",
		forceKey: +new Date()

	});

	const {
		isLoading: isCultureListLoading,
		error: cultureListError,
		data: GetCultureTestHeadersList,
		isFetching: isCultureListFetching,
		isError: isCultureListError,
		isRefetching: isCultureListRefetching,
		refetch: refetchCultureList
	} = useQuery({
		queryKey: ['GetCultureTestListKey'],
		queryFn: async () => {
			const vValues = getValues();
			return await GetCultureTestHeadersListEP(vValues.from_date?.toLocaleString() ?? '', vValues.to_date?.toLocaleString() ?? '', vValues.txt_search_key,true, 5, 1)
		},
	})


	const handleOnSearchClick = () => {
		refetchCultureList();
	}
 React.useImperativeHandle(
		ref,
		() => ({
			getData: async () => {
				 refetchCultureList();
				 
			},
		}),
		[refetchCultureList]
	)

	React.useEffect(() => {
		if (isCultureListLoading || isCultureListFetching) {
			setSegmentProperty((prev) => ({ ...prev, navLabel: "Loading...", navFlag: "LOAD", forceKey: +new Date() }));
		} else if (isCultureListError === true) {
			setSegmentProperty((prev) => ({ ...prev, navLabel: `Something Went Wrong`, navFlag: "ERROR", forceKey: +new Date() }));
		}
		else if (isCultureListFetching === false) {
			setSegmentProperty((prev) => ({ ...prev, navLabel: `Count : ${GetCultureTestHeadersList.data ? GetCultureTestHeadersList.data.length : 0}`, navFlag: "LOADED", forceKey: +new Date() }));
		}

	}, [isCultureListLoading, isCultureListFetching, GetCultureTestHeadersList]);

	const handleOnEdit = React.useCallback((data: { test_component_id: number, culture_test_header_id: number }) => {
		router.push(
			`/DMS/dms_test_components_culture_form?test_component_id=${data?.test_component_id}&header_id=${data?.culture_test_header_id}`
			,
		);
		if (onHandleItemClick) {
			onHandleItemClick(data.test_component_id)
		}
	}, []);



	return (
		<FormProvider {...formMethods}>
			<Stack sx={{ flexDirection: "column", flexGrow: 1, height: "100%" }}>
				<Box sx={{ borderRadius: 'sm', background: "#d0ecf4", px: .5, py: .45 }} about="Nav Header">
					<Stack sx={{ flexDirection: "row", justifyContent: "space-between" }}>
						<Typography level='title-sm' color="primary">Navigator</Typography>
						<AnimatePresence mode='wait'>
							<Typography component={motion.p}
								initial="enter"
								animate="center"
								exit="exit"
								level='title-sm'
								key={segmentProperties.forceKey}
								variants={AV_FadeInOut}
								color={segmentProperties.navFlag === "ERROR" ? "danger" : "neutral"}
							>
								{segmentProperties.navLabel} </Typography>
						</AnimatePresence>
					</Stack>
					<ListDivider inset="gutter" sx={{ my: 1 }}></ListDivider>
					<Grid container sx={containerSpacing2CSS}>
						<Grid sm={12}>
							<InputRF name="txt_search_key" label="Search Key"
								endDecorator={
									<SelectRF name="ddl_status">
										<Option value={1}>Active</Option>
										<Option value={0}>Inactive</Option>
									</SelectRF>
								}
							>
							</InputRF>
						</Grid>
						<Grid sm={12}>
							<Stack sx={{ flexDirection: "row", justifyContent: "space-between", columnGap: 1 }}>
								<Button onClick={handleOnSearchClick} loading={isCultureListFetching} variant="soft" color='warning' sx={{ flexGrow: 1 }} startDecorator={<SearchIcon></SearchIcon>}>Search</Button>
								<IconButton variant='soft' color="danger" >

									<ClearAllIcon></ClearAllIcon>
								</IconButton>
							</Stack>
						</Grid>

					</Grid>

				</Box>

				<Virtuoso
					className='scrollbox'
					data={GetCultureTestHeadersList?.data ?? []}
					components={MUIComponents}
					style={{ flexGrow: 1, }}

					itemContent={(index) => {
						const culture = GetCultureTestHeadersList.data[index]
						return (
							<React.Fragment>
								<ListItemButton onClick={() => handleOnEdit(culture)}>
									<ListItemDecorator sx={{ '--ListItemDecorator-size': '36px' }}>
										<Avatar
										sx={{
                                            bgcolor: deepOrange[500],
                                            color: "#ffffff",
                                            width: 30,
                                            height: 30,
                                            fontSize: "12px",
                                            fontWeight: 400,
                                            alignItems: "center",
                                        }} >
											{culture?.test_component_print_name.charAt(0)}
										</Avatar>
										
									</ListItemDecorator>

									<ListItemContent >
									<Typography level="title-sm" noWrap>
											{culture?.test_component_print_name}
										</Typography>
										<Typography level='body-sm'>{culture?.culture_code}</Typography>
										
									</ListItemContent>
								</ListItemButton>

							</React.Fragment>

						)
					}}
				/>

			</Stack>
		</FormProvider>
	)
}
export default React.memo(Dms_test_component_form_navigator_sgm);
Dms_test_component_form_navigator_sgm.displayName = "Dms_test_component_form_navigator_sgm"



