package com.example.platform.service;

import com.example.platform.dto.UserCreateDto;
import com.example.platform.dto.UserDto;
import com.example.platform.model.User;
import com.example.platform.repository.LeadRepository;
import com.example.platform.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final LeadRepository leadRepository;
    private final PasswordEncoder passwordEncoder;

    public UserService(UserRepository userRepository, LeadRepository leadRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.leadRepository = leadRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Transactional(readOnly = true)
    public List<UserDto> getAllUsers() {
        return userRepository.findAll().stream()
                .map(user -> {
                    long leadCount = leadRepository.countByAssignedToId(user.getId());
                    return UserDto.fromEntity(user, leadCount);
                })
                .toList();
    }

    @Transactional
    public UserDto createUser(UserCreateDto dto) {
        if (userRepository.existsByEmail(dto.getEmail().trim().toLowerCase())) {
            throw new IllegalArgumentException("An account with email '" + dto.getEmail() + "' already exists.");
        }

        User user = new User();
        user.setName(dto.getName().trim());
        user.setEmail(dto.getEmail().trim().toLowerCase());
        user.setPassword(passwordEncoder.encode(dto.getPassword()));
        user.setRole(dto.getRole());

        User saved = userRepository.save(user);
        return UserDto.fromEntity(saved, 0L);
    }
}
