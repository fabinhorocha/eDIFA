using System.Collections.Generic;

namespace Tenaris.Confab.eDifa.Domain.Entities
{
    public class IndicatorGroup
    {
        public int idIndicatorGroup { get; set; }
        public string Description { get; set; }
        public QuickAccess QuickAccess { get; set; }
        public List<Indicator> Indicators{ get; set; }
    }

    public enum IndicatorGroupType
    {
        Productivity = 1,
        Efficiency = 2,
        Interruptions = 3,
        Quality = 4

    }
}
