namespace ServiceRequestFeature.Application.DTO
{
    public class CreateServiceRequestResponse
    {
        public string RequestId { get; set; } = string.Empty;
    }

    public class UpdateServiceRequestResponse
    {
        public string RequestId { get; set; } = string.Empty;
    }

    public class DeleteServiceRequestResponse
    {
        public string RequestId { get; set; } = string.Empty;
    }

    public class GetAllServiceRequestsItem
    {
        public string RequestId { get; set; } = string.Empty;
        public string RequestType { get; set; } = string.Empty;
        public string Details { get; set; } = string.Empty;
        public string Status { get; set; } = string.Empty;
        public string RequesterUserId { get; set; } = string.Empty;
        public string RequesterUserName { get; set; } = string.Empty;
        public string? AssignedToUserId { get; set; }
        public string? AssignedToUserName { get; set; }
        public string? Resolution { get; set; }
        public DateTime? CreatedOn { get; set; }
        public string? CreatedByUserId { get; set; }
        public string? CreatedByUserName { get; set; }
        public DateTime? ModifiedOn { get; set; }
    }

    public class GetAllServiceRequestsResponse
    {
        public List<GetAllServiceRequestsItem> ServiceRequests { get; set; } = new();
    }
}
