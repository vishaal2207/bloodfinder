package com.bloodfinder.bloodfinder.service;

import com.bloodfinder.bloodfinder.entity.BloodRequest;
import com.bloodfinder.bloodfinder.entity.User;
import com.bloodfinder.bloodfinder.repository.BloodRequestRepository;
import com.bloodfinder.bloodfinder.repository.UserRepository;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
public class BloodRequestService {

    private final BloodRequestRepository bloodRequestRepository;
    private final UserRepository userRepository;

    public BloodRequestService(BloodRequestRepository bloodRequestRepository,
                               UserRepository userRepository) {
        this.bloodRequestRepository = bloodRequestRepository;
        this.userRepository = userRepository;
    }

    public BloodRequest createRequest(BloodRequest request) {
        setUserIfPresent(request);

        return bloodRequestRepository.save(request);
    }

    public List<BloodRequest> getAllRequests() {
        return bloodRequestRepository.findAll();
    }

    public BloodRequest getRequestById(Long id) {
        return bloodRequestRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Blood request not found with id: " + id
                ));
    }

    public BloodRequest updateRequest(Long id, BloodRequest updatedRequest) {
        BloodRequest existingRequest = getRequestById(id);

        existingRequest.setPatientName(updatedRequest.getPatientName());
        existingRequest.setBloodGroup(updatedRequest.getBloodGroup());
        existingRequest.setCity(updatedRequest.getCity());
        existingRequest.setHospital(updatedRequest.getHospital());
        existingRequest.setRequiredDate(updatedRequest.getRequiredDate());
        existingRequest.setStatus(updatedRequest.getStatus());

        if (updatedRequest.getUser() != null) {
            existingRequest.setUser(getUserById(updatedRequest.getUser().getId()));
        }

        return bloodRequestRepository.save(existingRequest);
    }

    public void deleteRequest(Long id) {
        BloodRequest request = getRequestById(id);

        bloodRequestRepository.delete(request);
    }

    private void setUserIfPresent(BloodRequest request) {
        if (request.getUser() != null) {
            request.setUser(getUserById(request.getUser().getId()));
        }
    }

    private User getUserById(Long userId) {
        if (userId == null) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "User id is required for blood request"
            );
        }

        return userRepository.findById(userId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "User not found with id: " + userId
                ));
    }
}
