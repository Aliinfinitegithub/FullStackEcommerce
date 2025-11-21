using ECommerce.Models;
using Microsoft.Extensions.Options;
using System;
using System.Net;
using System.Net.Mail;
using System.Threading.Tasks;

namespace ECommerce.Services
{
    public class EmailService : IEmailService
    {
        private readonly SmtpSettings _smtp;

        public EmailService(IOptions<SmtpSettings> smtp)
        {
            _smtp = smtp.Value;  // ✅ Your requested constructor
        }

        public async Task<bool> SendEmailAsync(string to, string subject, string body)
        {
            try
            {
                using var smtpClient = new SmtpClient(_smtp.Host, _smtp.Port)
                {
                    Credentials = new NetworkCredential(_smtp.UserName, _smtp.Password),
                    EnableSsl = _smtp.EnableSsl
                };

                var mailMessage = new MailMessage
                {
                    From = new MailAddress(_smtp.SenderEmail, _smtp.SenderName),
                    Subject = subject ?? string.Empty,
                    Body = body ?? string.Empty,
                    IsBodyHtml = true
                };

                mailMessage.To.Add(new MailAddress(to));

                await smtpClient.SendMailAsync(mailMessage);
                Console.WriteLine($"✅ Email sent to {to}");
                return true;
            }
            catch (Exception ex)
            {
                Console.WriteLine($"❌ Email send failed: {ex.Message}");
                return false;
            }
        }

        public async Task<bool> SendOrderConfirmationAsync(Order order)
        {
            if (order == null) throw new ArgumentNullException(nameof(order));

            string subject = $"Order Confirmation - #{order.Id}";
            string body = $@"
                <h2>Thank you for your order, {order.CustomerName}!</h2>
                <p><b>Order ID:</b> {order.Id}</p>
                <p><b>Order Date:</b> {order.CreatedAt:yyyy-MM-dd HH:mm}</p>
                <p><b>Total:</b> {order.TotalPrice:C}</p>
                <h3>🛒 Items:</h3>
                <ul>
            ";

            if (order.OrderItems != null)
            {
                foreach (var item in order.OrderItems)
                {
                    body += $"<li>{item.ProductName} × {item.Quantity} — {item.Price:C}</li>";
                }
            }

            body += "</ul>";
            body += $"<p><b>Status:</b> {order.Status}</p>";
            body += "<br/><p><i>This is an automated email from Ali Raza Store.</i></p>";

            return await SendEmailAsync(order.CustomerEmail, subject, body);
        }
    }
}
