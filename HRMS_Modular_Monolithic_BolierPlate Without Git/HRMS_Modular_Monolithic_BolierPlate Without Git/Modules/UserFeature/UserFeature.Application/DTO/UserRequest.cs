using HRMS.Core.Postgres.Common;
using HRMS.Shared.Application.DTOs;
using MediatR;

namespace UserFeature.Application.DTO
{
    public interface IUserIdDto
    {
        string? UserId { get; set; }
    }

    public interface IUserPayloadDto
    {
        string Email { get; set; }
        string Name { get; set; }
        string Role { get; set; }
        string? Department { get; set; }
        string? Designation { get; set; }
        double Salary { get; set; }
        string Status { get; set; }
    }

    public class CreateUserDto : IUserPayloadDto
    {
        public string Email { get; set; } = string.Empty;
        public string Name { get; set; } = string.Empty;
        public string Role { get; set; } = "employee";
        public string Password { get; set; } = string.Empty;
        public string? Department { get; set; }
        public string? Designation { get; set; }
        public double Salary { get; set; }
        public string Status { get; set; } = "active";
    }

    public class CreateUserRequest : ExecutionRequest, IRequest<BaseResponse<CreateUserResponse>>
    {
        public CreateUserDto? RequestParam { get; set; }
    }

    public class UpdateUserDto : IUserIdDto, IUserPayloadDto
    {
        public string? UserId { get; set; }
        public string Email { get; set; } = string.Empty;
        public string Name { get; set; } = string.Empty;
        public string Role { get; set; } = "employee";
        public string? Password { get; set; }
        public string? Department { get; set; }
        public string? Designation { get; set; }
        public double Salary { get; set; }
        public string Status { get; set; } = "active";
    }

    public class UpdateUserRequest : ExecutionRequest, IRequest<BaseResponse<UpdateUserResponse>>
    {
        public UpdateUserDto? RequestParam { get; set; }
    }

    public class DeleteUserDto : IUserIdDto
    {
        public string? UserId { get; set; }
    }

    public class DeleteUserRequest : ExecutionRequest, IRequest<BaseResponse<DeleteUserResponse>>
    {
        public DeleteUserDto? RequestParam { get; set; }
    }

    public class GetAllUsersDto
    {
        public string? Email { get; set; }
        public string? Role { get; set; }
        public string? Department { get; set; }
        public string? Keyword { get; set; }
        public string? UserId { get; set; }
    }

    public class GetAllUsersRequest : Request, IRequest<BaseResponsePagination<GetAllUsersResponse>>
    {
        public GetAllUsersDto? RequestParam { get; set; }
    }

    public class LoginDto
    {
        public string Email { get; set; } = string.Empty;
        public string Password { get; set; } = string.Empty;
    }

    public class LoginRequest : ExecutionRequest, IRequest<BaseResponse<LoginResponse>>
    {
        public LoginDto? RequestParam { get; set; }
    }
}
