package com.example.Chat.Application.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Instant;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class ChatMessageResponseDTO {
    private Long id;
    private String roomId;
    private String sender;
    private String content;
    private Instant timestamp;
}
