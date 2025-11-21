using Microsoft.AspNetCore.Http;

namespace ECommerce.Dtos
{
    public class ProductCreateDto
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public decimal Price { get; set; }
        public int Stock { get; set; }
        public int CategoryId { get; set; }
        public string ImageUrl { get; set; } = string.Empty;
        public IFormFile? Image { get; set; }
        public bool Status { get; set; } // ✅ match the model
    }
}
