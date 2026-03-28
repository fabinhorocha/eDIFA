
namespace Tenaris.Confab.eDifa.Domain.Entities
{
    public class Indicator
    {
        public string Tag { get; set; }
        public string Description { get; set; }
        public string Unit { get; set; }
        public double Acc { get; set; }
        public double Std { get; set; }
        public double Delta { get; set; }
        public double Shift1 { get; set; }
        public double Shift2 { get; set; }
        public double Shift3 { get; set; }
    }
}
