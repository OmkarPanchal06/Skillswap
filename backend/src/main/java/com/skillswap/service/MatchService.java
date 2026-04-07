package com.skillswap.service;

import com.skillswap.model.User;
import com.skillswap.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.stream.Collectors;
import java.util.logging.Logger;

@Service
public class MatchService {

    private static final Logger log = Logger.getLogger(MatchService.class.getName());

    private final UserRepository repo;

    public MatchService(UserRepository repo) {
        this.repo = repo;
    }

    /**
     * Find users whose skillsOffered overlap with the given user's skillsWanted,
     * and also users whose skillsWanted overlap with the given user's skillsOffered.
     * Returns matches sorted by overlap count (best match first).
     */
    public List<User> findMatches(Long userId) {
        User current = repo.findById(userId)
                .orElseThrow(() -> new NoSuchElementException("User not found: " + userId));

        Set<String> wanted  = splitSkills(current.getSkillsWanted());
        Set<String> offered = splitSkills(current.getSkillsOffered());

        log.fine("Finding matches for user " + userId + " | wants=" + wanted + " | offers=" + offered);

        return repo.findAll().stream()
                .filter(u -> !u.getId().equals(userId))
                .filter(u -> {
                    Set<String> theirOffered = splitSkills(u.getSkillsOffered());
                    Set<String> theirWanted  = splitSkills(u.getSkillsWanted());
                    return !Collections.disjoint(theirOffered, wanted)
                        || !Collections.disjoint(theirWanted, offered);
                })
                .sorted(Comparator.comparingInt((User u) -> overlapScore(u, wanted, offered)).reversed())
                .collect(Collectors.toList());
    }

    // ── helpers ───────────────────────────────────────────────────────────────

    private Set<String> splitSkills(String raw) {
        if (raw == null || raw.isBlank()) return Set.of();
        return Arrays.stream(raw.split(","))
                .map(String::trim)
                .map(String::toLowerCase)
                .filter(s -> !s.isEmpty())
                .collect(Collectors.toSet());
    }

    private int overlapScore(User u, Set<String> wanted, Set<String> offered) {
        Set<String> theirOffered = splitSkills(u.getSkillsOffered());
        Set<String> theirWanted  = splitSkills(u.getSkillsWanted());
        long theyHaveWhatIWant  = theirOffered.stream().filter(wanted::contains).count();
        long theyWantWhatIOffer = theirWanted.stream().filter(offered::contains).count();
        return (int)(theyHaveWhatIWant + theyWantWhatIOffer);
    }
}
