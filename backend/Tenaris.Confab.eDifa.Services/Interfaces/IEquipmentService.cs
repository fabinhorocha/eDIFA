using System.Collections.Generic;
using Tenaris.Confab.eDifa.Domain.Entities;

namespace Tenaris.Confab.eDifa.Services
{
    public interface IEquipmentService
    {
        List<Zone> GetAllEquipments(int? idEquipment);

        List<StationQuality> GetEquipmentsQuality(int? idEquipment, int? idLine);
    }
}
