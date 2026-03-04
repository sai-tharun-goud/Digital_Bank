package com.bank.digitalbanking.repository;

import com.bank.digitalbanking.entity.Account;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AccountRepository extends JpaRepository<Account, Long> {
}