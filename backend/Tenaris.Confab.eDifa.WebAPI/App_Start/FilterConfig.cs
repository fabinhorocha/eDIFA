using System.Web;
using System.Web.Mvc;

namespace Tenaris.Confab.eDifa.WebAPI
{
    public class FilterConfig
    {
        public static void RegisterGlobalFilters(GlobalFilterCollection filters)
        {
            filters.Add(new HandleErrorAttribute());
        }
    }
}
