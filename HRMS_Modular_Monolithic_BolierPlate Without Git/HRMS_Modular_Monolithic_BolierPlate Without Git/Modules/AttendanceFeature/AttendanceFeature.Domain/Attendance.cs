using HRMS.Core.Postgres.Common;

namespace AttendanceFeature.Domain
{
    public class Attendance : BaseEntity
    {
        public string UserId { get; set; } = string.Empty;
        public string UserName { get; set; } = string.Empty;
        public DateTime? ClockIn { get; set; }
        public DateTime? ClockOut { get; set; }
        public double WorkingHours { get; set; }
        public string Status { get; set; } = "Present";
    }
}
