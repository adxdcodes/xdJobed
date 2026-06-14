package com.adxd.xdJobed.config;

import java.util.Optional;

import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import com.adxd.xdJobed.entity.DbTest;
import com.adxd.xdJobed.repository.DbTestRepository;

@Component
public class DbConnectionVerifier implements CommandLineRunner {

    private final DbTestRepository repository;

    public DbConnectionVerifier(DbTestRepository repository) {
        this.repository = repository;
    }

    @Override
    public void run(String... args) {

        System.out.println("========== DB TEST ==========");

        long count = repository.count();
        Optional<DbTest> row = repository.findById(1L);
        if (row.isPresent()) {
            System.out.println(row.get().getName());
        }
        System.out.println("Rows in db_test table: " + count);

        System.out.println("========== SUCCESS ==========");
    }
}
