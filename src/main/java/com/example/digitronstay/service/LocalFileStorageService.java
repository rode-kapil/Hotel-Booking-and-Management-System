package com.example.digitronstay.service;

import com.example.digitronstay.exception.OurException;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.UUID;

@Service
public class LocalFileStorageService {

    private final String uploadDir = "uploads/";

    public String saveImage(MultipartFile file) {

        try {
            // Create folder if not exists
            File directory = new File(uploadDir);
            if (!directory.exists()) {
                directory.mkdirs();
            }

            // Generate unique filename
            String originalFilename = file.getOriginalFilename();
            String extension = originalFilename.substring(originalFilename.lastIndexOf("."));
            String newFileName = UUID.randomUUID() + extension;

            Path filePath = Paths.get(uploadDir + newFileName);
            Files.write(filePath, file.getBytes());

            return newFileName;

        } catch (IOException e) {
            throw new OurException("Unable to save image locally: " + e.getMessage());
        }
    }
}
