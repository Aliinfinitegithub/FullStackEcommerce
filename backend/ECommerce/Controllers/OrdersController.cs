using ECommerce.Data;
using ECommerce.DTOs;
using ECommerce.Models;
using ECommerce.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System;
using System.Linq;
using System.Threading.Tasks;

namespace ECommerce.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class OrdersController : ControllerBase
    {
        private readonly ApplicationDbContext _context;
        private readonly IEmailService _emailService;

        public OrdersController(ApplicationDbContext context, IEmailService emailService)
        {
            _context = context;
            _emailService = emailService;
        }

        // =========================
        // Place a new order (Public)
        // =========================
        [AllowAnonymous]
        [HttpPost("place")]
        public async Task<IActionResult> PlaceOrder([FromBody] OrderDto orderDto)
        {
            if (orderDto == null || orderDto.Items == null || !orderDto.Items.Any())
                return BadRequest(new { message = "Order data is invalid." });

            var order = new Order
            {
                CustomerName = orderDto.CustomerName,
                CustomerEmail = orderDto.CustomerEmail,
                CustomerPhone = orderDto.CustomerPhone,
                CustomerAddress = orderDto.CustomerAddress,
                PaymentMethod = orderDto.PaymentMethod,
                OrderNotes = orderDto.OrderNotes,
                CouponCode = orderDto.CouponCode,
                TermsAccepted = orderDto.TermsAccepted,
                Subtotal = orderDto.Subtotal,
                ShippingFee = orderDto.ShippingFee,
                Tax = orderDto.Tax,
                TotalPrice = orderDto.TotalPrice,
                Status = "Processing",
                CreatedAt = DateTime.Now,
                OrderItems = orderDto.Items.Select(i => new OrderItem
                {
                    ProductId = i.ProductId,
                    ProductName = i.ProductName,
                    Quantity = i.Quantity,
                    Price = i.Price
                }).ToList()
            };

            _context.Orders.Add(order);

            try
            {
                await _context.SaveChangesAsync();

                var emailSent = await _emailService.SendOrderConfirmationAsync(order);

                return Ok(new
                {
                    orderId = order.Id,
                    customerName = order.CustomerName,
                    totalPrice = order.TotalPrice,
                    status = order.Status,
                    createdAt = order.CreatedAt,
                    items = order.OrderItems.Select(i => new
                    {
                        i.ProductId,
                        i.ProductName,
                        i.Quantity,
                        i.Price
                    }).ToList(),
                    emailSent
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Unexpected error.", details = ex.Message });
            }
        }

        // =========================
        // Admin: Get all orders
        // =========================
        [Authorize(Roles = "Admin")]
        [HttpGet("all")]
        public async Task<IActionResult> GetAllOrders()
        {
            var orders = await _context.Orders
                .Include(o => o.OrderItems)
                .OrderByDescending(o => o.CreatedAt)
                .ToListAsync();

            // Map to DTO for frontend
            var ordersDto = orders.Select(o => new
            {
                o.Id,
                o.CustomerName,
                o.CustomerEmail,
                o.CustomerPhone,
                o.CustomerAddress,
                o.PaymentMethod,
                o.Status,
                o.Subtotal,
                o.ShippingFee,
                o.Tax,
                TotalPrice = o.TotalPrice,
                CreatedAt = o.CreatedAt,
                Items = o.OrderItems.Select(i => new
                {
                    i.ProductId,
                    i.ProductName,
                    i.Quantity,
                    i.Price
                }).ToList()
            });

            return Ok(ordersDto);
        }

        // =========================
        // Admin: Delete an order
        // =========================
        [Authorize(Roles = "Admin")]
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteOrder(int id)
        {
            var order = await _context.Orders
                .Include(o => o.OrderItems)
                .FirstOrDefaultAsync(o => o.Id == id);

            if (order == null) return NotFound(new { message = "Order not found." });

            _context.OrderItems.RemoveRange(order.OrderItems);
            _context.Orders.Remove(order);
            await _context.SaveChangesAsync();

            return Ok(new { message = "Order deleted successfully." });
        }

        // =========================
        // Test Email (Dev Only)
        // =========================
        [AllowAnonymous]
        [HttpGet("test-email")]
        public async Task<IActionResult> TestEmail([FromServices] IEmailService emailService)
        {
            var fakeOrder = new Order
            {
                Id = 999,
                CustomerName = "Test User",
                CustomerEmail = "your-email@gmail.com",
                TotalPrice = 100,
                Status = "Testing",
                CreatedAt = DateTime.Now,
                OrderItems = new[] { new OrderItem { ProductId = 1, ProductName = "Test Product", Quantity = 1, Price = 100 } }.ToList()
            };

            var sent = await emailService.SendOrderConfirmationAsync(fakeOrder);

            if (sent) return Ok(new { message = "✅ Test email sent successfully!" });
            else return StatusCode(500, new { message = "❌ Failed to send email. Check logs." });
        }
    }
}
