package com.marketnest.service;

import com.marketnest.exception.ProductException;
import com.marketnest.model.Cart;
import com.marketnest.model.CartItem;
import com.marketnest.model.Product;
import com.marketnest.model.User;
import com.marketnest.request.AddItemRequest;

public interface CartService {
	
	public CartItem addCartItem(User user,
								Product product,
								String size,
								int quantity) throws ProductException;
	
	public Cart findUserCart(User user);

}
