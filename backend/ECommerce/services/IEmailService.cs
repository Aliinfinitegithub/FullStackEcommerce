using System.Threading.Tasks;
using ECommerce.Models;

namespace ECommerce.Services
{
    public interface IEmailService
    {
        Task<bool> SendEmailAsync(string to, string subject, string body);
        Task<bool> SendOrderConfirmationAsync(Order order);
    }
}
