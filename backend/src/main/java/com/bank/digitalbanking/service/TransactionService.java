package com.bank.digitalbanking.service;

import com.bank.digitalbanking.entity.Account;
import com.bank.digitalbanking.entity.Transaction;
import com.bank.digitalbanking.exception.ResourceNotFoundException;
import com.bank.digitalbanking.repository.AccountRepository;
import com.bank.digitalbanking.repository.TransactionRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class TransactionService {

    private final AccountRepository accountRepository;
    private final TransactionRepository transactionRepository;

    public TransactionService(AccountRepository accountRepository,
                              TransactionRepository transactionRepository) {
        this.accountRepository = accountRepository;
        this.transactionRepository = transactionRepository;
    }

    @Transactional
    public String deposit(Long accountId, Double amount) {

        if (amount <= 0) throw new RuntimeException("Invalid amount");

        Account account = accountRepository.findById(accountId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Account not found"));

        account.setBalance(account.getBalance() + amount);
        accountRepository.save(account);

        saveTransaction(account, "DEPOSIT", amount);

        return "Deposit successful";
    }

    @Transactional
    public String withdraw(Long accountId, Double amount) {

        Account account = accountRepository.findById(accountId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Account not found"));

        if (account.getBalance() < amount) {
            throw new RuntimeException("Insufficient balance");
        }

        account.setBalance(account.getBalance() - amount);
        accountRepository.save(account);

        saveTransaction(account, "WITHDRAW", amount);

        return "Withdraw successful";
    }

    @Transactional
    public String transfer(Long fromId, Long toId, Double amount) {

        Account sender = accountRepository.findById(fromId)
                .orElseThrow(() -> new RuntimeException("Sender account not found"));

        Account receiver = accountRepository.findById(toId)
                .orElseThrow(() -> new RuntimeException("Receiver account not found"));

        if (amount <= 0) {
            throw new RuntimeException("Invalid amount");
        }

        if (sender.getBalance() < amount) {
            throw new RuntimeException("Insufficient balance");
        }

        sender.setBalance(sender.getBalance() - amount);
        receiver.setBalance(receiver.getBalance() + amount);

        accountRepository.save(sender);
        accountRepository.save(receiver);

        saveTransaction(sender, "TRANSFER", amount);

        return "Transfer successful";
    }

    public List<Transaction> history(Long accountId) {
        return transactionRepository.findByAccountId(accountId);
    }

    private void saveTransaction(Account account,
                                 String type,
                                 Double amount) {

        Transaction tx = new Transaction();
        tx.setAccount(account);
        tx.setType(type);
        tx.setAmount(amount);
        tx.setDate(LocalDateTime.now());

        transactionRepository.save(tx);
    }
}