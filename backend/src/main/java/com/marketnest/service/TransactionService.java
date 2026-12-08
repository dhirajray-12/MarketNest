package com.marketnest.service;

import com.marketnest.model.Order;
import com.marketnest.model.Seller;
import com.marketnest.model.Transaction;
import com.marketnest.model.User;

import java.util.List;

public interface TransactionService {

    Transaction createTransaction(Order order);
    List<Transaction> getTransactionBySeller(Seller seller);
    List<Transaction>getAllTransactions();
}
