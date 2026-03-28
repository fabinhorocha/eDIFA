using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Tenaris.Confab.eDifa.Domain.Entities
{
    public class InterruptionHistory
    {

        public int idInterruptionHistory { get; set; }
        public int idEquipment{ get; set; }
        public DateTime Date { get; set; }
        public int shiftNumber { get; set; }
        public int idInterruptionType { get; set; }
        public int idInterruptionCode { get; set; }
        public DateTime ? initialDate { get; set; }
        public System.DateTime ? finalDate { get; set; }
        public System.DateTime ? shiftInitialTime { get; set; }
        public System.DateTime ? shiftFinalTime { get; set; }
        public System.DateTime ? startDateTime { get; set; }
        public System.DateTime ? endDateTime { get; set; }
        public int  idStage { get; set; }
        public string Comments { get; set; }
        public System.DateTime? InsDateTime { get; set; }
        public System.DateTime? UpdDateTime { get; set; }
        public IntCode intCode { get; set; }        
        public Stage Stage { get; set; }
        public Station StationGroup { get; set; }
        public Equipment Equipment { get; set; }

        public InterruptionGroup interruptionGroup { get; set; }

        public double Diff { get; set; }
        
        public ActionInterruption actionInterruption { get; set; }

        public bool checkAction { get; set; }
    }
}
