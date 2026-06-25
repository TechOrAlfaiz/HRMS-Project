using HRMS.Core.Postgres.Common;

namespace LeaveFeature.Domain
{
    public class LeaveRequest : BaseEntity
    {
        public string UserId { get; set; } = string.Empty;
        public string UserName { get; set; } = string.Empty;
        public DateTime StartDate { get; set; }
        public DateTime EndDate { get; set; }
        public string LeaveType { get; set; } = "Annual"; // Sick, Annual, Casual, Maternity, Paternity, unpaid
        public string Reason { get; set; } = string.Empty;
        public string Status { get; set; } = "Pending"; // Pending, Approved, Rejected
    }
}
