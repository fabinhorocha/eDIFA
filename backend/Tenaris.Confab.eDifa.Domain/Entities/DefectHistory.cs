using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Tenaris.Confab.eDifa.Domain.Entities
{
    public class DefectHistory
    {
        public string Factory { get; set; }
        public DateTime DateDefect { get; set; }
        public string Tube { get; set; }
        public string Station { get; set; }
        public string StationDesc { get; set; }
        public string DefectCode{ get; set; }
        public string DefectDesc{ get; set; }
        public string OrderNumber { get; set; }
        public string ApplicationNumber { get; set; }
        public string Grade { get; set; }
        public float? Diameter { get; set; }
        public float? Thickness { get; set; }
        public DateTime? ScaleDeliveryDate { get; set; }
        public DateTime? ScaleDeliveryShiftDate { get; set; }
        public DefectAction Action { get; set; }

    }

    
}
