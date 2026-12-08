package com.marketnest.mapper;

import com.marketnest.dto.OrderDto;
import com.marketnest.dto.OrderItemDto;
import com.marketnest.dto.UserDto;
import com.marketnest.model.Order;
import com.marketnest.model.OrderItem;
import com.marketnest.model.User;

public class UserMapper {

    public static UserDto toUserDto(User user){
        UserDto userDto = new UserDto();
        userDto.setId(user.getId());
        userDto.setFullName(user.getFullName());
        userDto.setEmail(user.getEmail());
        return userDto;
    }

}
