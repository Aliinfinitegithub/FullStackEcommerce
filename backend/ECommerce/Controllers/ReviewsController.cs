using Microsoft.AspNetCore.Mvc;

namespace ECommerce.Controllers
{
    public class ReviewsController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }
    }
}
