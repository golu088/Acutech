import { Grid, Stack, Typography } from '@mui/joy';
import * as React from 'react';
import { useComponentMasterSection } from './dms_component_master_store';
import Dms_xray_textbox_playground_seg from './dms_xray_textbox_playground_seg';
import Dms_xray_free_text_playground_seg from './dms_xray_free_text_playground_seg';
import { ICommonPlayground } from './Idms_components_master';
import Dms_component_xray_mri_slider_seg from './dms_component_xray_mri_slider_seg';
import { containerSpacing2CSS } from '@acutech_appearance/customStyle';
import WarningIcon from "@mui/icons-material/Warning";
import { intervalToDuration } from "date-fns";
interface IProps {
  isPending?:boolean;
  filterGender?: ICommonPlayground
  showCommonPreview: boolean,
}

const Dms_xray_playground_sgm = (props: IProps) => {
  const filter = props?.filterGender;
  const showCommonPreview = props?.showCommonPreview
  const componentMasterStore = useComponentMasterSection();
  const getXray = React.useMemo(
    () => componentMasterStore?.getXRay(),
    [componentMasterStore?.getXRay])
  const getSpecial = React.useMemo(
    () => componentMasterStore?.getSpecialInstructionDta(),
    [componentMasterStore?.getSpecialInstructionDta]
  );

  // const filteredData = React.useMemo(() => {
  //   if (!xrayData || !filter) return [];

  //   return xrayData.filter((item) => {
  //     const genderMatch = item?.ddl_gender_codes?.some((gender: string) =>
  //       filter?.ddl_gender_codes?.includes(gender)
  //     );

  //     const itemAgeFrom = Number(item.txt_age_from);
  //     const itemAgeTo = Number(item.txt_age_to);
  //     const filterAgeFrom = parseInt(filter.txt_age_from);
  //     const filterAgeTo = parseInt(filter.txt_age_to);
  //     const itemAgeFromStream = item.ddl_age_from_stream;
  //     const itemAgeToStream = item.ddl_age_to_stream;
  //     const filterAgeFromStream = filter.ddl_age_from_stream;
  //     const filterAgeToStream = filter.ddl_age_to_stream;

  //     const ageFromStreamMatch = itemAgeFromStream === filterAgeFromStream
  //     const ageToStreamMatch = itemAgeToStream === filterAgeToStream
  //     const isWithinFilterRange = itemAgeFrom >= filterAgeFrom && itemAgeTo === filterAgeTo

  //     return genderMatch && isWithinFilterRange && ageFromStreamMatch && ageToStreamMatch;
  //   });
  // }, [props?.showCommonPreview]);
  
  const xrayData = getXray.map((x, index) => {
    return { ...x, ...getSpecial[index] };
  });
    const filteredData = React.useMemo(() => {
        let filtToDays = 0;
        let defToDays = 0;
        let filtFromDays = 0;
        let defFromDays = 0;
  
        if (!xrayData || !filter) return [];
  
        return xrayData.filter((item) => {
          let vGender=item?.ddl_gender_codes && item?.ddl_gender_codes?.split(",")
          const genderMatch = vGender && vGender?.some((gender: string) => filter.ddl_gender_codes === gender);
  
          const itemAgeFrom = parseInt(item?.txt_age_from ?? "");
          const itemAgeTo = parseInt(item?.txt_age_to ?? "");
          const filterAgeFrom = parseInt(filter.txt_age_from);
          const filterAgeTo = parseInt(filter.txt_age_to);
          const itemAgeFromStream = item.ddl_age_from_stream;
          const itemAgeToStream = item.ddl_age_to_stream;
          const filterAgeFromStream = filter.ddl_age_from_stream;
          const filterAgeToStream = filter.ddl_age_to_stream;
          function getAge(dateString: string | number | Date) {
            const age = intervalToDuration({
              start: new Date(),
              end: new Date(dateString),
            });
            console.log("date", age);
            return age;
          }
          const curAge =
            Number(getAge(filter?.dt_date_of_birth ?? "")?.years) * 365 +
            Number(getAge(filter?.dt_date_of_birth ?? "")?.months) *
            30.416666666666668 +
            Number(getAge(filter?.dt_date_of_birth ?? "")?.days);
          if (item?.ddl_age_from_stream === "Year(s)") {
            defFromDays = 365;
          } else if (item?.ddl_age_from_stream === "Month(s)") {
            defFromDays = 30.416666666666668;
          } else if (item?.ddl_age_from_stream === "Day(s)") {
            defFromDays = 1;
          }
          if (item?.ddl_age_to_stream === "Year(s)") {
            defToDays = 365;
          } else if (item?.ddl_age_to_stream === "Month(s)") {
            defToDays = 30.416666666666668;
          } else if (item?.ddl_age_to_stream === "Day(s)") {
            defToDays = 1;
          }
          const checkData =
            itemAgeFrom * defFromDays <= curAge &&
            curAge <= (itemAgeTo + 1) * defToDays - 1;
          return genderMatch && checkData;
        });
      }, [filter]);
  const vFilter = filteredData && filteredData[0]
  return (
    <Grid container sx={{ ...containerSpacing2CSS }}>
      {filteredData.length > 0 ? (
        <>
          {vFilter?.swt_is_image_upload && (
            <Grid container xs={12}>
              < Dms_component_xray_mri_slider_seg className={undefined} style={undefined} onClick={undefined} />
            </Grid>
          )}
          {

            vFilter?.ddl_result_type === "Text Box" && (
              <Grid container xs={12}>
                <Dms_xray_textbox_playground_seg
                  showCommonPreview={showCommonPreview}
                  vFilter={vFilter} />
              </Grid>
            )

          }
          {
            vFilter?.ddl_result_type === "Free Text" && (
              <Grid container xs={12} mt={0.8}>
                <Dms_xray_free_text_playground_seg
                  showCommonPreview={showCommonPreview}
                  vFilter={vFilter}
                />
              </Grid>
            )
          }
        </>
      ) : (
        <>
          <Grid
            container
            xs={12}
            md={12}
            sm={12}
            sx={{
              justifyContent: "center",
              alignItems: "center",
              textAlign: "center",
            }}
          >
            <Stack
              direction="column"
              spacing={0.5}
              sx={{
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Typography
                sx={{
                  fontWeight: "bold",
                  display: "flex",
                  alignItems: "center",
                  color: "#808080",
                }}
              >
                <WarningIcon sx={{ color: "#cc3300", marginRight: 1 }} />
                Unable to generate preview.
              </Typography>
              <Typography
                sx={{
                  fontSize: "14px",
                  display: "flex",
                  alignItems: "center",
                  color: "#8a8383",
                }}
              >
                Please check data for selected criteria.
              </Typography>
            </Stack>
          </Grid>
        </>
      )
      }

    </Grid>
  )
}

export default React.memo(Dms_xray_playground_sgm)