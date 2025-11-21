using ECommerce.Data;
using ECommerce.DTOs;
using ECommerce.Models;
using Microsoft.AspNetCore.SignalR;
using Microsoft.EntityFrameworkCore;
using System;
using System.Linq;
using System.Threading.Tasks;

namespace ECommerce.Hubs
{
    public class ChatHub : Hub
    {
        private readonly ApplicationDbContext _db;

        public ChatHub(ApplicationDbContext db)
        {
            _db = db;
        }

        private static ChatMessageDto ToDto(ChatMessage m) => new()
        {
            User = m.User,
            Message = m.Message,
            SessionId = m.ChatSessionId,
            Timestamp = m.Timestamp
        };

        public async Task JoinSession(int sessionId)
        {
            await Groups.AddToGroupAsync(Context.ConnectionId, $"session-{sessionId}");

            var messages = await _db.ChatMessages
                .Where(m => m.ChatSessionId == sessionId)
                .OrderBy(m => m.Timestamp)
                .ToListAsync();

            var history = messages.Select(ToDto).ToList();
            await Clients.Caller.SendAsync("LoadChatHistory", history);

            await Clients.Caller.SendAsync("ReceiveMessage", new ChatMessageDto
            {
                User = "System",
                Message = "✅ Connected to Support Chat",
                SessionId = sessionId,
                Timestamp = DateTime.UtcNow
            });
        }

        public async Task SendMessage(string user, string message, int sessionId)
        {
            var session = await _db.ChatSessions.FindAsync(sessionId);
            if (session == null)
            {
                session = new ChatSession
                {
                    CustomerName = user,
                    CreatedAt = DateTime.UtcNow
                };
                _db.ChatSessions.Add(session);
                await _db.SaveChangesAsync();
                sessionId = session.Id;
            }

            var chatMessage = new ChatMessage
            {
                User = user,
                Message = message,
                ChatSessionId = sessionId,
                Timestamp = DateTime.UtcNow
            };

            _db.ChatMessages.Add(chatMessage);
            await _db.SaveChangesAsync();

            // 🚀 Send message to everyone in this chat session
            await Clients.Group($"session-{sessionId}")
                .SendAsync("ReceiveMessage", ToDto(chatMessage));

            // 🤖 Only send auto reply for customers
            if (user != "System" && user != "Admin")
            {
                var reply = new ChatMessage
                {
                    User = "System",
                    Message = "We received your message and will reply shortly.",
                    ChatSessionId = sessionId,
                    Timestamp = DateTime.UtcNow
                };

                _db.ChatMessages.Add(reply);
                await _db.SaveChangesAsync();

                await Clients.Group($"session-{sessionId}")
                    .SendAsync("ReceiveMessage", ToDto(reply));
            }
        }

        public override async Task OnDisconnectedAsync(Exception? exception)
        {
            await base.OnDisconnectedAsync(exception);
        }
    }
}
