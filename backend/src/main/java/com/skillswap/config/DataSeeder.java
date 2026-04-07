package com.skillswap.config;

import com.skillswap.model.User;
import com.skillswap.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Profile;

import java.util.logging.Logger;

@Configuration
public class DataSeeder {

    private static final Logger log = Logger.getLogger(DataSeeder.class.getName());

    private final UserRepository repo;

    public DataSeeder(UserRepository repo) {
        this.repo = repo;
    }

    /** Seed sample data only when NOT running with the mysql profile */
    @Bean
    @Profile("!mysql")
    public CommandLineRunner seedData() {
        return args -> {
            if (repo.count() > 0) return;

            log.info("Seeding sample users...");

            repo.save(makeUser("Alice Chen",    "alice@example.com",
                "Java, Spring Boot, Microservices", "React, TypeScript, GraphQL",
                "Backend engineer with 5 years of Java experience. Loves building APIs.",
                "https://api.dicebear.com/7.x/avataaars/svg?seed=Alice"));

            repo.save(makeUser("Bob Smith",     "bob@example.com",
                "React, TypeScript, GraphQL", "Java, Spring Boot",
                "Frontend developer passionate about UI/UX and modern web frameworks.",
                "https://api.dicebear.com/7.x/avataaars/svg?seed=Bob"));

            repo.save(makeUser("Carol Johnson", "carol@example.com",
                "Python, Machine Learning, Data Science", "React, AWS, Docker",
                "Data scientist transitioning into MLOps. Keen to learn cloud & containerisation.",
                "https://api.dicebear.com/7.x/avataaars/svg?seed=Carol"));

            repo.save(makeUser("David Park",    "david@example.com",
                "AWS, Docker, Kubernetes, DevOps", "Python, Machine Learning",
                "Cloud architect helping teams ship faster. Looking to upskill in ML.",
                "https://api.dicebear.com/7.x/avataaars/svg?seed=David"));

            repo.save(makeUser("Eva Martinez",  "eva@example.com",
                "UI/UX Design, Figma, CSS", "JavaScript, React, TypeScript",
                "Product designer who wants to become a full-stack designer-developer.",
                "https://api.dicebear.com/7.x/avataaars/svg?seed=Eva"));

            log.info("Seeded " + repo.count() + " users.");
        };
    }

    private User makeUser(String name, String email,
                          String offered, String wanted,
                          String bio, String avatar) {
        User u = new User();
        u.setName(name);
        u.setEmail(email);
        u.setPassword("password123");
        u.setSkillsOffered(offered);
        u.setSkillsWanted(wanted);
        u.setBio(bio);
        u.setAvatarUrl(avatar);
        return u;
    }
}
