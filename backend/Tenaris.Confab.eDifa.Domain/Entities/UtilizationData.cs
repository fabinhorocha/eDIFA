using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Tenaris.Confab.eDifa.Domain.Entities
{

	public class UtilizationData
	{
		public int idEquipment { get; set; }
		public DateTime Date { get; set; }		
		public float UD { get; set; }
		public float UDStd { get; set; }
		public float UDSBStd { get; set; }	

	}

	

}
