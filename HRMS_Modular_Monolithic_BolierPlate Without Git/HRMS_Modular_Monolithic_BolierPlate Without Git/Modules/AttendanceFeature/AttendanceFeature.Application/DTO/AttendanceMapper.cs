using AutoMapper;
using AttendanceFeature.Domain;

namespace AttendanceFeature.Application.DTO
{
    public class GetAttendanceMapper : Profile
    {
        public GetAttendanceMapper()
        {
            CreateMap<Attendance, GetAttendanceItem>()
                .ForMember(dest => dest.AttendanceId, opt => opt.MapFrom(src => src.Id));
        }
    }
}
