using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Tenaris.Confab.eDifa.Domain.Entities;

namespace Tenaris.Confab.eDifa.Services
{
    public interface IEfficiencyService
    {
        List<UtilizationData> GetUtilizationData(int? idEquipment, int? idStationGroup, int? idLine, int? idZone, DateTime startDate, DateTime endDate);

    }
}