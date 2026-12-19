
package com.employee.management.config;

import com.employee.management.entity.AppUser;
import com.employee.management.entity.Role;
import com.employee.management.repository.AppUserRepository;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.nio.charset.StandardCharsets;
import java.util.Locale;

@Component
public class AdminAccountInitializer implements CommandLineRunner {

    private static final Logger log =
            LoggerFactory.getLogger(AdminAccountInitializer.class);

    private final AppUserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Value("${ADMIN_EMAIL:}")
    private String adminEmail;

    @Value("${ADMIN_PASSWORD:}")
    private String adminPassword;

    public AdminAccountInitializer(
            AppUserRepository userRepository,
            PasswordEncoder passwordEncoder
    ) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {

        // Check whether admin credentials are configured
        if (adminEmail.isBlank() && adminPassword.isBlank()) {
            log.info("Admin initialization skipped: credentials not configured.");
            return;
        }

        // Both credentials are required
        if (adminEmail.isBlank() || adminPassword.isBlank()) {
            throw new IllegalStateException(
                    "Both ADMIN_EMAIL and ADMIN_PASSWORD must be configured."
            );
        }

        // Validate admin password
        if (adminPassword.length() < 12 ||
                adminPassword.getBytes(StandardCharsets.UTF_8).length > 72) {

            throw new IllegalStateException(
                    "Admin password must be at least 12 characters " +
                            "and at most 72 UTF-8 bytes."
            );
        }

        // Normalize admin email
        String normalizedEmail =
                adminEmail.trim().toLowerCase(Locale.ROOT);

        // Check whether admin already exists
        var existingUser =
                userRepository.findByEmailIgnoreCase(normalizedEmail);

        if (existingUser.isPresent()) {

            if (existingUser.get().getRole() != Role.ADMIN) {
                throw new IllegalStateException(
                        "The configured admin email already belongs " +
                                "to a non-admin account."
                );
            }

            log.info("Admin account already exists. No changes made.");
            return;
        }

        // Create new admin account
        AppUser admin = new AppUser(
                normalizedEmail,
                passwordEncoder.encode(adminPassword),
                Role.ADMIN
        );

        userRepository.save(admin);

        log.info("Initial admin account created successfully.");
    }
}
