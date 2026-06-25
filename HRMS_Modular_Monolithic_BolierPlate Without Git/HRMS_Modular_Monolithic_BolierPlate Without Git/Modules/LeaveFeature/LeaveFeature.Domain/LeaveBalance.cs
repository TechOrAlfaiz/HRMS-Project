using HRMS.Core.Postgres.Common;

namespace LeaveFeature.Domain
{
    public class LeaveBalance : BaseEntity
    {
        public string UserId { get; set; } = string.Empty;
        public int AvailableDays { get; set; } = 15;
        public int UsedDays { get; set; } = 0;
        public int PendingDays { get; set; } = 0;
    }
}
