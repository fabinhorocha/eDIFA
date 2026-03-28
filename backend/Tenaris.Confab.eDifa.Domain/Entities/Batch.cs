using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Tenaris.Confab.eDifa.Domain.Entities
{
    public class Batch
    {
        public int idBatch { get; set; }
        public int idClient { get; set; }
        public string productionOrder { get; set; }
        public string deliveryCode { get; set; }
        public int idProduct { get; set; }
        public string couplingType { get; set; }
        public string Acessories { get; set; }
        public  Client Client { get; set; }
        public  Product Product { get; set; }

    }
}
