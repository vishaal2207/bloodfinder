package com.bloodfinder.bloodfinder.repository;

import com.bloodfinder.bloodfinder.entity.Donor;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface DonorRepository extends JpaRepository<Donor, Long> {

    List<Donor> findByBloodGroup(String bloodGroup);

    List<Donor> findByCity(String city);

    List<Donor> findByBloodGroupAndCity(String bloodGroup, String city);

    List<Donor> findByAvailability(Boolean availability);
}
