package com.marketnest.response;

import com.marketnest.dto.OrderHistory;
import com.marketnest.model.Cart;
import com.marketnest.model.Order;
import com.marketnest.model.Product;
import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class FunctionResponse {
    private String functionName;
    private Cart userCart;
    private OrderHistory orderHistory;
    private Product product;
}
