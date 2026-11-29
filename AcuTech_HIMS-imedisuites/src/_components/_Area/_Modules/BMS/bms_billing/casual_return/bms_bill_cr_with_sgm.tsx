import * as React from "react";
import { Grid } from "@mui/joy";
import {
  containerSpacing2CSS,
} from "@acutech_appearance/customStyle";
import { IRegistrationSearchReasult } from "@acutech_lib/PatientSearchRF";
import { IBmsCrWithTabDetails } from "../IBmsBillingColumnFormRules";
import Bms_billing_stock_return_entry_sgm, {
  IStockReturnRef,
  IStockTypeBillType,
} from "../bms_billing_stock_return/bms_billing_stock_return_entry_sgm";

export interface IBmsCrWithRef {
  getData: () => Promise<{
    is_valid: boolean;
    message: string;
    data: any[];
  } | null>;
}

export type ISearchFlag = "registration" | "admission" | "OPD_BILL_NUMBER"

interface IProps {
  searchResultWatch: IRegistrationSearchReasult | undefined;
  tab_details?: IBmsCrWithTabDetails | undefined;
}

const Bms_bill_cr_with_sgm = ({
  searchResultWatch,
  tab_details,
  ref,
}: IProps & {
  ref?: React.RefObject<unknown>
}) => {
  const stockReturnRef = React.useRef<IStockReturnRef>(null);

  const getSearchPatient = React.useMemo(
    () => searchResultWatch?.patient_details,
    [searchResultWatch?.patient_details],
  );


  const getSearchFlag = React.useMemo(
    () => searchResultWatch?.search_flag as ISearchFlag,
    [searchResultWatch?.search_flag],
  );


  const stockReturnBillType: IStockTypeBillType = React.useMemo(() => {
    const sFlag = getSearchFlag;
    if (sFlag === "OPD_BILL_NUMBER") {
      return "OPD";
    } else if (sFlag === "admission") {
      return "IPD";
    } else {
      return "UHID";
    }

     console.log('searchResultWatch?.search_flag--',)

  }, [getSearchFlag]);

  console.log('searchResultWatch?.search_flag--',searchResultWatch?.search_flag,getSearchFlag,stockReturnBillType);
  

  const referenceNumber = React.useMemo(() => {
    if (stockReturnBillType === "IPD") {
      return getSearchPatient?.admission_number ?? "";
    }
    else if (stockReturnBillType === "OPD") {
      return (
        getSearchPatient?.opd_bill_number ?? ""
      );
    } else {
      return getSearchPatient?.ssn ?? getSearchPatient?.registation_no ?? "";
    }
  }, [stockReturnBillType, getSearchPatient]);

  React.useImperativeHandle(ref, () => ({
    getData: async () => {
      const res = await stockReturnRef.current?.getData();
      return res ?? null;
    },
  }), []);

  return (
    <Grid container sx={containerSpacing2CSS}>

      <Grid xs={12}>
        <Bms_billing_stock_return_entry_sgm
          tab_details={tab_details}
          bill_type={stockReturnBillType}
          reference_number={referenceNumber}
          isCasualReturn={true}
          isStockReturnMode={true}
          ref={stockReturnRef}
          source="CR"
        />
      </Grid>
    </Grid>
  );
};

export default React.memo(Bms_bill_cr_with_sgm);
Bms_bill_cr_with_sgm.displayName = "Bms_bill_cr_with_sgm";