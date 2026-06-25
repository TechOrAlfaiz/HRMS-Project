using AutoMapper;
using LeaveFeature.Application.DTO;
using LeaveFeature.Domain;

namespace LeaveFeature.Application.DTO
{
    public class ApplyLeaveMapper : Profile
    {
        public ApplyLeaveMapper()
        {
            CreateMap<ApplyLeaveDto, LeaveRequest>()
                .ForMember(dest => dest.Id, opt => opt.MapFrom(_ => Guid.NewGuid().ToString()))
                .ForMember(dest => dest.Status, opt => opt.MapFrom(_ => "Pending"))
                .ForMember(dest => dest.CreatedOn, opt => opt.MapFrom(_ => DateTime.UtcNow))
                .ForMember(dest => dest.CreatedByUserId, opt => opt.MapFrom(src => src.UserId))
                .ForMember(dest => dest.CreatedByUserName, opt => opt.MapFrom(src => src.UserName));
        }
    }

    public class UpdateLeaveStatusMapper : Profile
    {
        public UpdateLeaveStatusMapper()
        {
            CreateMap<UpdateLeaveStatusDto, LeaveRequest>()
                .ForMember(dest => dest.Id, opt => opt.MapFrom(src => src.RequestId))
                .ForMember(dest => dest.ModifiedOn, opt => opt.MapFrom(_ => DateTime.UtcNow));
        }
    }

    public sealed class GetLeaveHistoryMapper : Profile
    {
        public GetLeaveHistoryMapper()
        {
            CreateMap<LeaveRequest, GetLeaveHistoryItem>()
                .ForMember(dest => dest.RequestId, opt => opt.MapFrom(src => src.Id));
        }
    }

    public sealed class GetLeaveBalanceMapper : Profile
    {
        public GetLeaveBalanceMapper()
        {
            CreateMap<LeaveBalance, GetLeaveBalanceResponse>();
        }
    }
}
