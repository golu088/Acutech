//@ts-nocheck
/*
 * @Author: Sandeep Kumar
 * @Date: 2021-03-22 15:03:15
 */

import { atobImplementation } from "@acutech_utils/appConstants";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

const useParameterFromUrl = (names: string | string[], decode: boolean): string | JSON => {

	const theParams = useParams();
	function extractor(): string {

		const results: string[] = theParams;
		return results === null ? "" : decodeURIComponent(results[1].replace(/\+/g, " "));
	}
	function handleHook() {
		if (typeof names === "string") {
			let dataRes = extractor();
			//	setValue(dataRes);
			return dataRes;
		} else {
			//
			let cCount: number = names.length;
			let res = new Map();
			for (let i = 0; i < cCount; i++) {
				if (decode) {
					res.set(names[i], atobImplementation(extractor(names[i])));
				} else {
					res.set(names[i], extractor(names[i]));
				}
			}
			//setValue(res);
			return Object.fromEntries(res);
		}

		//results === null ? "" : decodeURIComponent(results[1].replace(/\+/g, " "));
	}
	const [value, setValue] = useState<string | JSON>(handleHook());
	useEffect(() => {
		setValue(handleHook());
		//	handleHook();
	}, []); // Empty array ensures that effect is only run on mount

	return value;
};

export default useParameterFromUrl;
