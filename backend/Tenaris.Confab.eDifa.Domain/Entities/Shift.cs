using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Tenaris.Confab.eDifa.Domain.Entities
{
    public class Shift
    {
        public int idShift { get; set; }
        public int shiftNumber { get; set; }
        public DateTime ? initialTime { get; set; }
        public DateTime? finalTime { get; set; }
        public int ? innerOrder { get; set; }
        public int idZone { get; set; }        
        public Zone Zone { get; set; }
    }
}
