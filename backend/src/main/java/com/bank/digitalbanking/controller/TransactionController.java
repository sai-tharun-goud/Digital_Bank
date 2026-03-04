package com.bank.digitalbanking.controller;

import com.bank.digitalbanking.entity.Transaction;
import com.bank.digitalbanking.service.TransactionService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/transactions")
public class TransactionController {

    private final TransactionService service;

    public TransactionController(TransactionService service) {
        this.service = service;
    }

    @PostMapping("/deposit")
    public String deposit(Long accountId, Double amount) {
        return service.deposit(accountId, amount);
    }

    @PostMapping("/withdraw")
    public String withdraw(Long accountId, Double amount) {
        return service.withdraw(accountId, amount);
    }

    @PostMapping("/transfer")
    public String transfer(Long fromId,
                           Long toId,
                           Double amount) {
        return service.transfer(fromId, toId, amount);
    }

    @GetMapping("/history")
    public List<Transaction> history(Long accountId) {
        return service.history(accountId);
    }
}