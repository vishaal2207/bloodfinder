package com.bloodfinder.bloodfinder.repository;

import com.bloodfinder.bloodfinder.entity.BloodRequest;
import org.springframework.data.jpa.repository.JpaRepository;

public interface BloodRequestRepository extends JpaRepository<BloodRequest, Long> {
}
