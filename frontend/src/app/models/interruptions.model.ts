import { Equipment } from './equipment.model';
import { Zone } from './zone.model';


export class InterruptionViewModel{

    zone: Zone;
    intCode: IntCode;
    interruptionGroup: InterruptionGroup;
    avg: number;
    qty: number;
    minutes: number;
    hours: number;
    equips: string[];
    qtyEquip: number;
    minutesEquip: number;
    qtyActions: number;
    detailsInt: InterruptionHistory[];
    detailsAction: Action[];
}

export class ChartViewModel{

    id: number;
    Labels: string[];
    Series: string[];
    Data: Array<number[]>;
    Details: InterruptionHistory[];
}

export class IntCode{
    idIntCode: number;
    Description: string
    literalCode: string
    parentId: number;
}

export class Stage {
    idStage: number;
    idShift: number;
    idBatch: number;
    idStation: number;      
}

export class InterruptionGroup{
    Code: string
    Description: string
    TotalTimeInSeconds: number;
    Percentage: number;
}

export class InterruptionHistory{
    idInterruptionHistory: number;
    idEquipment: number;
    Date: Date;
    shiftNumber: number;
    idInterruptionType: number;
    idInterruptionCode: number;
    initialDate: Date;
    finalDate: Date;
    shiftInitialTime: Date;
    shiftFinalTime: Date;
    startDateTime: Date;
    endDateTime: Date;
    idStage: number;
    Comments: string;
    InsDateTime: Date;
    UpdDateTime: Date;
    intCode: IntCode;       
    Stage: Stage;
    Equipment: Equipment;
    interruptionGroup: InterruptionGroup;
    Diff: number;
    actionInterruption: ActionInterruption;
    checkAction: boolean ;

    
}



export class InterruptActionViewModel{

    Owner: string;
    qtyDoneOnTime: number;
    qtyDoneOnDelay: number;
    qtyPendentOnTime: string;
    qtyPendentOnDelay: string;
    detailsAction: Action[];    
}

export class Action{

    idAction: number;
    idEquipment: number;
    idInterruption: number;
    Problem: string;
    actionPlan: string;
    Owner: string;
    vlTime: number;
    dtStart: Date;
    dtDeadLine: Date;
    dtEnd: Date;
    auditUser: string;
    auditInsert: Date;
    auditUpdate: Date;
    Equipment: Equipment;
    intCode: IntCode
    deadLineStr: string;
    dtStartStr: string;
    Done: boolean;
    Status: number;    
    StatusLegend: any;
    actionInterruptions: ActionInterruption[]
    initialDate: Date;

}

export class ActionInterruption{

    idAction: number;
    idInterruptionHistory: number;    
    equipment: Equipment;
    action: Action;
    interruptionHistory: InterruptionHistory;
}



export class ChartViewModelAction{

    id: number;
    Labels: string[];
    Series: string[];
    Data: Array<number[]>;
    Details: Action[];
}