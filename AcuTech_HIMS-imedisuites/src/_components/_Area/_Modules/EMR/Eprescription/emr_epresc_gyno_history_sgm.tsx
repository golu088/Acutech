import React from "react";
import { IEprescriptionFormTab, IGynoHisTabDetails } from "./IEPrescriptionFormRule";
import LayoutSet2 from "../../../../_Layouts/LayoutSet2";
import { Box, Divider, Grid, Sheet, Stack } from "@mui/joy";
import {
  colorTealCss,
  containerSpacing1CSS,
} from "@acutech_appearance/customStyle";
import { FormLabelAT } from "@acutech_lib/FormLabelAT";
import Emr_presc_menstrual_history from "./gyno_history/emr_presc_menstrual_history";
import { AllCommunityModule, ModuleRegistry } from 'ag-grid-community';
import Emr_presc_obstetric_history, { ObstetricHistoryRow } from "./gyno_history/emr_presc_obstetric_history";
import Emr_presc_contraceptive_history from "./gyno_history/emr_presc_contraceptive_history";
import Emr_presc_art_history, { IARTHistoryRow } from "./gyno_history/Emr_presc_art_history";
import Emr_presc_sexual_history from "./gyno_history/Emr_presc_sexual_history ";
import Emr_presc_husband_details from "./gyno_history/Emr_presc_husband_details";
import { IGynoHisItem, IGynoHisRes, IHusBandItem, ISexualHis } from "./IEprescription";
import { IGetSpouseDetailsAgainstRegEP } from "@acutech_WEP_FORMS/FDS/fds_patientsWEB/Ifds_patientsWEB";
ModuleRegistry.registerModules([AllCommunityModule]);

interface IProps {
  segmentColValues: IEprescriptionFormTab;
  isFinal?: boolean;
  spouseData:IGetSpouseDetailsAgainstRegEP | undefined;
  gynoHisData:IGynoHisRes | undefined;
  artHistory:IARTHistoryRow[],
  obstetricHistory:ObstetricHistoryRow[],
}

interface IMenstrualHisRef{
  getData:()=>Promise<IGynoHisItem>
}
interface IObstetricRef{
  getData:()=>Promise<ObstetricHistoryRow>
}
interface IContraHisRef{
  getData:()=>Promise<IGynoHisItem>
}
interface IARTHistoryRef{
  getData:()=>Promise<IARTHistoryRow>
}
interface ISexualHisRef{
  getData:()=>Promise<ISexualHis>
}
interface IHusbandDetailsRef{
  getData:()=>Promise<IHusBandItem>
}

const CustomSheet = React.memo(
  ({ children, title }: { children: React.ReactNode; title: string }) => {
    return (
      <Sheet
        variant="outlined"
        color="neutral"
        sx={{ p: 1, borderRadius: "8px" }}
      >
        <Stack spacing={1}>
          <Stack direction={"column"} spacing={0.5}>
            <FormLabelAT sx={{...colorTealCss,fontSize:'12px'}}>{title}</FormLabelAT>
            <Divider></Divider>
          </Stack>
          {children}
        </Stack>
      </Sheet>
    );
  }
);
CustomSheet.displayName="CustomSheet";
const Emr_epresc_gyno_history_sgm = ({ segmentColValues,ref,spouseData,gynoHisData,isFinal = false,
  obstetricHistory,artHistory }: IProps& {
  ref?: React.RefObject<unknown>;
}) => {

  const menstrualTab = segmentColValues?.tab_menstrual_history;

  const obstetricHistoryTab = segmentColValues?.tab_obstetric_history;
  const contraceptiveHistoryTab = segmentColValues?.tab_contraceptive_history;
  const ARTHistoryTab = segmentColValues?.tab_art_history;
  const sexualHistoryTab = segmentColValues?.tab_sexual_history;
  const husbandDetailsTab =segmentColValues?.tab_husband_details;

  const obstetricHistoryColumn = obstetricHistoryTab?.columns;

  const menstrualRef = React.useRef<IMenstrualHisRef>(null);
  const obstetricRef = React.useRef<IObstetricRef>(null);
  const contraceptiveRef = React.useRef<IContraHisRef>(null);
  const artHistoryRef = React.useRef<IARTHistoryRef>(null);
  const sexualHistoryRef = React.useRef<ISexualHisRef>(null);
  const husbandHistoryRef = React.useRef<IHusbandDetailsRef>(null);


const getFormData = React.useCallback(async () => {
  
    const menstrualData = await menstrualRef.current?.getData();
    const obstetricData = await obstetricRef.current?.getData();
    const contraceptiveData = await contraceptiveRef.current?.getData();
    const artData = await artHistoryRef.current?.getData();
    const sexualData = await sexualHistoryRef.current?.getData();
    const husbandData = await husbandHistoryRef.current?.getData();


    const objData = {
      ...menstrualData,
      ...contraceptiveData,
      ...sexualData,
      ...husbandData
    }

    const res = {
      json_gynecologist_history:objData,
      json_obstetric_history:obstetricData,
      json_art_history:artData ?? []
    }
    return res;
    }, [menstrualRef,obstetricRef,contraceptiveRef,artHistoryRef,sexualHistoryRef,husbandHistoryRef]);
    
    
      React.useImperativeHandle(
        ref,
        () => ({
          getData: async () => {
            return await getFormData()
          },
        }),
        [getFormData,menstrualRef,obstetricRef,contraceptiveRef,artHistoryRef,sexualHistoryRef,husbandHistoryRef]
      );
    


  const tabExpend = segmentColValues?.tab_gyno_history?.tab_column_default_value ?? "true";
  return (
    <LayoutSet2
      expanded={tabExpend === "true" ? true : false}
      unmountOnExit={false}
      title={segmentColValues?.tab_gyno_history?.tab_display_name_1}
    >
      <Grid container sx={containerSpacing1CSS}>
        {menstrualTab?.tab_visibility === true && (
          <Grid xs={12}
          sx={{order:menstrualTab?.tab_sequence_no}}
          >
            <CustomSheet title={menstrualTab?.tab_display_name_1 ?? ""}>
              <Emr_presc_menstrual_history
                tab_menstrual_history={segmentColValues?.tab_menstrual_history}
                ref={menstrualRef}
                gynoHisData={gynoHisData}
                isFinal={isFinal}
              ></Emr_presc_menstrual_history>
            </CustomSheet>
          </Grid>
        )}

        {obstetricHistoryTab?.tab_visibility === true && (
          <Grid xs={12}
          sx={{order:obstetricHistoryTab?.tab_sequence_no}}
          >
            <CustomSheet
              title={obstetricHistoryTab?.tab_display_name_1 ?? ""}
            >
              <Emr_presc_obstetric_history
                obstetricHistoryColumn={obstetricHistoryColumn}
                ref={obstetricRef}
                isFinal={isFinal}
                obstetricHistory={obstetricHistory}
              ></Emr_presc_obstetric_history>
            </CustomSheet>
          </Grid>
        )}

        {contraceptiveHistoryTab?.tab_visibility === true && (
          <Grid xs={12}
                    sx={{order:contraceptiveHistoryTab?.tab_sequence_no}}
          >
            <CustomSheet
              title={contraceptiveHistoryTab?.tab_display_name_1 ?? ""}
            >
              <Emr_presc_contraceptive_history ref={contraceptiveRef}
               formColumn={contraceptiveHistoryTab?.columns}
                gynoHisData={gynoHisData}
                isFinal={isFinal}
              />
            </CustomSheet>
          </Grid>
        )}

        {ARTHistoryTab?.tab_visibility === true && (
          <Grid xs={12}
                    sx={{order:ARTHistoryTab?.tab_sequence_no}}
          >
            <CustomSheet
              title={ARTHistoryTab?.tab_display_name_1 ?? ""}
            >
              <Emr_presc_art_history
              artHistoryColumn={ARTHistoryTab?.columns}
              ref={artHistoryRef}
              isFinal={isFinal}
              artHistory={artHistory}
              />
            </CustomSheet>
          </Grid>
        )}


        {sexualHistoryTab?.tab_visibility === true && (
          <Grid xs={12}
                    sx={{order:sexualHistoryTab?.tab_sequence_no}}
          >
            <CustomSheet
              title={sexualHistoryTab?.tab_display_name_1 ?? ""}
            >
              <Emr_presc_sexual_history
                sexualHistoryTab={sexualHistoryTab}
                ref={sexualHistoryRef}
                gynoHisData={gynoHisData}
                isFinal={isFinal}
              ></Emr_presc_sexual_history>
            </CustomSheet>
          </Grid>
        )}

          {(husbandDetailsTab?.tab_visibility === true && spouseData )&& (
          <Grid xs={12}
          sx={{order:husbandDetailsTab?.tab_sequence_no}}
          >
            <CustomSheet
              title={husbandDetailsTab?.tab_display_name_1 ?? ""}
            >
              <Emr_presc_husband_details
                husbandDetailsTab={husbandDetailsTab}
                spouseData={spouseData}
                ref={husbandHistoryRef}
                gynoHisData={gynoHisData}
                isFinal={isFinal}
              ></Emr_presc_husband_details>
            </CustomSheet>
          </Grid>
        )}

      </Grid>
    </LayoutSet2>
  );
};

export default React.memo(Emr_epresc_gyno_history_sgm);
Emr_epresc_gyno_history_sgm.displayName = "Emr_epresc_gyno_history_sgm";
