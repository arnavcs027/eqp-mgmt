package com.equipment.controller;

import com.equipment.dto.Dtos;
import com.equipment.service.MaintenanceService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class MaintenanceController {

    private final MaintenanceService maintenanceService;

    @PostMapping("/maintenance")
    public ResponseEntity<Dtos.MaintenanceResponse> logMaintenance(
            @Valid @RequestBody Dtos.MaintenanceRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(maintenanceService.logMaintenance(request));
    }

    @GetMapping("/equipment/{id}/maintenance")
    public ResponseEntity<List<Dtos.MaintenanceResponse>> getMaintenanceHistory(
            @PathVariable Long id) {
        return ResponseEntity.ok(maintenanceService.getMaintenanceHistory(id));
    }
}
