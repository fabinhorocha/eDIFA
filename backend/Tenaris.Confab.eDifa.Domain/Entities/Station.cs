using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Tenaris.Confab.eDifa.Domain.Entities
{
    public class Station
    {
        public int idStation { get; set; }        
        public string Description { get; set; }
        public bool Enabled { get; set; }
        public List<Equipment> Equipments { get; set; }

        public StationQuality stationQuality { get; set; }
    }
}

