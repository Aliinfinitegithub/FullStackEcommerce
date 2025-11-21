namespace ECommerce.DTOs
{
    public class UpdateOrderStatusRequest
    {
        public int OrderId { get; set; }   // Order to update
        public string Status { get; set; } = string.Empty; // e.g. "Pending", "Processing", "Shipped", "Delivered", "Cancelled"
    }
}
