

export interface IDataResponseChild {
    data?: string | JSON | object | [];
}

interface sym_state_response {
    id: number;
    value: string;
}
export interface IDataResponse {
    status: number;
    errorBody?: string;
    body?: string | JSON | object | [] | IDataResponseChild | sym_state_response[];
}
export interface IDataResponseGeneric<T> {
    status: number;
    errorBody?: string;
    body?: T;
}
export const ResponseDataAsync = async (status: number, body: string | JSON | object | [], errorBody?: string) => {
    let response: IDataResponse = {
        status: status,
        errorBody: errorBody,
        body: body,
    };
    return response;
};

export const ResponseDataGenericAsync = async <T>(status: number, body: T, errorBody?: string) => {
    let response: IDataResponseGeneric<T> = {
        status: status,
        errorBody: errorBody,
        body: body,
    };
    return response;
};

export const ResponseData = (status: number, body: string, errorBody?: string) => {
    let response: IDataResponse = {
        status: status,
        errorBody: errorBody,
        body: body,
    };
    return response;
};
