package com.equipment.repository;

import com.equipment.model.Equipment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface EquipmentRepository extends JpaRepository<Equipment, Long> {

    @Query("SELECT e FROM Equipment e JOIN FETCH e.type WHERE (:status IS NULL OR e.status = :status)")
    List<Equipment> findAllWithFilter(@Param("status") String status);
}
