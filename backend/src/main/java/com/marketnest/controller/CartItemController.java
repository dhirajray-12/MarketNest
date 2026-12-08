package com.marketnest.controller;

import com.marketnest.exception.CartItemException;
import com.marketnest.exception.UserException;

import com.marketnest.model.CartItem;
import com.marketnest.model.User;
import com.marketnest.response.ApiResponse;
import com.marketnest.service.CartItemService;
import com.marketnest.service.UserService;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/cart_items")
public class CartItemController {

	private CartItemService cartItemService;
	private UserService userService;
	
	public CartItemController(CartItemService cartItemService, UserService userService) {
		this.cartItemService=cartItemService;
		this.userService=userService;
	}
	

}
