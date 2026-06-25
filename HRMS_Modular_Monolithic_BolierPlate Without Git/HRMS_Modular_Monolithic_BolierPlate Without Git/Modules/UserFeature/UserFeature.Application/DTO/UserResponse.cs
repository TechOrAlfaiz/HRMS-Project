using HRMS.Shared.Application.DTOs;

namespace UserFeature.Application.DTO
{
    public class CreateUserResponse
    {
        public string? UserId { get; set; }
    }

    public class UpdateUserResponse
    {
        public string? UserId { get; set; }
    }

    public class DeleteUserResponse
    {
        public string? UserId { get; set; }
    }

    public class GetAllUsersItem
    {
        public string? UserId { get; set; }
        public string? Email { get; set; }
        public string? Name { get; set; }
        public string? Role { get; set; }
        public string? Department { get; set; }
        public string? Designation { get; set; }
        public double Salary { get; set; }
        public string? Status { get; set; }
        public DateTime? CreatedOn { get; set; }
        public string? ProfilePicture { get; set; }
    }

    public class GetAllUsersResponse
    {
        public List<GetAllUsersItem>? Users { get; set; }
    }

    public class UserDto
    {
        public string Id { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
        public string Name { get; set; } = string.Empty;
        public string Role { get; set; } = string.Empty;
        public string? Department { get; set; }
        public string? Designation { get; set; }
    }

    public class LoginResponse
    {
        public string Token { get; set; } = string.Empty;
        public UserDto User { get; set; } = new UserDto();
    }
}
