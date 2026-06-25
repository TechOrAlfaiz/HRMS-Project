using HRMS.Core.Postgres.Common;

namespace ServiceRequestFeature.Domain
{
    public class ServiceRequest : BaseEntity
    {
        public string RequestType { get; set; } = string.Empty; // e.g. "IT Support", "Equipment Request", "Facility Request", "HR Letter"
        public string Details { get; set; } = string.Empty;
        public string Status { get; set; } = "Pending"; // "Pending", "InProgress", "Resolved"
        public string RequesterUserId { get; set; } = string.Empty;
        public string RequesterUserName { get; set; } = string.Empty;
        public string? AssignedToUserId { get; set; }
        public string? AssignedToUserName { get; set; }
        public string? Resolution { get; set; }
    }
}
