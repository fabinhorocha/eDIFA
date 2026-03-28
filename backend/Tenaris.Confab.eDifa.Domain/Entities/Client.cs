using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Tenaris.Confab.eDifa.Domain.Entities
{
    public class Client
    {
        public int idClient { get; set; }
        public string realName { get; set; }
        public string shortName { get; set; }
        public string commercialName { get; set; }
    }
}
