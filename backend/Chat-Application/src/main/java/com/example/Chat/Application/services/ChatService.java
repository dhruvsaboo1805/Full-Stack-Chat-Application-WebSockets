package com.example.Chat.Application.services;

import com.example.Chat.Application.dto.ChatMessageRequestDTO;
import com.example.Chat.Application.dto.ChatMessageResponseDTO;
import com.example.Chat.Application.entities.ChatMessage;
import com.example.Chat.Application.entities.ChatRoom;
import com.example.Chat.Application.repositories.IChatMessageRepository;
import com.example.Chat.Application.repositories.IChatRoomRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ChatService {
    private final IChatRoomRepository roomRepo;
    private final IChatMessageRepository messageRepo;

    public ChatRoom createRoom(String name) {
        String id = UUID.randomUUID().toString();
        ChatRoom r = new ChatRoom().builder()
                .id(id)
                .name(name)
                .build();
        return roomRepo.save(r);
    }

    public List<ChatRoom> getAllRooms() {
        return roomRepo.findAll();
    }


    public ChatMessageResponseDTO saveMessage(ChatMessageRequestDTO dto) {
        ChatMessage m = new ChatMessage().builder()
                .sender(dto.getSender())
                .content(dto.getContent())
                .roomId(dto.getRoomId())
                .build();
        ChatMessage savedMessage = messageRepo.save(m);
        ChatMessageResponseDTO dtoResponse = new ChatMessageResponseDTO().builder()
                .id(savedMessage.getId())
                .sender(savedMessage.getSender())
                .content(savedMessage.getContent())
                .roomId(savedMessage.getRoomId())
                .build();
        return dtoResponse;
    }

    public List<ChatMessage> getMessages(String roomId) {
        return messageRepo.findByRoomIdOrderByTimestampAsc(roomId);
    }
}
