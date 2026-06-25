using HRMS.Core.Postgres.Common;
using HRMS.Shared.Application.DTOs;
using MediatR;

namespace PayrollFeature.Application.DTO
{
    public class ProcessPayrollDto
    {
        public string UserId { get; set; } = string.Empty;
        public int Month { get; set; }
        public int Year { get; set; }
    }

    public class ProcessPayrollRequest : ExecutionRequest, IRequest<BaseResponse<ProcessPayrollResponse>>
    {
        public ProcessPayrollDto? RequestParam { get; set; }
    }

    public class GetPayrollDto
    {
        public string? UserId { get; set; }
        public int? Month { get; set; }
        public int? Year { get; set; }
    }

    public class GetPayrollRequest : Request, IRequest<BaseResponsePagination<GetPayrollResponse>>
    {
        public GetPayrollDto? RequestParam { get; set; }
    }
}
