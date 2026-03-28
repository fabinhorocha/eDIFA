
export class DefectViewModel{

    Factory: string;
    DefectCode: string;
    DefectDesc: string;    
    Qty: number;    
    QtyActions: number;
    DetailsDefect: DefectHistory[];
}

export class ChartViewModel{

    id: number;
    Labels: string[];
    Series: string[];
    Data: Array<number[]>;
    DetailsDefects: DefectHistory[];
}



export class DefectHistory{
    Factory: string;    
    DateDefect: Date;
    Tube: string;
    Station: string;
    StationDesc: string;
    DefectCode: string;
    DefectDesc: string;
    OrderNumber: string;
    ApplicationNumber: string;
    Grade: string;
    Diameter: number;
    Thickness: number;
    ScaleDeliveryDate: Date;
    ScaleDeliveryShiftDate: string;    
    Action: DefectAction;
    CheckAction: boolean ;
    
}


export class DefectAction{

    IdAction: number;
    Factory: string;
    Station: string;    
    DefectCode: string;
    DefectDesc: string;
    Problem: string;
    ActionPlan: string;
    Owner: string;
    VlTime: number;
    DtStart: Date;
    DtDeadLine: Date;
    DtEnd: Date;
    AuditUser: string;
    AuditInsert: Date;
    AuditUpdate: Date;    
    DeadLineStr: string;
    Done: boolean;
}