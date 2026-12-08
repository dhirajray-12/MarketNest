package com.marketnest.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.marketnest.model.PasswordResetToken;

public interface PasswordResetTokenRepository extends JpaRepository<PasswordResetToken, Integer> {
	PasswordResetToken findByToken(String token);
}
