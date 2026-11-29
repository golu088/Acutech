export type IDataResponseChild = {
  data?: string | JSON | object | [];
  action?: string | undefined;
  error?: string | undefined;
};

interface sym_state_response {
  id: number;
  value: string;
}
export interface IDataResponse {
  status: number;
  errorBody?: string;
  body?:
  | IDataResponseChild
  | sym_state_response[]
  | string
  | JSON
  | object
  | [];
}
export interface IDataResponseGeneric<T> {
  status: number;
  errorBody?: string;
  body?: T | null;
}

export const ResponseDataAsync = async (
  status: number,
  body: string | JSON | object | [],
  errorBody?: string
) => {
  let response: IDataResponse = {
    status: status,
    errorBody: errorBody,
    body: body,
  };
  return response;
};

export const ResponseDataGenericAsync = async <T>(
  status: number,
  body: T | null,
  errorBody?: string
) => {
  let response: IDataResponseGeneric<T> = {
    status: status,
    errorBody: errorBody,
    body: body,
  };
  return response;
};

// export const ResponseData = (status: number, body: string, errorBody?: string) => {
// 	let response: IDataResponse = {
// 		status: status,
// 		errorBody: errorBody,
// 		body: body,
// 	};
// 	return response;
// };
