namespace LeaveFeature.Application.DTO
{
    public class ApplyLeaveResponse
    {
        public string RequestId { get; set; } = string.Empty;
    }

    public class UpdateLeaveStatusResponse
    {
        public string RequestId { get; set; } = string.Empty;
    }

    public class GetLeaveHistoryItem
    {
        public string RequestId { get; set; } = string.Empty;
        public string UserId { get; set; } = string.Empty;
        public string UserName { get; set; } = string.Empty;
        public DateTime StartDate { get; set; }
        public DateTime EndDate { get; set; }
        public string LeaveType { get; set; } = string.Empty;
        public string Reason { get; set; } = string.Empty;
        public string Status { get; set; } = string.Empty;
        public DateTime? CreatedOn { get; set; }
    }

    public class GetLeaveHistoryResponse
    {
        public List<GetLeaveHistoryItem> Records { get; set; } = new();
    }

    public class GetLeaveBalanceResponse
    {
        public string UserId { get; set; } = string.Empty;
        public int AvailableDays { get; set; }
        public int UsedDays { get; set; }
        public int PendingDays { get; set; }
    }
}
