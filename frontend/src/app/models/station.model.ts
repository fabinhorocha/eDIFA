import { Equipment } from './equipment.model';
import { StationQuality } from './stationquality.model';

export class Station{

    idStation: number;
    Description: string;
    Enabled: boolean;
    Equipments: Equipment[];
    stationQuality: StationQuality;
}