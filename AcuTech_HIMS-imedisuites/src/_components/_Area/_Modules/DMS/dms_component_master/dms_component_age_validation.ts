import { toast } from "react-toastify";

export const Dms_component_age_validation=(ageFrom:number|string,ageFromStream:string,ageTo:number|string,ageToStream:string)=>{
    let vv = false;
   
    if (ageToStream === "Day(s)") {
      ageToStream = "1";
    } else if (ageToStream === "Month(s)") {
      ageToStream = "30";
    } else if (ageToStream === "Year(s)") {
      ageToStream = "365";
    }
    if (ageFromStream === "Day(s)") {
      ageFromStream = "1";
    } else if (ageFromStream === "Month(s)") {
      ageFromStream = "30";
    } else if (ageFromStream === "Year(s)") {
      ageFromStream = "365";
    }
    // if (Number(ageTo) === 0 || Number(ageFrom) === 0) {
    //   vv = true;
    //   toast.error("invalid number in Age From/Age To");
    //   return false;
    // }
     if (
      Number(ageFromStream) <= Number(ageToStream) &&
      Number(ageTo) * Number(ageToStream) >
      Number(ageFrom) * Number(ageFromStream)
    ) {
      vv = true;
      return true;
    } else if (
      Number(ageFromStream) >= Number(ageToStream) &&
      Number(ageTo) * Number(ageToStream) >
      Number(ageFrom) * Number(ageFromStream)
    ) {
      vv = true;
      return true;
    } else if (
      Number(ageFromStream) === Number(ageToStream) &&
      Number(ageTo) * Number(ageToStream) >=
      Number(ageFrom) * Number(ageFromStream)
    ) {
      vv = true;
      return true;
    } else {
      vv = true;
      toast.error("Age From can't be greater then Age to");
      return false;
    }
    return vv
  
}