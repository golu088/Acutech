"use client";
import * as React from "react";
import { useSearchParams } from "next/navigation";
import Sym_help_setup_sec from "../../../_components/_Area/Help_center/sym_help_setup/sym_help_setup_sec";



const Sym_help_Setup = () => {
  const SearchParams = useSearchParams()
  var search = SearchParams.get('help_id');
  const help_id = Number(search ?? 0)
  return (
    <Sym_help_setup_sec help_id={help_id}></Sym_help_setup_sec>
  )

}
const page = () => {
  return (
    <React.Fragment>
      <React.Suspense>
        <Sym_help_Setup></Sym_help_Setup>
      </React.Suspense>
    </React.Fragment>
  )
}


export default page
