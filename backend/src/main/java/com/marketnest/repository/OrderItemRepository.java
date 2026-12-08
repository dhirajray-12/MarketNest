package com.marketnest.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.marketnest.model.OrderItem;

public interface OrderItemRepository extends JpaRepository<OrderItem, Long> {

}
