import {
  containerSpacing2CSS,
  headerStackFluid1CSS,
} from "@acutech_appearance/customStyle";
import { Button, Grid, IconButton, Stack } from "@mui/joy";
import * as React from "react";
import Sym_abdm_user_consent_seg from "./sym_abdm_user_consent_seg";
import { ErrorBoundary } from "react-error-boundary";
import ActionContainer from "@acutech_CONTAINTER/ActionContainer";
import DatePickerRF from "@acutech_lib/DatePickerRF";
import ButtonContainer from "@acutech_CONTAINTER/ButtonContainer";
import { FormProvider, useForm } from "react-hook-form";
import DateTimePickerRF from "@acutech_lib/DateTimePickerRF";
import SearchIcon from "@mui/icons-material/Search";
import ClearAllIcon from "@mui/icons-material/ClearAll";
import { useQuery } from "@tanstack/react-query";
import { GetUserConsentListEP } from "@acutech_WEP/Abdmcon/HIU/hiuWEB/hiuWEB";
import { format } from "date-fns";
import { GetSystemProfileValuesEP } from "@acutech_WEP_GLOBAL/SYM/sym_profilesWEB/sym_profilesWEB";
import { IGetSystemProfileValuesEP } from "@acutech_WEP_GLOBAL/SYM/sym_profilesWEB/Isym_profilesWEB";
interface IFilter {
  from_date: Date | null;
  to_date: Date | null;
}
const Sym_abdm_user_consent_sec = () => {
  const initValues: IFilter = {
    from_date: new Date(new Date(new Date().setDate(new Date().getDate() - 1))),
    to_date: new Date(),
  };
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

  const {
    data: systemProfileValues,
  } = useQuery<IGetSystemProfileValuesEP>({
    queryKey: ["GetSystemProfileValuesEP"],
    queryFn: async () => {
      const profileNames =
        "ABDM_FACILITY_ID";
      const res = await GetSystemProfileValuesEP(profileNames, true);
      return res.data && res.data.length > 0 ? res.data[0] : null;
    },
  });


  const {
    isLoading: isConsentDataLoading,
    error: consentDataError,
    data: consentData,
    isFetching: isConsentDataFeching,
    refetch: consentRefech,
  } = useQuery({
    queryKey: ["GetUserConsentList",systemProfileValues?.profile_defined_value],
    enabled: !!systemProfileValues?.profile_defined_value,
    queryFn: async () => {
      const vValues = getValues();
      return await GetUserConsentListEP(
        "",
        "",
        0,
        0,
        "",
        0,
        0,
        0,
        `{"from_date":${
          vValues?.from_date
            ? `"${format(vValues?.from_date as Date, "yyyy-MM-dd")}"`
            : null
        },"to_date":${
          vValues?.to_date
            ? `"${format(vValues?.to_date as Date, "yyyy-MM-dd")}"`
            : null
        }}`,systemProfileValues?.profile_defined_value as "",
      );
    },
  });

  const handleOnClear = () => {
    reset(initValues);
    consentRefech();
  };
  const resetFetch = () => {
    reset(initValues);
    consentRefech();
  };
  return (
    <FormProvider {...formMethods}>
      {/* <Stack sx={{ flexDirection: "row", gap: "12px" }}> */}
      <Stack sx={{ flexDirection: "column", gap: "12px" }}>
        <ActionContainer
          renderFilters={undefined}
          renderMain={
            <Grid container xs={12} spacing={1}>
              <Grid xs={12} sm={4} md={2}>
                <DatePickerRF
                  label="From"
                  name="from_date"
                  format={"dd/MM/yyyy"}
                  ampm={false}
                  formControlSx={{ width: "100%" }}
                />
              </Grid>
              <Grid xs={12} sm={4} md={2}>
                <DatePickerRF
                  label="To"
                  name="to_date"
                  format={"dd/MM/yyyy"}
                  ampm={false}
                  formControlSx={{ width: "100%" }}
                />
              </Grid>

              <Grid xs={12} md={4} sm={8}>
                <Stack
                  marginTop={1.6}
                  spacing={2}
                  direction="row"
                  height={"28px"}
                >
                  <Button
                    // sx={{ padding: "5px 10px" }}
                    size="sm"
                    title="Search"
                    onClick={() => consentRefech()}
                    loading={isConsentDataFeching || isConsentDataLoading}
                    variant="soft"
                    color="warning"
                    startDecorator={<SearchIcon />}
                  >
                    Search
                  </Button>

                  <IconButton
                    sx={{ height: "23px" }}
                    variant="soft"
                    color="danger"
                    title="Clear"
                    onClick={handleOnClear}
                    size="sm"
                  >
                    <ClearAllIcon></ClearAllIcon>
                  </IconButton>
                </Stack>
              </Grid>
            </Grid>
          }
        >
          {/* <Divider></Divider> */}

          <Stack about="actionstack" sx={headerStackFluid1CSS}>
            <ButtonContainer
              P_ButtonSet={{ isNewVisible: false }}
            ></ButtonContainer>
          </Stack>
        </ActionContainer>
        <Grid container sx={containerSpacing2CSS}>
          <ErrorBoundary fallback={<div>Something went wrong...!</div>}>
            <Grid sm={12} md={12} xs={12}>
              <Sym_abdm_user_consent_seg
                consentData={consentData?.data}
                consentRefech={consentRefech}
                isConsentDataLoading={isConsentDataLoading}
                isConsentDataFeching={isConsentDataFeching}
                reset={resetFetch}
              />
            </Grid>
          </ErrorBoundary>
        </Grid>
      </Stack>
      {/* </Stack> */}
    </FormProvider>
  );
};
export default React.memo(Sym_abdm_user_consent_sec);
Sym_abdm_user_consent_sec.displayName = "Sym_abdm_user_consent_sec";
