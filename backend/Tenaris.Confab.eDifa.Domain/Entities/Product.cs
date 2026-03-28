using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Tenaris.Confab.eDifa.Domain.Entities
{
    public class Product
    {
        public int idProduct { get; set; }
        public decimal Diameter { get; set; }
        public decimal Thickness { get; set; }
        public int idGrade { get; set; }        
        public virtual Grade Grade { get; set; }
    }
}
