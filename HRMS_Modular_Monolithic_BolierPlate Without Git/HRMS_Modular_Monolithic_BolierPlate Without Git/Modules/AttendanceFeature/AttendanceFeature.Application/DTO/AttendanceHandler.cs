using AutoMapper;
using HRMS.Core.Postgres.Helper;
using HRMS.Core.Telemetry.Exceptions;
using HRMS.Shared.Application.Constants;
using HRMS.Shared.Application.DTOs;
using MediatR;
using Microsoft.AspNetCore.Http;
using AttendanceFeature.Application.Repository;
using AttendanceFeature.Domain;

namespace AttendanceFeature.Application.DTO
{
    public class ClockInHandler : IRequestHandler<ClockInRequest, BaseResponse<ClockInResponse>>
    {
        private readonly IAttendanceRepository _attendanceRepository;

        public ClockInHandler(IAttendanceRepository attendanceRepository)
        {
            _attendanceRepository = attendanceRepository;
        }

        public async Task<BaseResponse<ClockInResponse>> Handle(ClockInRequest request, CancellationToken cancellationToken)
        {
            if (request?.RequestParam == null)
                throw new BadRequestException(string.Format(Messaging.InvalidRequest));

            var active = await _attendanceRepository.GetActiveAttendanceAsync(request.RequestParam.UserId);
            if (active != null)
            {
                return new BaseResponse<ClockInResponse>
                {
                    Data = new ClockInResponse 
                    { 
                        AttendanceId = active.Id, 
                        ClockInTime = active.ClockIn ?? DateTime.UtcNow 
                    },
                    StatusCode = StatusCodes.Status200OK,
                    Message = "Already clocked in.",
                    Success = true
                };
            }

            var record = new Attendance
            {
                UserId = request.RequestParam.UserId,
                UserName = request.RequestParam.UserName,
                ClockIn = DateTime.UtcNow,
                Status = "Present",
                CreatedOn = DateTime.UtcNow
            };

            record = await _attendanceRepository.AddItemAsync(record);

            return new BaseResponse<ClockInResponse>
            {
                Data = new ClockInResponse { AttendanceId = record.Id, ClockInTime = record.ClockIn.Value },
                StatusCode = StatusCodes.Status200OK,
                Message = "Clocked in successfully.",
                Success = true
            };
        }
    }

    public class ClockOutHandler : IRequestHandler<ClockOutRequest, BaseResponse<ClockOutResponse>>
    {
        private readonly IAttendanceRepository _attendanceRepository;

        public ClockOutHandler(IAttendanceRepository attendanceRepository)
        {
            _attendanceRepository = attendanceRepository;
        }

        public async Task<BaseResponse<ClockOutResponse>> Handle(ClockOutRequest request, CancellationToken cancellationToken)
        {
            if (request?.RequestParam == null)
                throw new BadRequestException(string.Format(Messaging.InvalidRequest));

            var active = await _attendanceRepository.GetActiveAttendanceAsync(request.RequestParam.UserId);
            if (active == null)
                throw new BadRequestException("No active clock-in session found.");

            active.ClockOut = DateTime.UtcNow;
            active.WorkingHours = (active.ClockOut.Value - active.ClockIn.Value).TotalHours;
            active.ModifiedOn = DateTime.UtcNow;

            await _attendanceRepository.UpdateItemAsync(active.Id, active);

            return new BaseResponse<ClockOutResponse>
            {
                Data = new ClockOutResponse 
                { 
                    AttendanceId = active.Id, 
                    ClockOutTime = active.ClockOut.Value, 
                    WorkingHours = active.WorkingHours 
                },
                StatusCode = StatusCodes.Status200OK,
                Message = "Clocked out successfully.",
                Success = true
            };
        }
    }

    public class GetAttendanceHandler : IRequestHandler<GetAttendanceRequest, BaseResponsePagination<GetAttendanceResponse>>
    {
        private readonly IMapper _mapper;
        private readonly IAttendanceRepository _attendanceRepository;

        public GetAttendanceHandler(IAttendanceRepository attendanceRepository, IMapper mapper)
        {
            _mapper = mapper;
            _attendanceRepository = attendanceRepository;
        }

        public async Task<BaseResponsePagination<GetAttendanceResponse>> Handle(GetAttendanceRequest request, CancellationToken cancellationToken)
        {
            if (request == null)
                throw new BadRequestException(string.Format(Messaging.InvalidRequest));

            var response = new BaseResponsePagination<GetAttendanceResponse>();
            System.Linq.Expressions.Expression<Func<Attendance, bool>> filter = x => x.DocumentType == nameof(Attendance);

            if (request.RequestParam != null)
            {
                var req = request.RequestParam;
                if (!string.IsNullOrEmpty(req.UserId))
                    filter = filter.And(x => x.UserId == req.UserId);

                if (req.StartDate.HasValue)
                    filter = filter.And(x => x.ClockIn >= req.StartDate.Value);

                if (req.EndDate.HasValue)
                    filter = filter.And(x => x.ClockIn <= req.EndDate.Value);
            }

            var orderBy = (System.Linq.Expressions.Expression<Func<Attendance, DateTime?>>)(x => x.ClockIn);
            (var records, int count) = await _attendanceRepository.GetItemsWithCountAsync(filter, request, orderBy);

            if (records != null && records.Any())
            {
                var data = _mapper.Map<IReadOnlyList<Attendance>, IReadOnlyList<GetAttendanceItem>>(records.ToList());
                response.Data = new GetAttendanceResponse { Records = data.ToList() };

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
