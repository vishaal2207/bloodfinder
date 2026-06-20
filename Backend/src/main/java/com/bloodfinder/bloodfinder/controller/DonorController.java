package com.bloodfinder.bloodfinder.controller;

import com.bloodfinder.bloodfinder.entity.Donor;
import com.bloodfinder.bloodfinder.service.DonorService;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/donors")
public class DonorController {

    private final DonorService donorService;

    public DonorController(DonorService donorService) {
        this.donorService = donorService;
    }

    @PostMapping
    public ResponseEntity<Donor> createDonor(@RequestBody Donor donor) {
        Donor savedDonor = donorService.createDonor(donor);

        return ResponseEntity.status(HttpStatus.CREATED).body(savedDonor);
    }

    @GetMapping
    public ResponseEntity<List<Donor>> getAllDonors() {
        return ResponseEntity.ok(donorService.getAllDonors());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Donor> getDonorById(@PathVariable Long id) {
        return ResponseEntity.ok(donorService.getDonorById(id));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Donor> updateDonor(@PathVariable Long id,
                                             @RequestBody Donor donor) {
        return ResponseEntity.ok(donorService.updateDonor(id, donor));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteDonor(@PathVariable Long id) {
        donorService.deleteDonor(id);

        return ResponseEntity.ok("Donor deleted successfully");
    }

    @GetMapping("/search/blood-group/{bloodGroup}")
    public ResponseEntity<List<Donor>> searchByBloodGroup(@PathVariable String bloodGroup) {
        return ResponseEntity.ok(donorService.searchByBloodGroup(bloodGroup));
    }

    @GetMapping("/search/city/{city}")
    public ResponseEntity<List<Donor>> searchByCity(@PathVariable String city) {
        return ResponseEntity.ok(donorService.searchByCity(city));
    }

    @GetMapping("/search")
    public ResponseEntity<List<Donor>> search(
            @RequestParam(required = false) String bloodGroup,
            @RequestParam(required = false) String city) {
        if (bloodGroup != null && city != null) {
            return ResponseEntity.ok(donorService.searchByBloodGroupAndCity(bloodGroup, city));
        } else if (bloodGroup != null) {
            return ResponseEntity.ok(donorService.searchByBloodGroup(bloodGroup));
        } else if (city != null) {
            return ResponseEntity.ok(donorService.searchByCity(city));
        } else {
            return ResponseEntity.ok(java.util.Collections.emptyList());
        }
    }

    @GetMapping("/search/availability/{availability}")
    public ResponseEntity<List<Donor>> searchByAvailability(@PathVariable Boolean availability) {
        return ResponseEntity.ok(donorService.searchByAvailability(availability));
    }
}
