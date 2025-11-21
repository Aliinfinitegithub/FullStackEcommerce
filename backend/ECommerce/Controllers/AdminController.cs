using ECommerce.Data;
using ECommerce.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System;
using System.Linq;
using System.Threading.Tasks;

namespace ECommerce.Controllers
{
    [Authorize(Roles = "Admin,Customer")]
    [ApiController]
    [Route("api/[controller]")]
    public class AdminController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public AdminController(ApplicationDbContext context)
        {
            _context = context;
        }

        // =========================
        // Accessible by both Admin and Customer
        // =========================
        [HttpGet("all-users")]
        public IActionResult GetUsers()
        {
            return Ok(new { message = "Admins and Customers can see this." });
        }

        // =========================
        // Admin only example
        // =========================
        [Authorize(Roles = "Admin")]
        [HttpGet("admin-only")]
        public IActionResult AdminOnly()
        {
            return Ok(new { message = "Only Admins can see this." });
        }

        // =========================
        // Customer only example
        // =========================
        [Authorize(Roles = "Customer")]
        [HttpGet("customer-only")]
        public IActionResult CustomerOnly()
        {
            return Ok(new { message = "Only Customers can see this." });
        }

        // =========================
        // Admin dashboard stats
        // =========================
        [Authorize(Roles = "Admin")]
        [HttpGet("stats")]
        public async Task<IActionResult> GetStats()
        {
            var totalUsers = await _context.Users.CountAsync();
            var totalProducts = await _context.Products.CountAsync();
            var totalOrders = await _context.Orders.CountAsync();

            var stats = new
            {
                Users = totalUsers,
                Products = totalProducts,
                Orders = totalOrders
            };

            return Ok(stats);
        }

        // =========================
        // Admin: Get today's orders
        // =========================
        [Authorize(Roles = "Admin")]
        [HttpGet("orders/today")]
        public async Task<IActionResult> GetTodaysOrders()
        {
            var today = DateTime.UtcNow.Date;

            var orders = await _context.Orders
                .Where(o => o.OrderDate >= today)
                .Include(o => o.OrderItems)
                .ThenInclude(i => i.Product)
                .Include(o => o.UserId)
                .ToListAsync();

            var totalRevenue = orders.Sum(o => o.TotalPrice);
            var totalOrders = orders.Count;

            var result = new
            {
                TotalOrders = totalOrders,
                TotalRevenue = totalRevenue,
                Orders = orders
            };

            return Ok(result);
        }
    }
}
