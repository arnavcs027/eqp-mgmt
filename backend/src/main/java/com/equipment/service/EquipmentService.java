package com.equipment.service;

import com.equipment.dto.Dtos;
import com.equipment.exception.BusinessRuleException;
import com.equipment.exception.ResourceNotFoundException;
import com.equipment.model.Equipment;
import com.equipment.model.EquipmentType;
import com.equipment.repository.EquipmentRepository;
import com.equipment.repository.EquipmentTypeRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class EquipmentService {

    private final EquipmentRepository equipmentRepository;
    private final EquipmentTypeRepository equipmentTypeRepository;

    public EquipmentService(EquipmentRepository equipmentRepository,
                            EquipmentTypeRepository equipmentTypeRepository) {
        this.equipmentRepository = equipmentRepository;
        this.equipmentTypeRepository = equipmentTypeRepository;
    }

    public List<Dtos.EquipmentResponse> getAllEquipment(String status) {
        return equipmentRepository.findAllWithFilter(status)
                .stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    @Transactional
    public Dtos.EquipmentResponse createEquipment(Dtos.EquipmentRequest request) {
        validateStatusConstraint(request.getStatus(), request.getLastCleanedDate());
        EquipmentType type = equipmentTypeRepository.findById(request.getTypeId())
                .orElseThrow(() -> new ResourceNotFoundException("Equipment type not found with id: " + request.getTypeId()));

        Equipment equipment = new Equipment();
        equipment.setName(request.getName());
        equipment.setType(type);
        equipment.setStatus(request.getStatus());
        equipment.setLastCleanedDate(request.getLastCleanedDate());

        return toResponse(equipmentRepository.save(equipment));
    }

    @Transactional
    public Dtos.EquipmentResponse updateEquipment(Long id, Dtos.EquipmentRequest request) {
        Equipment equipment = equipmentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Equipment not found with id: " + id));

        validateStatusConstraint(request.getStatus(), request.getLastCleanedDate());

        EquipmentType type = equipmentTypeRepository.findById(request.getTypeId())
                .orElseThrow(() -> new ResourceNotFoundException("Equipment type not found with id: " + request.getTypeId()));

        equipment.setName(request.getName());
        equipment.setType(type);
        equipment.setStatus(request.getStatus());
        equipment.setLastCleanedDate(request.getLastCleanedDate());

        return toResponse(equipmentRepository.save(equipment));
    }

    @Transactional
    public void deleteEquipment(Long id) {
        if (!equipmentRepository.existsById(id)) {
            throw new ResourceNotFoundException("Equipment not found with id: " + id);
        }
        equipmentRepository.deleteById(id);
    }

    private void validateStatusConstraint(String status, LocalDate lastCleanedDate) {
        if ("Active".equals(status)) {
            if (lastCleanedDate == null) {
                throw new BusinessRuleException("Equipment cannot be marked as Active without a Last Cleaned Date.");
            }
            if (lastCleanedDate.isBefore(LocalDate.now().minusDays(30))) {
                throw new BusinessRuleException(
                        "Equipment cannot be marked as Active because the Last Cleaned Date is older than 30 days. " +
                        "Please log a maintenance event to update the cleaned date.");
            }
        }
    }

    public Dtos.EquipmentResponse toResponse(Equipment equipment) {
        Dtos.EquipmentResponse response = new Dtos.EquipmentResponse();
        response.setId(equipment.getId());
        response.setName(equipment.getName());
        response.setTypeId(equipment.getType().getId());
        response.setTypeName(equipment.getType().getName());
        response.setStatus(equipment.getStatus());
        response.setLastCleanedDate(equipment.getLastCleanedDate());
        return response;
    }
}