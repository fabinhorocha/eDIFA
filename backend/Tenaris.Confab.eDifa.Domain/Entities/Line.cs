using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Tenaris.Confab.eDifa.Domain.Entities
{
    public class Line
    {
        public int idLine { get; set; }
        //public Zone Zone { get; set; }
        public string Description { get; set; }
        public bool Enabled { get; set; }
        public List<Station> Stations { get; set; }
    }
}
