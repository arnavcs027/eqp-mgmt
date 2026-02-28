package com.equipment.controller;

import com.equipment.dto.Dtos;
import com.equipment.service.EquipmentService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/equipment")
@CrossOrigin(origins = "http://localhost:5173")
public class EquipmentController {

    private final EquipmentService equipmentService;

    public EquipmentController(EquipmentService equipmentService) {
        this.equipmentService = equipmentService;
    }

    @GetMapping
    public ResponseEntity<List<Dtos.EquipmentResponse>> getAllEquipment(
            @RequestParam(required = false) String status) {
        return ResponseEntity.ok(equipmentService.getAllEquipment(status));
    }

    @PostMapping
    public ResponseEntity<Dtos.EquipmentResponse> createEquipment(
            @Valid @RequestBody Dtos.EquipmentRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(equipmentService.createEquipment(request));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Dtos.EquipmentResponse> updateEquipment(
            @PathVariable Long id,
            @Valid @RequestBody Dtos.EquipmentRequest request) {
        return ResponseEntity.ok(equipmentService.updateEquipment(id, request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteEquipment(@PathVariable Long id) {
        equipmentService.deleteEquipment(id);
        return ResponseEntity.noContent().build();
    }
}