using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Tenaris.Confab.eDifa.Domain.Entities;

namespace Tenaris.Confab.eDifa.Repositories
{
    public interface IEfficiencyRepository
    {
        List<UtilizationData> GetUtilizationDataChart(int? idEquipment, int? idLine, int? idStationGroup, int? idZone, DateTime startDate, DateTime endDate);

    }
}
