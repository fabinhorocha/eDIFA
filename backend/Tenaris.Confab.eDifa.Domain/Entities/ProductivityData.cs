using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Tenaris.Confab.eDifa.Domain.Entities
{

	public class ProductivityData
	{
		public int idEquipment { get; set; }
		public int idZone { get; set; }
		public string Description { get; set; }
		public string Zone { get; set; }

		public List<ProductivityDataDetail> ProductivityDataDetail { get; set; }
	}

	public class ProductivityDataDetail
	{
		public string DateProc { get; set; }
		public string Processed { get; set; }
		public double Length { get; set; }
		public int Quantity { get; set; }
		public double Weight { get; set; }
		public double RealTc { get; set; }
		public double StdTc { get; set; }
		public double Effic { get; set; }
		public double UD { get; set; }
		public int STD { get; set; }
		public double EfficEqStd { get; set; }
		public int EqZoneSTD { get; set; }
	}

}
