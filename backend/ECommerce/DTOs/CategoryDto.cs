// Dtos/CategoryDto.cs
namespace ECommerce.Dtos
{
    public class CategoryDto
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public string? Description { get; set; } // optional
    }
}
