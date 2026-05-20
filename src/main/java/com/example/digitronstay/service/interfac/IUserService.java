package com.example.digitronstay.service.interfac;

import com.example.digitronstay.dto.LoginRequest;
import com.example.digitronstay.dto.Response;
import com.example.digitronstay.entity.User;

public interface IUserService {
    Response register(User user);

    Response login(LoginRequest loginRequest);

    Response getAllUsers();

    Response getUserBookingHistory(String userId);

    Response deleteUser(String userId);

    Response getUserById(String userId);

    Response getMyInfo(String email);

}
