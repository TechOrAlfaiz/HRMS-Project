using AutoMapper;
using HRMS.Core.Telemetry.Exceptions;
using HRMS.Shared.Application.Constants;
using HRMS.Shared.Application.DTOs;
using MediatR;
using Microsoft.AspNetCore.Http;
using LeaveFeature.Application.Repository;
using LeaveFeature.Domain;

namespace LeaveFeature.Application.DTO
{
    public class ApplyLeaveHandler : IRequestHandler<ApplyLeaveRequest, BaseResponse<ApplyLeaveResponse>>
    {
        private readonly IMapper _mapper;
        private readonly ILeaveRequestRepository _requestRepo;
        private readonly ILeaveBalanceRepository _balanceRepo;

        public ApplyLeaveHandler(IMapper mapper, ILeaveRequestRepository requestRepo, ILeaveBalanceRepository balanceRepo)
        {
            _mapper = mapper;
            _requestRepo = requestRepo;
            _balanceRepo = balanceRepo;
        }

        public async Task<BaseResponse<ApplyLeaveResponse>> Handle(ApplyLeaveRequest request, CancellationToken cancellationToken)
        {
            if (request == null || request.RequestParam == null)
                throw new BadRequestException(string.Format(Messaging.InvalidRequest));

            var param = request.RequestParam;
            if (param.StartDate > param.EndDate)
                throw new BadRequestException("Start date cannot be after end date.");

            var response = new BaseResponse<ApplyLeaveResponse>();
            var leaveRequest = _mapper.Map<LeaveRequest>(param);
            leaveRequest = await _requestRepo.AddItemAsync(leaveRequest);

            if (leaveRequest != null)
            {
                // Update Leave Balance PendingDays
                var balance = await _balanceRepo.GetLeaveBalanceByUserIdAsync(param.UserId);
                if (balance == null)
                {
                    balance = new LeaveBalance
                    {
                        Id = Guid.NewGuid().ToString(),
                        UserId = param.UserId,
                        AvailableDays = 15,
                        UsedDays = 0,
                        PendingDays = 0,
                        CreatedOn = DateTime.UtcNow,
                        CreatedByUserId = param.UserId,
                        CreatedByUserName = param.UserName
                    };
                    await _balanceRepo.AddItemAsync(balance);
                }

                int days = (param.EndDate.Date - param.StartDate.Date).Days + 1;
                balance.PendingDays += days;
                balance.ModifiedOn = DateTime.UtcNow;
                await _balanceRepo.UpdateItemAsync(balance.Id, balance);

                response.Data = new ApplyLeaveResponse { RequestId = leaveRequest.Id };
                response.StatusCode = StatusCodes.Status200OK;
                response.Message = "Leave applied successfully";
                response.Success = true;
            }

            return response;
        }
    }

    public sealed class UpdateLeaveStatusHandler : IRequestHandler<UpdateLeaveStatusRequest, BaseResponse<UpdateLeaveStatusResponse>>
    {
        private readonly ILeaveRequestRepository _requestRepo;
        private readonly ILeaveBalanceRepository _balanceRepo;

        public UpdateLeaveStatusHandler(ILeaveRequestRepository requestRepo, ILeaveBalanceRepository balanceRepo)
        {
            _requestRepo = requestRepo;
            _balanceRepo = balanceRepo;
        }

        public async Task<BaseResponse<UpdateLeaveStatusResponse>> Handle(UpdateLeaveStatusRequest request, CancellationToken cancellationToken)
        {
            if (request?.RequestParam == null || string.IsNullOrEmpty(request.RequestParam.RequestId))
                throw new BadRequestException(string.Format(Messaging.InvalidRequest));

            var existing = await _requestRepo.GetLeaveRequestAsync(request.RequestParam.RequestId);
            if (existing == null)
                throw new NotFoundException(string.Format(Messaging.NotFound, nameof(LeaveRequest)));

            if (existing.Status != "Pending")
                throw new BadRequestException("Leave request is already processed.");

            string newStatus = request.RequestParam.Status;
            if (newStatus != "Approved" && newStatus != "Rejected")
                throw new BadRequestException("Status must be Approved or Rejected.");

            existing.Status = newStatus;
            existing.ModifiedOn = DateTime.UtcNow;
            await _requestRepo.UpdateItemAsync(existing.Id, existing);

            var balance = await _balanceRepo.GetLeaveBalanceByUserIdAsync(existing.UserId);
            if (balance != null)
            {
                int days = (existing.EndDate.Date - existing.StartDate.Date).Days + 1;
                balance.PendingDays = Math.Max(0, balance.PendingDays - days);

                if (newStatus == "Approved")
                {
                    balance.AvailableDays = Math.Max(0, balance.AvailableDays - days);
                    balance.UsedDays += days;
                }

                balance.ModifiedOn = DateTime.UtcNow;
                await _balanceRepo.UpdateItemAsync(balance.Id, balance);
            }

            return new BaseResponse<UpdateLeaveStatusResponse>
            {
                Data = new UpdateLeaveStatusResponse { RequestId = existing.Id },
                StatusCode = StatusCodes.Status200OK,
                Message = $"Leave request has been {newStatus.ToLower()}.",
                Success = true
            };
        }
    }

    public sealed class GetLeaveHistoryHandler : IRequestHandler<GetLeaveHistoryRequest, BaseResponsePagination<GetLeaveHistoryResponse>>
    {
        private readonly IMapper _mapper;
        private readonly ILeaveRequestRepository _requestRepo;

        public GetLeaveHistoryHandler(ILeaveRequestRepository requestRepo, IMapper mapper)
        {
            _mapper = mapper;
            _requestRepo = requestRepo;
        }

        public async Task<BaseResponsePagination<GetLeaveHistoryResponse>> Handle(GetLeaveHistoryRequest request, CancellationToken cancellationToken)
        {
            if (request == null)
                throw new BadRequestException(string.Format(Messaging.InvalidRequest));

            var response = new BaseResponsePagination<GetLeaveHistoryResponse>();
            (var items, int count) = await _requestRepo.GetLeaveHistoryWithCountAsync(request);

            if (items != null && items.Any())
            {
                var data = _mapper.Map<IReadOnlyList<LeaveRequest>, IReadOnlyList<GetLeaveHistoryItem>>(items.ToList());
                response.Data = new GetLeaveHistoryResponse { Records = data.ToList() };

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

    public sealed class GetLeaveBalanceHandler : IRequestHandler<GetLeaveBalanceRequest, BaseResponse<GetLeaveBalanceResponse>>
    {
        private readonly IMapper _mapper;
        private readonly ILeaveBalanceRepository _balanceRepo;

        public GetLeaveBalanceHandler(ILeaveBalanceRepository balanceRepo, IMapper mapper)
        {
            _mapper = mapper;
            _balanceRepo = balanceRepo;
        }

        public async Task<BaseResponse<GetLeaveBalanceResponse>> Handle(GetLeaveBalanceRequest request, CancellationToken cancellationToken)
        {
            if (request?.RequestParam == null || string.IsNullOrEmpty(request.RequestParam.UserId))
                throw new BadRequestException(string.Format(Messaging.InvalidRequest));

            var balance = await _balanceRepo.GetLeaveBalanceByUserIdAsync(request.RequestParam.UserId);
            if (balance == null)
            {
                balance = new LeaveBalance
                {
                    Id = Guid.NewGuid().ToString(),
                    UserId = request.RequestParam.UserId,
                    AvailableDays = 15,
                    UsedDays = 0,
                    PendingDays = 0,
                    CreatedOn = DateTime.UtcNow,
                    CreatedByUserId = "System",
                    CreatedByUserName = "System"
                };
                await _balanceRepo.AddItemAsync(balance);
            }

            var data = _mapper.Map<GetLeaveBalanceResponse>(balance);

            return new BaseResponse<GetLeaveBalanceResponse>
            {
                Data = data,
                StatusCode = StatusCodes.Status200OK,
                Success = true
            };
        }
    }
}
