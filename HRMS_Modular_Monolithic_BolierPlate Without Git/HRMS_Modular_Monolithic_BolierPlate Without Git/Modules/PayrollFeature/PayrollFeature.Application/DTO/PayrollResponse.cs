using HRMS.Shared.Application.DTOs;

namespace PayrollFeature.Application.DTO
{
    public class ProcessPayrollResponse
    {
        public string PayrollId { get; set; } = string.Empty;
    }

    public class GetPayrollItem
    {
        public string PayrollId { get; set; } = string.Empty;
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

    public class GetPayrollResponse
    {
        public List<GetPayrollItem>? Records { get; set; }
    }
}
