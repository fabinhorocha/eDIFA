using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Tenaris.Confab.eDifa.Domain.Entities
{
    public class Stage
    {

        public int idStage { get; set; }
        public int idShift { get; set; }
        public int idBatch { get; set; }
        public int idStation { get; set; }
        public  Batch Batch { get; set; }       
        public  Shift Shift { get; set; }
        public  Station Station { get; set; }
        

    }
}
