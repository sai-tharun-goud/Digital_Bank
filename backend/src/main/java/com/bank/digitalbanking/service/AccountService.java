package com.bank.digitalbanking.service;

import com.bank.digitalbanking.entity.Account;
import com.bank.digitalbanking.entity.User;
import com.bank.digitalbanking.exception.ResourceNotFoundException;
import com.bank.digitalbanking.repository.AccountRepository;
import com.bank.digitalbanking.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
public class AccountService {

    private final AccountRepository accountRepository;
    private final UserRepository userRepository;

    public AccountService(AccountRepository accountRepository,
                          UserRepository userRepository) {
        this.accountRepository = accountRepository;
        this.userRepository = userRepository;
    }
    public Account getAccount(Long accountId) {
        return accountRepository.findById(accountId)
                .orElseThrow(() -> new RuntimeException("Account not found"));
    }

    public Account createAccount(Long userId,
                                 String accountType,
                                 Double balance) {

        User user = userRepository.findById(userId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found"));

        Account account = new Account();
        account.setAccountNumber(UUID.randomUUID().toString());
        account.setAccountType(accountType);
        account.setBalance(balance);
        account.setUser(user);

        return accountRepository.save(account);
    }
}