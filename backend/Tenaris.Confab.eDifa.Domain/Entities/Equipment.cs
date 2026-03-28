using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Tenaris.Confab.eDifa.Domain.Entities
{
    public class Equipment
    {
        public int idEquipment { get; set; }
        public string Description { get; set; }
        public bool Enabled { get; set; }
        public int ? idStationGroup { get; set; }
        public int EquipsGroup { get; set; }

        public Station StationGroup { get; set; }
        public StationQuality stationQuality { get; set; }
        public Line Line { get; set; }
        public Zone Zone { get; set; }
        public List<IndicatorGroup> IndicatorsGroup { get; set; }

        public int ? GroupEquipment { get; set; }

        public int NumOrder { get; set; }
    }
}
