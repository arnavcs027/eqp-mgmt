package com.equipment.dto;

import com.fasterxml.jackson.annotation.JsonFormat;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDate;

public class Dtos {

    public static class EquipmentRequest {
        @NotBlank(message = "Name is required")
        private String name;
        @NotNull(message = "Type is required")
        private Long typeId;
        @NotBlank(message = "Status is required")
        private String status;
        @JsonFormat(pattern = "yyyy-MM-dd")
        private LocalDate lastCleanedDate;

        public String getName() { return name; }
        public void setName(String name) { this.name = name; }
        public Long getTypeId() { return typeId; }
        public void setTypeId(Long typeId) { this.typeId = typeId; }
        public String getStatus() { return status; }
        public void setStatus(String status) { this.status = status; }
        public LocalDate getLastCleanedDate() { return lastCleanedDate; }
        public void setLastCleanedDate(LocalDate d) { this.lastCleanedDate = d; }
    }

    public static class EquipmentResponse {
        private Long id;
        private String name;
        private Long typeId;
        private String typeName;
        private String status;
        @JsonFormat(pattern = "yyyy-MM-dd")
        private LocalDate lastCleanedDate;

        public Long getId() { return id; }
        public void setId(Long id) { this.id = id; }
        public String getName() { return name; }
        public void setName(String name) { this.name = name; }
        public Long getTypeId() { return typeId; }
        public void setTypeId(Long typeId) { this.typeId = typeId; }
        public String getTypeName() { return typeName; }
        public void setTypeName(String typeName) { this.typeName = typeName; }
        public String getStatus() { return status; }
        public void setStatus(String status) { this.status = status; }
        public LocalDate getLastCleanedDate() { return lastCleanedDate; }
        public void setLastCleanedDate(LocalDate d) { this.lastCleanedDate = d; }
    }

    public static class MaintenanceRequest {
        @NotNull(message = "Equipment ID is required")
        private Long equipmentId;
        @NotNull(message = "Maintenance date is required")
        @JsonFormat(pattern = "yyyy-MM-dd")
        private LocalDate maintenanceDate;
        private String notes;
        @NotBlank(message = "Performed by is required")
        private String performedBy;

        public Long getEquipmentId() { return equipmentId; }
        public void setEquipmentId(Long equipmentId) { this.equipmentId = equipmentId; }
        public LocalDate getMaintenanceDate() { return maintenanceDate; }
        public void setMaintenanceDate(LocalDate d) { this.maintenanceDate = d; }
        public String getNotes() { return notes; }
        public void setNotes(String notes) { this.notes = notes; }
        public String getPerformedBy() { return performedBy; }
        public void setPerformedBy(String performedBy) { this.performedBy = performedBy; }
    }

    public static class MaintenanceResponse {
        private Long id;
        private Long equipmentId;
        private String equipmentName;
        @JsonFormat(pattern = "yyyy-MM-dd")
        private LocalDate maintenanceDate;
        private String notes;
        private String performedBy;

        public Long getId() { return id; }
        public void setId(Long id) { this.id = id; }
        public Long getEquipmentId() { return equipmentId; }
        public void setEquipmentId(Long id) { this.equipmentId = id; }
        public String getEquipmentName() { return equipmentName; }
        public void setEquipmentName(String name) { this.equipmentName = name; }
        public LocalDate getMaintenanceDate() { return maintenanceDate; }
        public void setMaintenanceDate(LocalDate d) { this.maintenanceDate = d; }
        public String getNotes() { return notes; }
        public void setNotes(String notes) { this.notes = notes; }
        public String getPerformedBy() { return performedBy; }
        public void setPerformedBy(String performedBy) { this.performedBy = performedBy; }
    }

    public static class EquipmentTypeResponse {
        private Long id;
        private String name;

        public Long getId() { return id; }
        public void setId(Long id) { this.id = id; }
        public String getName() { return name; }
        public void setName(String name) { this.name = name; }
    }

    public static class ErrorResponse {
        private String message;
        private int status;

        public ErrorResponse(String message, int status) {
            this.message = message;
            this.status = status;
        }
        public String getMessage() { return message; }
        public int getStatus() { return status; }
    }
}