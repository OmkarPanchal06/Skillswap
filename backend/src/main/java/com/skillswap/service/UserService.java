package com.skillswap.service;

import com.skillswap.model.User;
import com.skillswap.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.NoSuchElementException;

@Service
public class UserService {

    private final UserRepository repo;

    public UserService(UserRepository repo) {
        this.repo = repo;
    }

    public User register(User user) {
        if (repo.existsByEmail(user.getEmail())) {
            throw new IllegalArgumentException("Email already registered: " + user.getEmail());
        }
        return repo.save(user);
    }

    public List<User> getAllUsers() {
        return repo.findAll();
    }

    public User getUserById(Long id) {
        return repo.findById(id)
                .orElseThrow(() -> new NoSuchElementException("User not found: " + id));
    }

    public User updateUser(Long id, User updated) {
        User existing = getUserById(id);
        existing.setName(updated.getName());
        existing.setBio(updated.getBio());
        existing.setAvatarUrl(updated.getAvatarUrl());
        existing.setSkillsOffered(updated.getSkillsOffered());
        existing.setSkillsWanted(updated.getSkillsWanted());
        return repo.save(existing);
    }

    public void deleteUser(Long id) {
        if (!repo.existsById(id)) {
            throw new NoSuchElementException("User not found: " + id);
        }
        repo.deleteById(id);
    }
}
