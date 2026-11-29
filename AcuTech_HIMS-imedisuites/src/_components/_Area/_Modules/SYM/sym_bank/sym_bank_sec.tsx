import { containerSpacing2CSS, headerStackFluid1CSS } from '@acutech_appearance/customStyle';
import ActionContainer from '@acutech_CONTAINTER/ActionContainer';
import ButtonContainer, { buttonCodes } from '@acutech_CONTAINTER/ButtonContainer';
import NavigatorContainer from '@acutech_CONTAINTER/NavigatorContainer';
import { CustomPageLoadError } from '@acutech_utils/uErrors/CustomPageLoadError';
import { GetUserFormRuleEP } from '@acutech_WEP_GLOBAL/SYM/SYM_FormsRulesWEB/SYM_FormsRulesWEB';
import { Divider, Grid, Stack } from '@mui/joy';
import { useQuery } from '@tanstack/react-query';
import * as React from 'react';
import Loader1 from '../../../../_Layouts/Loader1';
import { IBankFormTabs } from './ISym_bank_form_section';
import Sym_bank_account_details_seg, { ISym_account_details } from './sym_bank_account_details_seg';
import Sym_bank_account_navigator from './sym_bank_account_navigator';
import Sym_bank_details_seg, { ISym_bank_details } from './sym_bank_details_seg';
import Sym_bank_navigator from './sym_bank_navigator';
import { toast } from 'react-toastify';
import { v4 as uuidv4 } from "uuid";
import { IAccountList, ILoadings } from './ISym_bank';
import { GetBankAccountList, InsertUpdateBankAccounts } from '@acutech_WEP_MASTER/SYM/sym_banksWEB/sym_banksWEB';
export interface IBankDetailsRef {
    getData():Promise<{ isValidated: boolean; param: ISym_bank_details; }>,
    clearAll(): {

    }
}
export interface IBankAccountRef {
    getData():Promise<{ isValidated: boolean; param:ISym_account_details; }>,
    clearAll(): {

    }
}
export interface INavigator {
    getData: () => Promise<void>
}
export interface IProps {
    account_id: number | null,
    bank_details_id: number | null,
    reference_id: string
}
const Sym_bank_sec = ({ account_id, bank_details_id, reference_id }: IProps) => {


    const {
        isLoading: isFormLoading,
        error: formError,
        data: formData,
        isFetching: isFormFetching,
        isError: isFormError,
        isRefetching: isFormRefetching,
        refetch,
    } = useQuery({
        queryKey: ["BankFormKey"],
        refetchOnWindowFocus: false,
        queryFn: async () => {

            let res = await GetUserFormRuleEP("sym_bank_master");

            if (res) {
                return res.data[0];
            } else {
                return {}
            }
        },
    });

    const [accountId, setAccountId] = React.useState(Number(account_id) ?? null)
    const [bankDetails_id, setBankDetails_id] = React.useState(bank_details_id ?? null)
    const bankDetailsRef = React.useRef<IBankDetailsRef>(null);
    const bankAccountRef = React.useRef<IBankAccountRef>(null);
    const accountRef = React.useRef<INavigator>(null);
    const bankRef = React.useRef<INavigator>(null);
    const [sectionProperty, setSectionProperties] = React.useState<ILoadings>({
        isNewLoading: false,
        isSavingLoading: false,
        sectionKey: uuidv4(),
    });

    if (isFormError) {
        throw new CustomPageLoadError("SERVER_ERROR", "E0001", "Bank form", "Bank_basic_info_section", null, "System error message", "Custom", "Oh no! Something went wrong.")
    }

    const segmentColValues: IBankFormTabs | undefined = React.useMemo(() => {
        const segmentValues: IBankFormTabs = {};

        if (!isFormError && (formData)) {

            for (const [key, value] of Object.entries(formData)) {

                if (Array.isArray(value)) {

                    for (const f_tabs of value) {

                        segmentValues[f_tabs.tab_internal_control_id as unknown as "tab_bank"] = f_tabs;

                        for (const c_tabs of Object.entries(f_tabs)) {

                            var ccl = new Map();
                            if (Array.isArray(c_tabs[1])) {
                                for (const f_ccl of c_tabs[1]) {
                                    ccl.set(f_ccl.column_internal_control_id, f_ccl);
                                }
                                if (segmentValues) {

                                    segmentValues[f_tabs?.tab_internal_control_id as unknown as "tab_bank"]!.columns = Object.fromEntries(ccl);
                                }

                            }
                        }
                    }
                }
            }


            return {
                ...segmentValues as IBankFormTabs,
                column_form_rule_id: formData?.column_form_rule_id as Number,
                form_name: formData?.form_name as string,
                display_name: formData?.display_name as string
            } as IBankFormTabs;
        }

    }, [formData]);

    const [account_data, setAccount] = React.useState<ISym_account_details[]>([]);
    const [editIndex, setEditIndex] = React.useState<number | null>(null)
    React.useEffect(()=>{
if(bank_details_id!==null&&(bank_details_id===0||bank_details_id&& bank_details_id>0)){
setBankDetails_id(bank_details_id)
}
    },[bank_details_id])
    const CB_ACCOUNT_LIST = React.useCallback((lData: React.SetStateAction<ISym_account_details[]>) => {
        setAccount(lData)
    }, [account_data])
   
    const handleSave = async () => {
        let bank_reference_id = uuidv4();
        let bankData = await bankDetailsRef?.current?.getData()
            const json_bank_details = [{
                "reference_id": bank_reference_id,
                is_bank_new:true,
                "bank_id": bankDetails_id ?? null,
                "txt_bank_name": bankData?.param?.txt_bank_name,
                "txt_bank_code": bankData?.param?.txt_bank_code,
                "txt_bank_display_name": bankData?.param?.txt_bank_display_name,
                "txt_bank_print_name": bankData?.param?.txt_bank_print_name,
                "ddl_bank_type": bankData?.param?.ddl_bank_type,
                "swt_status": bankData?.param?.swt_status,
            }
            ]
          
            const json_bank_account_details = account_data?.map((x) => {
                return {
                    "is_secondary_new":true,
                    "is_primary_new":true,
                    "reference_id":x?.reference_id,
                    "bank_reference_id": bank_reference_id,
                    "bank_id": bankDetails_id ?? null,
                    "bank_account_id": x?.bank_account_id===0?null: x?.bank_account_id??null,
                    "txt_account_holder_name": x?.txt_account_holder_name,
                    "txt_primary_account_holder_name": x?.txt_primary_account_holder_name,
                    "txt_secondary_account_holder_name": x?.txt_secondary_account_holder_name,
                    "txt_account_number": x?.txt_account_number,
                    "txt_branch_name": x?.txt_branch_name,
                    "txt_ifsc_code": x?.txt_ifsc_code,
                    "txt_micr_code": x?.txt_micr_code,
                    "txt_swift_code": x?.txt_swift_code,
                    "txt_routing": x?.txt_routing,
                    "txt_upi_number": x?.txt_upi_number,
                    "ddl_account_type": x?.ddl_account_type,
                    "txt_user_for": x?.txt_user_for,
                    "dt_opening_balance_date": x?.dt_opening_balance_date,
                    "dt_clouser_date": x?.dt_clouser_date,
                    "txt_opening_balance_amount": x?.txt_opening_balance_amount,
                    "txt_contact_person_name": x?.txt_contact_person_name,
                    "txt_contact_number": x?.txt_contact_number,
                    "txt_fax": x?.txt_fax,
                    "txt_email_id": x?.txt_email_id,
                    "swt_status": x?.swt_status,
                    "txt_address_line_1": x?.txt_address_line_1,
                    "txt_address_line_2": x?.txt_address_line_2,
                    "ddl_bank_city": x?.ddl_bank_city,
                    "ddl_bank_state": x?.ddl_bank_state,
                    "ddl_bank_country": x?.ddl_bank_country,
                    "ddl_bank_district": x?.ddl_bank_district,
                    "txt_bank_pin_code": x?.txt_bank_pin_code,
                    txt_discription: x?.txt_discription,

                }
            })
            let primary_sign=account_data[0]?.txt_primary_signature
            let secondary_sign=account_data[0]?.txt_secondary_signature
           
            const data = json_bank_account_details?.filter(
                (x) => x?.txt_ifsc_code !== "" && x?.txt_ifsc_code !== undefined && x?.txt_ifsc_code !== null
              ) ?? [];
              
            console.log("jsondata....", data)
            const request = {
                "json_bank_details": JSON.stringify(json_bank_details),
                "json_bank_account_details": JSON.stringify(data??[]),
                "bank_logo": bankData?.param?.img_bank_name_image,
                "primary_sign": primary_sign,
                "secondary_sign": secondary_sign,
                "web_page_url": "",
                "status": true,
                "user_id": 0,
                "session_id": "",
                "language_id": 0,
                "location_id": 1,
                "installation_id": 1,
                "org_id": 5,
                "json_filter": "",
              
            };
            try {
                let res = await InsertUpdateBankAccounts(request);
                toast[res.action as "success"](res?.title);
                if (res.data?.bank_id) {
                    setBankDetails_id(res?.data[0]?.bank_id)
                }
                if (res.action as "success") {
                    await accountRef?.current?.getData();
                    await bankRef?.current?.getData();
                }
            } catch (error) {
                toast.error("something went wrong");
            } finally {
                setSectionProperties((prev) => ({
                    ...prev,
                    isSavingLoading: false,
                }));
            }
       
    };
    const handleOnSubheaderButtonClick = async (flag: buttonCodes, value: string) => {
        if (flag === "SAVE") {

            handleSave();

        } else if (flag === "NEW") {
            await bankDetailsRef?.current?.clearAll()
            await bankAccountRef?.current?.clearAll();
            window.history.replaceState(null, '', window.location.pathname);
            setBankDetails_id(null)
            // setAccountId(null)

        }


    }
    if (isFormLoading === true && isFormError === false) {
        return <Loader1 msg={isFormLoading === true ? "Loading..." : "Checking.."}></Loader1>
    }

    return (

        <Stack sx={{ flexDirection: "column", gap: "12px" }}>
            <Stack sx={{ display: "flex", flexDirection: "row", gap: "12px" }}>

                <Stack spacing={1.5}>
                    <Stack >
                        <ActionContainer renderFilters={undefined} renderMain={undefined}>
                            <Stack about="actionstack" sx={headerStackFluid1CSS}>

                                <ButtonContainer P_ButtonSet={{ isNewVisible: segmentColValues?.tab_bank?.columns?.btn_new?.column_visibility ? true : false, isSaveVisible: segmentColValues?.tab_bank?.columns?.btn_save?.column_visibility ? true : false }}
                                handleOnSubheaderButtonClick={handleOnSubheaderButtonClick}                                >
                                </ButtonContainer>
                            </Stack>

                        </ActionContainer>
                    </Stack>
                    <Stack >
                        <Grid container sx={{ ...containerSpacing2CSS }}>
                            <Grid xs={12}> <Sym_bank_details_seg bank_details_id={bankDetails_id} ref={bankDetailsRef} segmentColValues={segmentColValues} /></Grid>
                            <Grid xs={12}>
                                <Sym_bank_account_details_seg 
                                accountData={account_data} 
                                CB_ACCOUNT_LIST={CB_ACCOUNT_LIST} 
                                bank_details_id={bankDetails_id} 
                                account_id={account_id} ref={bankAccountRef}
                                 segmentColValues={segmentColValues}
                                 setEditIndex={setEditIndex}
                                 editIndex={editIndex}
                                  />
                            </Grid>
                        </Grid>
                    </Stack>
                </Stack>
                <NavigatorContainer height={"100vh"}>
                    <Grid xs={12} container sx={{ flexDirection: "column", justifyContent: "space-between", width: "100%", margin: 0, alignItems: "center" }}>
                        <Grid xs={12} sx={{ height: "44.5vh", width: "100%", position: "absolute", top: 0 }}>
                            <Sym_bank_navigator ref={bankRef} />

                        </Grid>

                        <Grid xs={12} sx={{ height: "53.5vh", width: "100%", position: "absolute", bottom: 0 }}>
                            <Divider sx={{ my: '3px', height: "1px" }}></Divider>
                            <Sym_bank_account_navigator 
                                account_data={account_data}
                                bank_details_id={bankDetails_id}
                                setEditIndex={setEditIndex}  />
                        </Grid>
                    </Grid>
                </NavigatorContainer>



            </Stack>

        </Stack>

    )
}
export default React.memo(Sym_bank_sec);