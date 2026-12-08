package com.marketnest.service;

import com.marketnest.exception.CartItemException;
import com.marketnest.exception.UserException;
import com.marketnest.model.Cart;
import com.marketnest.model.CartItem;
import com.marketnest.model.Product;


public interface CartItemService {
	
	public CartItem updateCartItem(Long userId, Long id,CartItem cartItem) throws CartItemException, UserException;
	
	public void removeCartItem(Long userId,Long cartItemId) throws CartItemException, UserException;
	
	public CartItem findCartItemById(Long cartItemId) throws CartItemException;
	
}
