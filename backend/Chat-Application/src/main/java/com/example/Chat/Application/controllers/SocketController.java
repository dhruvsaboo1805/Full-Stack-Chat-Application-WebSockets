package com.example.Chat.Application.controllers;

import com.example.Chat.Application.dto.ChatMessageRequestDTO;
import com.example.Chat.Application.dto.ChatMessageResponseDTO;
import com.example.Chat.Application.services.ChatService;
import lombok.RequiredArgsConstructor;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestBody;

@Controller
@RequiredArgsConstructor
public class SocketController {

    private final ChatService chatService;
    private final SimpMessagingTemplate simpMessagingTemplate;

    /**
     * Client sends STOMP message to /app/chats
     * Payload: ChatMessageRequestDTO { sender, content, roomId }
     *
     * After saving, the server broadcasts the ChatMessageResponseDTO to:
     *   /topic/rooms/{roomId}
     *
     * Clients should subscribe to: /topic/rooms/{roomId}
     */
    @MessageMapping("/chats")
    public void sendMessage(@Payload ChatMessageRequestDTO messageRequest) {
        // save message via service
        ChatMessageResponseDTO saved = chatService.saveMessage(messageRequest);
        
        // broadcast to subscribers of the room
        String destination = "/topic/rooms/" + saved.getRoomId();
        simpMessagingTemplate.convertAndSend(destination, saved);
    }
}
