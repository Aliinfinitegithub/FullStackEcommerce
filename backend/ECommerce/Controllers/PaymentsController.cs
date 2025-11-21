using Microsoft.AspNetCore.Mvc;

namespace ECommerce.Controllers
{
    public class PaymentsController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }
    }
}
