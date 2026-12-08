package com.marketnest.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.marketnest.model.Address;

public interface AddressRepository extends JpaRepository<Address, Long> {

}
