using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Tenaris.Confab.eDifa.Domain.Entities
{
    public class Action
    {
        public int? idAction { get; set; }        
        public int idInterruption { get; set; }
        public string Problem { get; set; }
        public string actionPlan { get; set; }
        public string Owner { get; set; }
        public int? vlTime { get; set; }
        public DateTime dtStart { get; set; }
        public DateTime dtDeadLine { get; set; }
        public DateTime? dtEnd { get; set; }
        public string auditUser { get; set; }
        public DateTime? auditInsert { get; set; }
        public DateTime? auditUpdate { get; set; }
        public IntCode intCode { get; set; }
        public bool Done { get; set; }
        public Status Status { get; set; }
        public object StatusLegend { get; set; }
        public List<ActionInterruption> actionInterruptions { get; set; }


    }

    public class ActionEquipment
    {

        public int? idAction { get; set; }
        public int idEquipment { get; set; }
        public Equipment equipment { get; set; }

    }

    public class DefectAction
    {
        public int? IdAction { get; set; }
        public string Factory { get; set; }
        public string Station { get; set; }
        public string DefectCode { get; set; }
        public string DefectDesc { get; set; }
        public string Problem { get; set; }
        public string ActionPlan { get; set; }
        public string Owner { get; set; }
        public int? VlTime { get; set; }
        public DateTime DtStart { get; set; }
        public DateTime DtDeadLine { get; set; }
        public DateTime? DtEnd { get; set; }
        public string AuditUser { get; set; }
        public DateTime? AuditInsert { get; set; }
        public DateTime? AuditUpdate { get; set; }
        public bool Done { get; set; }


    }

    public class ActionInterruption{

        public int ? idAction { get; set; }
        public int ? idInterruptionHistory { get; set; }

        public Action action { get; set; }
        
        public InterruptionHistory interruptionHistory { get; set; }
    }

    public enum Status
    {
        doneOnTime = 1,
        doneOnDelay = 2,
        pendentOnTime = 3,
        pendentOnDelay = 4
    }
}
