using System.ComponentModel.DataAnnotations;

namespace ECommerce.DTOs
{
    public class OrderItemResponse
    {
        [Required]
        public int ProductId { get; set; }

        [Range(1, int.MaxValue)]
        public int Quantity { get; set; }

        [Range(0, double.MaxValue)]
        public decimal? Price { get; set; }
    }
}
