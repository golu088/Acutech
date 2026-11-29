
export interface IGetRoomDisplayGroupByEmpIdsEP {
    display_group_id: number;
    group_name: string;
    group_code: string;
    doctor_id: number;
    employee_id: number;
  }
  
  
export interface IGetRoomByDisplayGroupIdsEP {
    exam_room_id: number;
    exam_room_code: string;
    exam_room_name: string;
    display_group_id: number;
  }
  