package com.bloodfinder.bloodfinder.service;

import com.bloodfinder.bloodfinder.entity.Donor;
import com.bloodfinder.bloodfinder.entity.User;
import com.bloodfinder.bloodfinder.repository.DonorRepository;
import com.bloodfinder.bloodfinder.repository.UserRepository;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
public class DonorService {

    private final DonorRepository donorRepository;
    private final UserRepository userRepository;

    public DonorService(DonorRepository donorRepository,
                        UserRepository userRepository) {
        this.donorRepository = donorRepository;
        this.userRepository = userRepository;
    }

    public Donor createDonor(Donor donor) {
        setUserIfPresent(donor);

        return donorRepository.save(donor);
    }

    public List<Donor> getAllDonors() {
        return donorRepository.findAll();
    }

    public Donor getDonorById(Long id) {
        return donorRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Donor not found with id: " + id
                ));
    }

    public Donor updateDonor(Long id, Donor donor) {
        Donor existingDonor = getDonorById(id);

        existingDonor.setBloodGroup(donor.getBloodGroup());
        existingDonor.setPhone(donor.getPhone());
        existingDonor.setCity(donor.getCity());
        existingDonor.setAvailability(donor.getAvailability());
        existingDonor.setLastDonationDate(donor.getLastDonationDate());

        if (donor.getUser() != null) {
            existingDonor.setUser(getUserById(donor.getUser().getId()));
        }

        return donorRepository.save(existingDonor);
    }

    public void deleteDonor(Long id) {
        Donor donor = getDonorById(id);

        donorRepository.delete(donor);
    }

    public List<Donor> searchByBloodGroup(String bloodGroup) {
        return donorRepository.findByBloodGroup(bloodGroup);
    }

    public List<Donor> searchByCity(String city) {
        return donorRepository.findByCity(city);
    }

    public List<Donor> searchByBloodGroupAndCity(String bloodGroup, String city) {
        return donorRepository.findByBloodGroupAndCity(bloodGroup, city);
    }

    public List<Donor> searchByAvailability(Boolean availability) {
        return donorRepository.findByAvailability(availability);
    }

    private void setUserIfPresent(Donor donor) {
        if (donor.getUser() != null) {
            donor.setUser(getUserById(donor.getUser().getId()));
        }
    }

    private User getUserById(Long userId) {
        if (userId == null) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "User id is required for donor profile"
            );
        }

        return userRepository.findById(userId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "User not found with id: " + userId
                ));
    }
}
