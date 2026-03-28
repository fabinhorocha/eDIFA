import { Zone } from './zone.model';
import { Line } from './line.model';
import { Station } from './station.model';
import { Equipment } from './equipment.model';
import { QuickAccessViewModel } from './quickaccess.model';
import { UserViewModel } from './user.model';
import { NgbDate } from '@ng-bootstrap/ng-bootstrap';

export class FilterViewModel{

    Zone: Zone;
    Line: Line;
    Station: Station;
    Equipment: Equipment;
    StartDate: string;
    EndDate: string;  
    Application: string;
    Diameter: Number;
    Grade: string;
    Thickness: Number;
    QuickAccess: QuickAccessViewModel[];
    Zones: Zone[];
    User: UserViewModel;
    StartDateNgb: NgbDate;
    EndDateNgb: NgbDate;

}
