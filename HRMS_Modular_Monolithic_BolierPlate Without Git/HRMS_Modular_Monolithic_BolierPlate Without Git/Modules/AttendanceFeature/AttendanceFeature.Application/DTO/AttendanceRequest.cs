using HRMS.Core.Postgres.Common;
using HRMS.Shared.Application.DTOs;
using MediatR;

namespace AttendanceFeature.Application.DTO
{
    public class ClockInDto
    {
        public string UserId { get; set; } = string.Empty;
        public string UserName { get; set; } = string.Empty;
    }

    public class ClockInRequest : ExecutionRequest, IRequest<BaseResponse<ClockInResponse>>
    {
        public ClockInDto? RequestParam { get; set; }
    }

    public class ClockOutDto
    {
        public string UserId { get; set; } = string.Empty;
    }

    public class ClockOutRequest : ExecutionRequest, IRequest<BaseResponse<ClockOutResponse>>
    {
        public ClockOutDto? RequestParam { get; set; }
    }

    public class GetAttendanceDto
    {
        public string? UserId { get; set; }
        public DateTime? StartDate { get; set; }
        public DateTime? EndDate { get; set; }
    }

    public class GetAttendanceRequest : Request, IRequest<BaseResponsePagination<GetAttendanceResponse>>
    {
        public GetAttendanceDto? RequestParam { get; set; }
    }
}
