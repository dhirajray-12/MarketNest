package com.marketnest.service;


import com.marketnest.domain.USER_ROLE;
import com.marketnest.model.User;
import com.marketnest.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class DataInitializationComponent implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Value("${marketnest.admin.email:admin@marketnest.local}")
    private String adminEmail;

    @Value("${marketnest.admin.password:}")
    private String adminPassword;

    @Override
    public void run(String... args) {
        initializeAdminUser();
    }

    private void initializeAdminUser() {
        if (!adminPassword.isBlank() && userRepository.findByEmail(adminEmail) == null) {
            User adminUser = new User();

            adminUser.setPassword(passwordEncoder.encode(adminPassword));
            adminUser.setFullName("MarketNest Admin");
            adminUser.setEmail(adminEmail);
            adminUser.setRole(USER_ROLE.ROLE_ADMIN);

            userRepository.save(adminUser);
        }
    }

}