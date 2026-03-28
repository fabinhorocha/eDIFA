using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Tenaris.Confab.eDifa.Domain.Entities;

namespace Tenaris.Confab.eDifa.Services
{
    public interface IInterruptionsService
    {
        List<InterruptionHistory> GetInterruptions(int? idEquipment, int? idStationGroup, int? idLine,  int? idZone, DateTime startDate, DateTime endDate);
    }
}
