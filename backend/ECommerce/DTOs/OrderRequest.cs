using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;

namespace ECommerce.DTOs
{
    public class OrderRequest
    {
          public string? CustomerName { get; set; }
        public string? CustomerEmail { get; set; }
        public string? CustomerAddress { get; set; }

        // Extra Fields
        public string? PaymentMethod { get; set; }
        public string? OrderNotes { get; set; }
        public string? CouponCode { get; set; }

        // Items
        public List<OrderItemDto> Items { get; set; } = new();
    }
}
