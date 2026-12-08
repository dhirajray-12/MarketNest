package com.marketnest.service;


import com.marketnest.exception.OrderException;
import com.marketnest.model.OrderItem;
import com.marketnest.model.Product;

public interface OrderItemService {

	OrderItem getOrderItemById(Long id) throws Exception;
	


}
