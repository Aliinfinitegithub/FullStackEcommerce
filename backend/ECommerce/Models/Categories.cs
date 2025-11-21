using System.Collections.Generic;

namespace ECommerce.Models
{
    public class Category
    {
        public int CategoryId { get; set; }
        public string Name { get; set; } = string.Empty;

        // Optional description
        public string? Description { get; set; }

        // Navigation property for related products
        public ICollection<Product>? Products { get; set; }
    }
}
