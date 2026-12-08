package com.marketnest.service;


import com.marketnest.exception.WishlistNotFoundException;
import com.marketnest.model.Product;
import com.marketnest.model.User;
import com.marketnest.model.Wishlist;

import java.util.Optional;

public interface WishlistService {

    Wishlist createWishlist(User user);

    Wishlist getWishlistByUserId(User user);

    Wishlist addProductToWishlist(User user, Product product) throws WishlistNotFoundException;

}

