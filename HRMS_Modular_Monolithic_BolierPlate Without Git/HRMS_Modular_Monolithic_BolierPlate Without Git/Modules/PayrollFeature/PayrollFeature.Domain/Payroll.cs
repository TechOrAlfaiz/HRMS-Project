using HRMS.Core.Postgres.Common;

namespace PayrollFeature.Domain
{
    public class Payroll : BaseEntity
    {
        public string UserId { get; set; } = string.Empty;
        public string UserName { get; set; } = string.Empty;
        public double GrossPay { get; set; }
        public double Tax { get; set; }
        public double NetPay { get; set; }
        public int Month { get; set; }
        public int Year { get; set; }
        public string Status { get; set; } = "Paid";
        public DateTime? PaidOn { get; set; }
    }
}
