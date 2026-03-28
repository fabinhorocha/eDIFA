import { Line } from './line.model';

export class Zone{

    idZone: number;
    Description: string;
    Enabled: boolean;
    numOrder: number;
    viewDefault: boolean;
    idAreaQuality: number;
    groupUserAD: string;
    Lines: Line[]
}