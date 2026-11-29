

export interface IUserActivityJson {
    json_user_activity: string
}

// Added by Sakshi on 7-may-25
export interface IUser {
    user_id: number,
    user_name_new: string,
    employee_id: null | number,
    user_type: string,
    user_display_name: string,
    avtar: string,
    user_name: string
}