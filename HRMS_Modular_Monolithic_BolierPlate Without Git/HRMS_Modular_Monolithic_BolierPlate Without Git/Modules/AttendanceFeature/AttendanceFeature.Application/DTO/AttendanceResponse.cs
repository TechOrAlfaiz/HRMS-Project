using HRMS.Shared.Application.DTOs;

namespace AttendanceFeature.Application.DTO
{
    public class ClockInResponse
    {
        public string AttendanceId { get; set; } = string.Empty;
        public DateTime ClockInTime { get; set; }
    }

    public class ClockOutResponse
    {
        public string AttendanceId { get; set; } = string.Empty;
        public DateTime ClockOutTime { get; set; }
        public double WorkingHours { get; set; }
    }

    public class GetAttendanceItem
    {
        public string AttendanceId { get; set; } = string.Empty;
        public string UserId { get; set; } = string.Empty;
        public string UserName { get; set; } = string.Empty;
        public DateTime? ClockIn { get; set; }
        public DateTime? ClockOut { get; set; }
        public double WorkingHours { get; set; }
        public string Status { get; set; } = "Present";
    }

    public class GetAttendanceResponse
    {
        public List<GetAttendanceItem>? Records { get; set; }
    }
}
