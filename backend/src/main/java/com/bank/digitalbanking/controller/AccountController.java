package com.bank.digitalbanking.controller;

import com.bank.digitalbanking.entity.Account;
import com.bank.digitalbanking.service.AccountService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/accounts")
public class AccountController {

    private final AccountService accountService;

    public AccountController(AccountService accountService) {
        this.accountService = accountService;
    }

    @PostMapping("/create")
    public Account create(@RequestParam Long userId,
                          @RequestParam String type,
                          @RequestParam Double balance) {

        return accountService.createAccount(userId, type, balance);
    }
    @GetMapping("/{id}")
    public Account getAccount(@PathVariable Long id) {
        return accountService.getAccount(id);
    }
}