package com.marketnest.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.marketnest.model.Cart;

public interface CartRepository extends JpaRepository<Cart, Long> {

	 Cart findByUserId(Long userId);
}
