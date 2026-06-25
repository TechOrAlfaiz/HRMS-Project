using Microsoft.AspNetCore.Mvc;
using MediatR;
using UserFeature.Application.DTO;
using TodoFeature.Application.DTO;
using AttendanceFeature.Application.DTO;
using PayrollFeature.Application.DTO;
using LeaveFeature.Application.DTO;

namespace HRMS.API.Controllers
{
    [ApiController]
    [Route("api/copilot")]
    public class AiCopilotController : ControllerBase
    {
        private readonly IMediator _mediator;

        public AiCopilotController(IMediator mediator)
        {
            _mediator = mediator;
        }

        public class CopilotRequest
        {
            public string Prompt { get; set; } = string.Empty;
            public string UserId { get; set; } = string.Empty;
        }

        public class CopilotResponse
        {
            public string Response { get; set; } = string.Empty;
        }

        [HttpPost]
        public async Task<IActionResult> GetResponse([FromBody] CopilotRequest request)
        {
            if (string.IsNullOrWhiteSpace(request.Prompt))
                return BadRequest("Prompt is required");

            string prompt = request.Prompt.ToLower().Trim();
            string responseText = "";

            if (prompt.Contains("attendance") || prompt.Contains("clock"))
            {
                var attendanceResult = await _mediator.Send(new GetAttendanceRequest
                {
                    RequestParam = new GetAttendanceDto { UserId = request.UserId }
                });
                int count = attendanceResult?.Data?.Records?.Count ?? 0;
                var active = attendanceResult?.Data?.Records?.FirstOrDefault(x => x.ClockOut == null);
                
                responseText = active != null 
                    ? $"You are currently clocked in. You clocked in at {active.ClockIn:HH:mm}. You have registered {count} total shifts so far."
                    : $"You are currently clocked out. You have registered {count} total shifts in your history.";
            }
            else if (prompt.Contains("employee") || prompt.Contains("team") || prompt.Contains("staff"))
            {
                var usersResult = await _mediator.Send(new GetAllUsersRequest());
                int count = usersResult?.Data?.Users?.Count ?? 0;
                responseText = $"The team currently has {count} active members registered in the HRMS directory.";
            }
            else if (prompt.Contains("payroll") || prompt.Contains("salary") || prompt.Contains("payslip") || prompt.Contains("pay"))
            {
                var payrollResult = await _mediator.Send(new GetPayrollRequest
                {
                    RequestParam = new GetPayrollDto { UserId = request.UserId }
                });
                int count = payrollResult?.Data?.Records?.Count ?? 0;
                
                var userResult = await _mediator.Send(new GetAllUsersRequest
                {
                    RequestParam = new GetAllUsersDto { UserId = request.UserId }
                });
                var user = userResult?.Data?.Users?.FirstOrDefault();

                responseText = user != null
                    ? $"Your base salary is set to ${user.Salary:N2} per year. We have processed {count} payslips for you."
                    : $"You have {count} processed payslips in your payroll records.";
            }
            else if (prompt.Contains("todo") || prompt.Contains("task"))
            {
                var todoResult = await _mediator.Send(new GetAllTodosRequest
                {
                    RequestParam = new GetAllTodosDto { UserId = request.UserId }
                });
                int count = todoResult?.Data?.Todos?.Count(x => !x.IsCompleted) ?? 0;
                responseText = $"You currently have {count} pending tasks on your checklist.";
            }
            else if (prompt.Contains("leave") || prompt.Contains("vacation") || prompt.Contains("holiday") || prompt.Contains("off") || prompt.Contains("timeoff"))
            {
                var leaveResult = await _mediator.Send(new GetLeaveBalanceRequest
                {
                    RequestParam = new GetLeaveBalanceDto { UserId = request.UserId }
                });
                var balance = leaveResult?.Data;
                responseText = balance != null
                    ? $"You have {balance.AvailableDays} available leave days, {balance.UsedDays} used days, and {balance.PendingDays} pending days."
                    : "I could not find your leave balance information.";
            }
            else
            {
                responseText = $"Hi! I am your HR AI assistant. I can help you check your attendance history, search the employee directory, view pending tasks, look up your payroll, or see your leave balance. Try asking: 'Show my attendance status', 'List total employees', 'What is my leave balance?', or 'Show my pending tasks'.";
            }

            return Ok(new CopilotResponse { Response = responseText });
        }
    }
}
