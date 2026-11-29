"use client"
import { Box, IconButton, Tab, TabList, TabPanel, Tabs, tabClasses } from '@mui/joy';
import * as React from 'react';
import BMS_sponsor_master_location_tab_term_tab_invoice_segment from './bms_sponsor_master_location_tab_term_tab_invoice_segment';
import BMS_sponsor_master_location_tab_term_tab_tax_segment from './bms_sponsor_master_location_tab_term_tab_tax_segment';
import BMS_sponsor_master_location_tab_term_tab_accounts_segment from './bms_sponsor_master_location_tab_term_tab_accounts_segment';
import BMS_sponsor_master_location_tab_term_tab_termnotes_segment from './bms_sponsor_master_location_tab_term_tab_termnotes_segment';
import { IProps, ISponsorMasterDetailsDefault } from './Ibms_sponsor_master_section';
import { FormProvider, useForm } from 'react-hook-form';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';

const defaultValue: ISponsorMasterDetailsDefault = {
  ddl_payment_term_id: null,
  ddl_payment_method_id: null,
  ddl_price_list_id: null,
  ddl_sales_person_id: null,
  txt_credit_limit_invoice: '',
  txt_credit_limit_total: '',
  txt_invoice_approval_limit: '',
  swt_credit_check: true,
  swt_force_price_list: true,
  txt_reg_no: '',
  txt_gst_number: '',
  ddl_payable_tax_code_id: null,
  hdn_revenue_account_id: null,
  hdn_receivable_account_id: null,
  txt_account_description: '',

}
export type IData = {
  isValidated?: boolean;
  data?: JSON;
}
export type ISponsorMasterTermConditionInvoiceRef = {
  getData(): IData;
  crearAll(): boolean;
}
export type ISponsorMasterTermConditionTaxRef = {
  getData(): IData;
  crearAll(): boolean;
}
export type ISponsorMasterTermConditionAccountRef = {
  getData(): IData;
  crearAll(): boolean;
}
export type ISponsorMasterTermConditionTermNotesRef = {
  getData(): IData;
  crearAll(): boolean;
}
const BMS_sponsor_master_location_tab_termandcondition_segment = (
  {
    ref,
    ...props
  }: IProps & {
    ref: React.RefObject<unknown>;
  }
) => {
  const SponsorMasterTermConditionInvoiceRef = React.useRef<ISponsorMasterTermConditionInvoiceRef>(null);
  const SponsorMasterTermConditionTaxRef = React.useRef<ISponsorMasterTermConditionTaxRef>(null);
  const SponsorMasterTermConditionAccountRef = React.useRef<ISponsorMasterTermConditionAccountRef>(null);
  const SponsorMasterTermConditionTermNotesRef = React.useRef<ISponsorMasterTermConditionTermNotesRef>(null);
  const tab_sponsor_termcondition_invoice = props?.tab_sponsor_termcondition_invoice;
  const tab_sponsor_termcondition_tax = props?.tab_sponsor_termcondition_tax;
  const tab_sponsor_termcondition_account = props?.tab_sponsor_termcondition_account;
  const tab_sponsor_termcondition_termnotes = props?.tab_sponsor_termcondition_termnotes;
  const pIndex = props?.pIndex;
  const VselectedLocationTabProperty = props?.selectedLocationTabProperty;
  const Vlocationdata = props?.locationData;
  const [selectedTabProperty, setSelectedTabProperty] = React.useState({
    tab_index: 0,
  });
  const tabListRef = React.useRef<HTMLDivElement>(null);
  const [scrollPosition, setScrollPosition] = React.useState(0);
  const prevSelectedChildTab = React.useRef({ selectedInd: 0, selectedTabName: "tab_invoive" });

  const formMethods = useForm<ISponsorMasterDetailsDefault>({
    defaultValues: defaultValue,
  });

  const {
    getValues,
    reset,
    handleSubmit,
    getFieldState,
    watch,
    register,
    setValue,
    formState: { isValid: fromIsValid },
  } = formMethods;

  const getTabData = () => {

    return {
      tab_term_invoice: SponsorMasterTermConditionInvoiceRef.current?.getData(),
      tab_term_tax: SponsorMasterTermConditionTaxRef.current?.getData(),
      tab_term_account: SponsorMasterTermConditionAccountRef.current?.getData(),
      tab_term_termnotes: SponsorMasterTermConditionTermNotesRef.current?.getData(),
    }

  }

  // React.useImperativeHandle(ref, () => ({
  //   getData: async () => {
  //     var param = { data: defaultValue, isValidated: false };
  //     await handleSubmit(
  //       (param1: ISponsorMasterDetailsDefault) => {
  //         param = {
  //           data: param1,
  //           isValidated: true
  //         }
  //       },
  //       (param: FieldErrors<ISponsorMasterDetailsDefault>) => {
  //         const fieldError = Object.keys(param)[0] as unknown as ISponsorMasterDetailsDefault;
  //         const eProperty = fieldError as unknown as keyof FieldErrors<ISponsorMasterDetailsDefault>;
  //         toast.error(param[eProperty]?.message);
  //       }
  //     )();
  //     return param;
  //   },
  //   clearAll: async () => {
  //     reset({ ...defaultValue });
  //   }

  // }), [props.handleOnTabChange]);


  const handleOnLTabChange = React.useCallback(async (event: React.SyntheticEvent | null, newValue: number | string | null) => {
    let prevSelectedTab = prevSelectedChildTab.current ?? { selectedInd: 0, selectedTabName: "tab_invoive" }
    const param = { isValidated: false }
    if (prevSelectedTab.selectedTabName === 'tab_invoive') {
      if (SponsorMasterTermConditionInvoiceRef.current) {
        const InvoiceData = await SponsorMasterTermConditionInvoiceRef.current.getData();
        if (InvoiceData && InvoiceData.isValidated) {
          setSelectedTabProperty({
            tab_index: Number(newValue),

          });
          param.isValidated = true;
        }
      } else {
        setSelectedTabProperty({
          tab_index: Number(newValue),

        });
        param.isValidated = true;
      }

    }
    else if (prevSelectedTab.selectedTabName === 'tab_tax') {
      if (SponsorMasterTermConditionTaxRef.current) {
        const TaxData = await SponsorMasterTermConditionTaxRef.current.getData();
        if (TaxData && TaxData.isValidated) {
          setSelectedTabProperty({
            tab_index: Number(newValue),

          });
          param.isValidated = true;

        }
      } else {
        setSelectedTabProperty({
          tab_index: Number(newValue),

        });
        param.isValidated = true;
      }

    }
    else if (prevSelectedTab.selectedTabName === 'tab_account') {
      if (SponsorMasterTermConditionAccountRef.current) {
        const accountData = await SponsorMasterTermConditionAccountRef.current.getData();
        if (accountData && accountData.isValidated) {
          setSelectedTabProperty({
            tab_index: Number(newValue),

          });
          param.isValidated = true;

        }
      } else {
        setSelectedTabProperty({
          tab_index: Number(newValue),

        });
        param.isValidated = true;
      }

    }
    else if (prevSelectedTab.selectedTabName === 'tab_termnotes') {
      if (SponsorMasterTermConditionTermNotesRef.current) {
        const TermData = await SponsorMasterTermConditionTermNotesRef.current.getData();
        if (TermData && TermData.isValidated) {
          setSelectedTabProperty({
            tab_index: Number(newValue),

          });
          param.isValidated = true;

        }
      } else {
        setSelectedTabProperty({
          tab_index: Number(newValue),

        });
        param.isValidated = true;
      }

    }
    else {
      param.isValidated = true;

    }
    if (param.isValidated) {
      if (event && 'name' in (event.target as HTMLInputElement | HTMLSelectElement)) {
        prevSelectedChildTab.current = { selectedInd: Number(newValue), selectedTabName: (event.target as HTMLInputElement | HTMLSelectElement).name }
      } else {
        prevSelectedChildTab.current = prevSelectedTab;
      }
    }

    return param
  }, [SponsorMasterTermConditionInvoiceRef, SponsorMasterTermConditionTaxRef,
    SponsorMasterTermConditionAccountRef, SponsorMasterTermConditionTermNotesRef
  ]);
  const handleOnTabListScroll = (direction: "LEFT" | "RIGHT") => {
    const scrollPixel = 100;
    const newScrollPos = scrollPosition + (direction === "LEFT" ? -scrollPixel : scrollPixel);
    console.log('tabListRef', tabListRef);

    tabListRef?.current?.scrollTo({
      left: newScrollPos,
      behavior: "smooth"
    });
    setScrollPosition(newScrollPos)
  }
  // console.log('tabListRef', tabListRef?.current);

  return (
    <FormProvider {...formMethods}>
      <Tabs
        onChange={handleOnLTabChange}
        variant="outlined"
        value={selectedTabProperty.tab_index}
        aria-label="Pricing plan"
        // orientation={isSmallDevice ? "vertical" : "horizontal"}
        sx={{
          borderRadius: 'lg',
          boxShadow: 'sm',
          overflow: 'hidden',
        }}
      >
        <TabList
          disableUnderline
          tabFlex={1}


          sx={{
            [`& .${tabClasses.root}`]: {
              fontSize: 'sm',
              fontWeight: 'lg',
              [`&[aria-selected="true"]`]: {
                color: 'primary.500',
                bgcolor: 'background.surface',
              },
              [`&.${tabClasses.focusVisible}`]: {
                outlineOffset: '-4px',
              },
            },
            flexWrap: "nowrap",


            // "& :nth-child(2)": {
            //   marginLeft: "20px"
            // }
          }}>
          <IconButton size="sm" sx={{
            flexShrink: 0

          }} onClick={() => handleOnTabListScroll("LEFT")}>
            <ChevronLeftIcon fontSize="small"></ChevronLeftIcon>
          </IconButton>
          <Box ref={tabListRef} sx={{
            overflowX: "scroll",
            display: "flex",
            flexDirection: "row",
            flexWrap: "nowrap",
            // maxWidth: "calc(100% - 270px)",
            // maxWidth: "calc(100% - 220px)",
            maxWidth: {
              xs: "calc(100% - 210px)",
              sm: "calc(100% - 220px)",
              md: "calc(100% - 180px)",
              lg: "calc(100% - 70px)",
            },
            flexGrow: 1
          }}>
            <Tab name="tab_invoive" disableIndicator variant="soft" sx={{ minInlineSize: "auto", textWrap: "nowrap" }}>
              {tab_sponsor_termcondition_invoice?.tab_display_name_1}
            </Tab>
            <Tab name="tab_tax" disableIndicator variant="soft" sx={{ minInlineSize: "auto", textWrap: "nowrap" }}>
              {tab_sponsor_termcondition_tax?.tab_display_name_1}
            </Tab>
            <Tab name="tab_account" disableIndicator variant="soft" sx={{ minInlineSize: "auto", textWrap: "nowrap" }}>
              {tab_sponsor_termcondition_account?.tab_display_name_1}
            </Tab>
            <Tab name="tab_termnotes" disableIndicator variant="soft" sx={{ minInlineSize: "auto", textWrap: "nowrap" }}>
              {tab_sponsor_termcondition_termnotes?.tab_display_name_1}
            </Tab>
          </Box>

          <IconButton size="sm" sx={{

            flexShrink: 0
          }} onClick={() => handleOnTabListScroll("RIGHT")}>
            <ChevronRightIcon fontSize="small"></ChevronRightIcon>
          </IconButton>
        </TabList>
        {tab_sponsor_termcondition_invoice?.tab_visibility && (
          <TabPanel value={0} data-test-id="tab_invoive">
            <BMS_sponsor_master_location_tab_term_tab_invoice_segment
              pIndex={pIndex}
              sIndex={selectedTabProperty.tab_index}
              VselectedLocationTabProperty={VselectedLocationTabProperty}
              tab_sponsor_termcondition_invoice={tab_sponsor_termcondition_invoice}
              Vlocationdata={Vlocationdata}
              ref={SponsorMasterTermConditionInvoiceRef}></BMS_sponsor_master_location_tab_term_tab_invoice_segment>
          </TabPanel>
        )}
        {tab_sponsor_termcondition_tax?.tab_visibility && (
          <TabPanel value={1} data-test-id="tab_tax">
            <BMS_sponsor_master_location_tab_term_tab_tax_segment
              pIndex={pIndex}
              sIndex={selectedTabProperty.tab_index}
              tab_sponsor_termcondition_tax={tab_sponsor_termcondition_tax}
              Vlocationdata={Vlocationdata}
              ref={SponsorMasterTermConditionTaxRef} ></BMS_sponsor_master_location_tab_term_tab_tax_segment>
          </TabPanel>
        )}
        {tab_sponsor_termcondition_account?.tab_visibility && (
          <TabPanel value={2} data-test-id="tab_account">
            <BMS_sponsor_master_location_tab_term_tab_accounts_segment
              pIndex={pIndex}
              sIndex={selectedTabProperty.tab_index}
              tab_sponsor_termcondition_account={tab_sponsor_termcondition_account}
              Vlocationdata={Vlocationdata}
              ref={SponsorMasterTermConditionAccountRef}  ></BMS_sponsor_master_location_tab_term_tab_accounts_segment>
          </TabPanel>
        )}
        {tab_sponsor_termcondition_termnotes?.tab_visibility && (
          <TabPanel value={3} data-test-id="tab_termnotes">
            <BMS_sponsor_master_location_tab_term_tab_termnotes_segment
              pIndex={pIndex}
              sIndex={selectedTabProperty.tab_index}
              tab_sponsor_termcondition_termnotes={tab_sponsor_termcondition_termnotes}
              Vlocationdata={Vlocationdata}
              ref={SponsorMasterTermConditionTermNotesRef}  ></BMS_sponsor_master_location_tab_term_tab_termnotes_segment>
          </TabPanel>
        )}

      </Tabs>
    </FormProvider>

  )
}



export default React.memo(BMS_sponsor_master_location_tab_termandcondition_segment);
BMS_sponsor_master_location_tab_termandcondition_segment.displayName = "BMS_sponsor_master_location_tab_termandcondition_segment"



