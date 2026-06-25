using AutoMapper;
using HRMS.Core.Postgres.Helper;
using HRMS.Core.Telemetry.Exceptions;
using HRMS.Shared.Application.Constants;
using HRMS.Shared.Application.DTOs;
using MediatR;
using Microsoft.AspNetCore.Http;
using PayrollFeature.Application.Repository;
using PayrollFeature.Domain;
using UserFeature.Application.DTO;

namespace PayrollFeature.Application.DTO
{
    public class ProcessPayrollHandler : IRequestHandler<ProcessPayrollRequest, BaseResponse<ProcessPayrollResponse>>
    {
        private readonly IPayrollRepository _payrollRepository;
        private readonly IMediator _mediator;

        public ProcessPayrollHandler(IPayrollRepository payrollRepository, IMediator mediator)
        {
            _payrollRepository = payrollRepository;
            _mediator = mediator;
        }

        public async Task<BaseResponse<ProcessPayrollResponse>> Handle(ProcessPayrollRequest request, CancellationToken cancellationToken)
        {
            if (request?.RequestParam == null)
                throw new BadRequestException(string.Format(Messaging.InvalidRequest));

            // Retrieve employee details using MediatR
            var userQuery = new GetAllUsersRequest
            {
                RequestParam = new GetAllUsersDto { UserId = request.RequestParam.UserId }
            };

            var userResult = await _mediator.Send(userQuery);
            var user = userResult?.Data?.Users?.FirstOrDefault();
            if (user == null)
                throw new NotFoundException("Employee not found.");

            // Calculate payroll details
            double baseSalary = user.Salary;
            double grossPay = baseSalary / 12.0;
            double tax = grossPay * 0.20; // 20% tax
            double netPay = grossPay - tax;

            // Check if record exists for this employee, month and year
            var existing = await _payrollRepository.GetItemAsync(x => 
                x.UserId == request.RequestParam.UserId && 
                x.Month == request.RequestParam.Month && 
                x.Year == request.RequestParam.Year && 
                x.DocumentType == nameof(Payroll));

            Payroll record;
            if (existing != null)
            {
                existing.GrossPay = grossPay;
                existing.Tax = tax;
                existing.NetPay = netPay;
                existing.ModifiedOn = DateTime.UtcNow;
                record = await _payrollRepository.UpdateItemAsync(existing.Id, existing);
            }
            else
            {
                record = new Payroll
                {
                    UserId = user.UserId ?? request.RequestParam.UserId,
                    UserName = user.Name ?? "Employee",
                    GrossPay = grossPay,
                    Tax = tax,
                    NetPay = netPay,
                    Month = request.RequestParam.Month,
                    Year = request.RequestParam.Year,
                    Status = "Paid",
                    PaidOn = DateTime.UtcNow,
                    CreatedOn = DateTime.UtcNow
                };
                record = await _payrollRepository.AddItemAsync(record);
            }

            return new BaseResponse<ProcessPayrollResponse>
            {
                Data = new ProcessPayrollResponse { PayrollId = record.Id },
                StatusCode = StatusCodes.Status200OK,
                Message = "Payroll processed successfully.",
                Success = true
            };
        }
    }

    public class GetPayrollHandler : IRequestHandler<GetPayrollRequest, BaseResponsePagination<GetPayrollResponse>>
    {
        private readonly IMapper _mapper;
        private readonly IPayrollRepository _payrollRepository;

        public GetPayrollHandler(IPayrollRepository payrollRepository, IMapper mapper)
        {
            _mapper = mapper;
            _payrollRepository = payrollRepository;
        }

        public async Task<BaseResponsePagination<GetPayrollResponse>> Handle(GetPayrollRequest request, CancellationToken cancellationToken)
        {
            if (request == null)
                throw new BadRequestException(string.Format(Messaging.InvalidRequest));

            var response = new BaseResponsePagination<GetPayrollResponse>();
            System.Linq.Expressions.Expression<Func<Payroll, bool>> filter = x => x.DocumentType == nameof(Payroll);

            if (request.RequestParam != null)
            {
                var req = request.RequestParam;
                if (!string.IsNullOrEmpty(req.UserId))
                    filter = filter.And(x => x.UserId == req.UserId);

                if (req.Month.HasValue && req.Month.Value > 0)
                    filter = filter.And(x => x.Month == req.Month.Value);

                if (req.Year.HasValue && req.Year.Value > 0)
                    filter = filter.And(x => x.Year == req.Year.Value);
            }

            var orderBy = (System.Linq.Expressions.Expression<Func<Payroll, DateTime?>>)(x => x.CreatedOn);
            (var records, int count) = await _payrollRepository.GetItemsWithCountAsync(filter, request, orderBy);

            if (records != null && records.Any())
            {
                var data = _mapper.Map<IReadOnlyList<Payroll>, IReadOnlyList<GetPayrollItem>>(records.ToList());
                response.Data = new GetPayrollResponse { Records = data.ToList() };

                if (request.PageCriteria != null && request.PageCriteria.EnablePage)
                {
                    response.Meta = new Meta
                    {
                        Skip = request.PageCriteria.Skip,
                        Take = request.PageCriteria.PageSize,
                        TotalCount = count
                    };
                }
            }

            response.Success = true;
            response.StatusCode = StatusCodes.Status200OK;
            return response;
        }
    }
}
