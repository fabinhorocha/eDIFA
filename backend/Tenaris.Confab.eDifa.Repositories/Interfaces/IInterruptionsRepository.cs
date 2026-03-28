using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Tenaris.Confab.eDifa.Domain.Entities;
using Action = Tenaris.Confab.eDifa.Domain.Entities.Action;

namespace Tenaris.Confab.eDifa.Repositories
{
    public interface IInterruptionsRepository
    {

        List<InterruptionHistory> GetInterruptions(int? idEquipment,  int? idStationGroup, int? idLine, int? idZone, DateTime startDate, DateTime endDate);

        
    }
}
