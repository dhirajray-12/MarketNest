package com.marketnest.ai.services;

import com.marketnest.exception.ProductException;
import com.marketnest.response.ApiResponse;

public interface AiChatBotService {

    ApiResponse aiChatBot(String prompt,Long productId,Long userId) throws ProductException;
}
