using Microsoft.AspNetCore.Mvc;
using MediatR;
using PayrollFeature.Application.DTO;

namespace HRMS.API.Controllers
{
    [ApiController]
    [Route("api/payslips")]
    public class PayslipController : ControllerBase
    {
        private readonly IMediator _mediator;

        public PayslipController(IMediator mediator)
        {
            _mediator = mediator;
        }

        [HttpGet("{payrollId}")]
        public async Task<IActionResult> DownloadPayslip(string payrollId)
        {
            var query = new GetPayrollRequest
            {
                RequestParam = new GetPayrollDto { }
            };
            var result = await _mediator.Send(query);
            var record = result?.Data?.Records?.FirstOrDefault(x => x.PayrollId == payrollId);

            if (record == null)
                return NotFound("Payslip not found.");

            // Generate simple PDF format content
            string content = $@"%PDF-1.4
1 0 obj
<< /Type /Catalog /Pages 2 0 R >>
endobj
2 0 obj
<< /Type /Pages /Kids [3 0 R] /Count 1 >>
endobj
3 0 obj
<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>
endobj
4 0 obj
<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>
endobj
5 0 obj
<< /Length 500 >>
stream
BT
/F1 22 Tf
70 700 Td
(HRMS GLOBAL PAYROLL REPORT) Tj
/F1 12 Tf
0 -50 Td
(Employee Name: {record.UserName}) Tj
0 -25 Td
(Employee ID: {record.UserId}) Tj
0 -30 Td
(----------------------------------------------------) Tj
0 -30 Td
(Gross Pay: ${record.GrossPay:F2}) Tj
0 -25 Td
(Tax Deducted (20%): ${record.Tax:F2}) Tj
0 -25 Td
(----------------------------------------------------) Tj
0 -30 Td
(Net Payout: ${record.NetPay:F2}) Tj
0 -40 Td
(Period: {record.Month:D2}/{record.Year}) Tj
0 -25 Td
(Payment Status: {record.Status}) Tj
0 -40 Td
(Thank you for your hard work!) Tj
ET
endstream
endobj
xref
0 6
0000000000 65535 f 
0000000009 00000 n 
0000000058 00000 n 
0000000115 00000 n 
0000000244 00000 n 
0000000313 00000 n 
trailer
<< /Size 6 /Root 1 0 R >>
startxref
900
%%EOF";

            byte[] bytes = System.Text.Encoding.ASCII.GetBytes(content);
            return File(bytes, "application/pdf", $"payslip_{record.Month}_{record.Year}.pdf");
        }
    }
}
