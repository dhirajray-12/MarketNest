package com.marketnest.repository;

import com.marketnest.model.Product;
import com.marketnest.model.Review;
import com.marketnest.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ReviewRepository extends JpaRepository<Review,Long> {
    List<Review> findReviewsByUserId(Long userId);
    List<Review> findReviewsByProductId(Long productId);
}
