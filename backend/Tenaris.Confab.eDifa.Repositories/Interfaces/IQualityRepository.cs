using System;
using System.Collections.Generic;
using System.Data;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Tenaris.Confab.eDifa.Domain.Entities;

namespace Tenaris.Confab.eDifa.Repositories
{
    public interface IQualityRepository
    {
        int DeleteFilterUserValues(string WebSessionId, string WebPageId, int idIndicator, int idPage, int idFilter);

        int SetFilterUserValues(string WebSessionId, string WebPageId, int idIndicator, int idPage, int idFilter, string Expression, string TextToShow);

        int SetUserDisplayOption(string WebSessionId, string WebPageId, int idIndicator, int idPage, int idDisplayOption, string DisplayOptionValue, string DisplayOptionText);

        DataTable[] GetMonthlyDailyGraphFormula(string WebSessionId, string WebPageId, int idIndicator, int idPage, string AnalisiPeriod);

        int GetQtyTubes(DateTime initialDate, DateTime finalDate, int? shiftNumber, decimal? diameter = null, decimal? thickness = null, List<string> grades = null, List<string> batches = null);

        DataTable GetPareto(string WebSessionId, string WebPageId, int idIndicator, int idPage);

        List<DefectHistory> GetTubesDefect(DateTime initialDate, DateTime finalDate, int idIndicator,  int? idArea);
    }
}
