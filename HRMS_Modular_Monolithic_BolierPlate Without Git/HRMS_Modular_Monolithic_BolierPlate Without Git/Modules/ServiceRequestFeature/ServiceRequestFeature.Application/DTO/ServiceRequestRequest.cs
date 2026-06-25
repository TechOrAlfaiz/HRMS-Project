using HRMS.Core.Postgres.Common;
using HRMS.Shared.Application.DTOs;
using MediatR;

namespace ServiceRequestFeature.Application.DTO
{
    public interface IServiceRequestIdDto
    {
        string? RequestId { get; set; }
    }

    public interface IServiceRequestPayloadDto
    {
        string RequestType { get; set; }
        string Details { get; set; }
        string Status { get; set; }
        string RequesterUserId { get; set; }
        string RequesterUserName { get; set; }
        string? AssignedToUserId { get; set; }
        string? AssignedToUserName { get; set; }
        string? Resolution { get; set; }
    }

    public class CreateServiceRequestDto
    {
        public string RequestType { get; set; } = string.Empty;
        public string Details { get; set; } = string.Empty;
        public string RequesterUserId { get; set; } = string.Empty;
        public string RequesterUserName { get; set; } = string.Empty;
    }

    public class CreateServiceRequestRequest : ExecutionRequest, IRequest<BaseResponse<CreateServiceRequestResponse>>
    {
        public CreateServiceRequestDto? RequestParam { get; set; }
    }

    public class UpdateServiceRequestDto : IServiceRequestIdDto
    {
        public string? RequestId { get; set; }
        public string Status { get; set; } = "Pending";
        public string? AssignedToUserId { get; set; }
        public string? AssignedToUserName { get; set; }
        public string? Resolution { get; set; }
    }

    public class UpdateServiceRequestRequest : ExecutionRequest, IRequest<BaseResponse<UpdateServiceRequestResponse>>
    {
        public UpdateServiceRequestDto? RequestParam { get; set; }
    }

    public class DeleteServiceRequestDto : IServiceRequestIdDto
    {
        public string? RequestId { get; set; }
    }

    public class DeleteServiceRequestRequest : ExecutionRequest, IRequest<BaseResponse<DeleteServiceRequestResponse>>
    {
        public DeleteServiceRequestDto? RequestParam { get; set; }
    }

    public class GetAllServiceRequestsDto
    {
        public string? RequesterUserId { get; set; }
        public string? AssignedToUserId { get; set; }
        public string? Status { get; set; }
        public string? RequestType { get; set; }
        public string? Keyword { get; set; }
        public string? RequestId { get; set; }
    }

    public class GetAllServiceRequestsRequest : Request, IRequest<BaseResponsePagination<GetAllServiceRequestsResponse>>
    {
        public GetAllServiceRequestsDto? RequestParam { get; set; }
    }
}
