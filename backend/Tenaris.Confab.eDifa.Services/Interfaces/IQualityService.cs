using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Tenaris.Confab.eDifa.Services
{
    public interface IQualityService
    {
        List<object> GetDataQuality(string webSessionId, string webPageId, int pageId, int idIndicator, string analysisPeriod, string dateInitial, string dateEnd, int? shiftNumber = null, decimal? diameter = null, decimal? thickness = null, List<string> grades = null, List<string> batches = null);

        object GetDataDetailsQuality(string webSessionId, string webPageId, int pageId, int idIndicator, string idEquipment, string idStationGroup, string idLine, string idZone, DateTime startDate, DateTime endDate);
    }
}
