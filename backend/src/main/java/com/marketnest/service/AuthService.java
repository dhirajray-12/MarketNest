package com.marketnest.service;

import com.marketnest.exception.SellerException;
import com.marketnest.exception.UserException;
import com.marketnest.request.LoginRequest;
import com.marketnest.request.ResetPasswordRequest;
import com.marketnest.request.SignupRequest;
import com.marketnest.response.ApiResponse;
import com.marketnest.response.AuthResponse;
import jakarta.mail.MessagingException;

public interface AuthService {

    void sentLoginOtp(String email) throws UserException, MessagingException;
    String createUser(SignupRequest req) throws SellerException;
    AuthResponse signin(LoginRequest req) throws SellerException;

}
