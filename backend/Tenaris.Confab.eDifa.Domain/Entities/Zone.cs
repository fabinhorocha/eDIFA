using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Tenaris.Confab.eDifa.Domain.Entities
{
    public class Zone
    {
        public int idZone { get; set; }
        public string Description { get; set; }
        public bool Enabled { get; set; }
        public int numOrder { get; set; }
        public bool viewDefault { get; set; }
        public int idAreaQuality { get; set; }        
        public string groupUserAD { get; set; }
        public List<string> groupsUserAD { get; set; }
        public List<Line> Lines { get; set; }
    }
}
