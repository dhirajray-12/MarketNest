package com.marketnest.service;

import java.util.List;

import com.marketnest.exception.UserException;
import com.marketnest.model.User;

public interface UserService {

	public User findUserProfileByJwt(String jwt) throws UserException;
	
	public User findUserByEmail(String email) throws UserException;


}
