using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Tenaris.Confab.eDifa.Domain.Entities
{
    public class IntCode
    {
        public int idIntCode { get; set; }
        public string Description { get; set; }
        public string literalCode { get; set; }
        public int ? parentId { get; set; }
    }
}
