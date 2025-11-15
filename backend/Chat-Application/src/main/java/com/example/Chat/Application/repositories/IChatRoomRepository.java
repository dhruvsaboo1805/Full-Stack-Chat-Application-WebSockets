package com.example.Chat.Application.repositories;

import com.example.Chat.Application.entities.ChatRoom;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface IChatRoomRepository extends JpaRepository<ChatRoom, Long> {

}
