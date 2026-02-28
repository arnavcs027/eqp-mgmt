package com.equipment.service;

import com.equipment.dto.Dtos;
import com.equipment.repository.EquipmentTypeRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class EquipmentTypeService {

    private final EquipmentTypeRepository equipmentTypeRepository;

    public EquipmentTypeService(EquipmentTypeRepository equipmentTypeRepository) {
        this.equipmentTypeRepository = equipmentTypeRepository;
    }

    public List<Dtos.EquipmentTypeResponse> getAllTypes() {
        return equipmentTypeRepository.findAll()
                .stream()
                .map(type -> {
                    Dtos.EquipmentTypeResponse response = new Dtos.EquipmentTypeResponse();
                    response.setId(type.getId());
                    response.setName(type.getName());
                    return response;
                })
                .collect(Collectors.toList());
    }
}