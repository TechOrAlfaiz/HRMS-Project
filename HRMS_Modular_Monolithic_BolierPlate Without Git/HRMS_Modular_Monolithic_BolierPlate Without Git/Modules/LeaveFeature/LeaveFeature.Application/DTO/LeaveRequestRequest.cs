using HRMS.Core.Postgres.Common;
using HRMS.Shared.Application.DTOs;
using MediatR;

namespace LeaveFeature.Application.DTO
{
    public class ApplyLeaveDto
    {
        public string UserId { get; set; } = string.Empty;
        public string UserName { get; set; } = string.Empty;
        public DateTime StartDate { get; set; }
        public DateTime EndDate { get; set; }
        public string LeaveType { get; set; } = "Annual";
        public string Reason { get; set; } = string.Empty;
    }

    public class ApplyLeaveRequest : ExecutionRequest, IRequest<BaseResponse<ApplyLeaveResponse>>
    {
        public ApplyLeaveDto? RequestParam { get; set; }
    }

    public class UpdateLeaveStatusDto
    {
        public string RequestId { get; set; } = string.Empty;
        public string Status { get; set; } = "Approved"; // Approved, Rejected
    }

    public class UpdateLeaveStatusRequest : ExecutionRequest, IRequest<BaseResponse<UpdateLeaveStatusResponse>>
    {
        public UpdateLeaveStatusDto? RequestParam { get; set; }
    }

    public class GetLeaveHistoryDto
    {
        public string? UserId { get; set; }
        public string? Status { get; set; }
    }

    public class GetLeaveHistoryRequest : Request, IRequest<BaseResponsePagination<GetLeaveHistoryResponse>>
    {
        public GetLeaveHistoryDto? RequestParam { get; set; }
    }

    public class GetLeaveBalanceDto
    {
        public string UserId { get; set; } = string.Empty;
    }

    public class GetLeaveBalanceRequest : Request, IRequest<BaseResponse<GetLeaveBalanceResponse>>
    {
        public GetLeaveBalanceDto? RequestParam { get; set; }
    }
}
