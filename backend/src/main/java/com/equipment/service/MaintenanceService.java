package com.equipment.service;

import com.equipment.dto.Dtos;
import com.equipment.exception.ResourceNotFoundException;
import com.equipment.model.Equipment;
import com.equipment.model.MaintenanceLog;
import com.equipment.repository.EquipmentRepository;
import com.equipment.repository.MaintenanceLogRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class MaintenanceService {

    private final MaintenanceLogRepository maintenanceLogRepository;
    private final EquipmentRepository equipmentRepository;

    public MaintenanceService(MaintenanceLogRepository maintenanceLogRepository,
                              EquipmentRepository equipmentRepository) {
        this.maintenanceLogRepository = maintenanceLogRepository;
        this.equipmentRepository = equipmentRepository;
    }

    @Transactional
    public Dtos.MaintenanceResponse logMaintenance(Dtos.MaintenanceRequest request) {
        Equipment equipment = equipmentRepository.findById(request.getEquipmentId())
                .orElseThrow(() -> new ResourceNotFoundException("Equipment not found with id: " + request.getEquipmentId()));

        MaintenanceLog log = new MaintenanceLog();
        log.setEquipment(equipment);
        log.setMaintenanceDate(request.getMaintenanceDate());
        log.setNotes(request.getNotes());
        log.setPerformedBy(request.getPerformedBy());

        // Business rule: After maintenance, set status to Active and update last cleaned date
        equipment.setStatus("Active");
        equipment.setLastCleanedDate(request.getMaintenanceDate());
        equipmentRepository.save(equipment);

        MaintenanceLog saved = maintenanceLogRepository.save(log);
        return toResponse(saved);
    }

    public List<Dtos.MaintenanceResponse> getMaintenanceHistory(Long equipmentId) {
        if (!equipmentRepository.existsById(equipmentId)) {
            throw new ResourceNotFoundException("Equipment not found with id: " + equipmentId);
        }
        return maintenanceLogRepository.findByEquipmentIdOrderByDateDesc(equipmentId)
                .stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    private Dtos.MaintenanceResponse toResponse(MaintenanceLog log) {
        Dtos.MaintenanceResponse response = new Dtos.MaintenanceResponse();
        response.setId(log.getId());
        response.setEquipmentId(log.getEquipment().getId());
        response.setEquipmentName(log.getEquipment().getName());
        response.setMaintenanceDate(log.getMaintenanceDate());
        response.setNotes(log.getNotes());
        response.setPerformedBy(log.getPerformedBy());
        return response;
    }
}