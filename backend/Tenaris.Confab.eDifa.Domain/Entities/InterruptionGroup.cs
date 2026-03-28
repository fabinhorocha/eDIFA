using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Tenaris.Confab.eDifa.Domain.Entities
{
    public class InterruptionGroup
    {
        public string Code { get; set; }
        public string Description { get; set; }
        public double TotalTimeInSeconds { get; set; }
        public double Percentage { get; set; }

        public List<InterruptionHistory> Interruptions { get; set; }
    }
}
