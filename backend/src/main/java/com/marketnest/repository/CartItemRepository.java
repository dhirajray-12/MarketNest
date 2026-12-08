package com.marketnest.repository;

import com.marketnest.model.Cart;
import com.marketnest.model.Product;
import com.marketnest.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

import com.marketnest.model.CartItem;

public interface CartItemRepository extends JpaRepository<CartItem, Long> {


    CartItem findByCartAndProductAndSize(Cart cart, Product product, String size);


}
