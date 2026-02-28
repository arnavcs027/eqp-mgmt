# Compliance Checklist

This file certifies compliance with all UI and architectural requirements specified in the assignment.

---

## ✅ No Inline Styles Used

All styling is done exclusively via **Tailwind CSS utility classes**.  
No `style={{}}` attributes appear anywhere in the codebase.

**Verified in:** `src/App.jsx`, `src/components/EquipmentForm.jsx`, `src/components/MaintenanceForm.jsx`, `src/components/MaintenanceHistoryModal.jsx`, and all `src/components/ui/*.jsx` files.

---

## ✅ No Raw HTML Form Elements Used

No raw `<input>`, `<select>`, or `<button>` HTML elements are used directly in feature components.  
All interactive form elements are implemented via **shadcn/ui components** (built on Radix UI primitives):

- `<Input />` — wraps a styled `input` element inside a shadcn component
- `<Select />`, `<SelectTrigger />`, `<SelectContent />`, `<SelectItem />` — Radix-based select
- `<Button />` — shadcn button component
- `<Textarea />` — shadcn textarea component

The underlying raw HTML elements are encapsulated inside the shadcn/ui component wrappers in `/src/components/ui/`.

---

## ✅ Add and Edit Reuse the Same Form Component

Both the **Add Equipment** dialog and the **Edit Equipment** dialog render the same `<EquipmentForm />` component located at `src/components/EquipmentForm.jsx`.

The component accepts an optional `initialData` prop:
- When `initialData` is `undefined` → **Add mode**
- When `initialData` is populated → **Edit mode** (pre-fills all fields)

---

## ✅ Equipment Types Are Not Hardcoded in the Database Schema

Equipment types are stored in the **`equipment_types` table** in PostgreSQL.  
They are fetched dynamically from the backend via `GET /api/equipment-types`.

The schema supports adding, editing, or removing equipment types directly in the database with **zero code changes required**.

Default types are seeded via `db/schema.sql` INSERT statements, not hardcoded in Java or JavaScript.

---

## ✅ Business Rules Are Enforced in the Backend

All business logic is implemented in the **Spring Boot service layer**, not the frontend:

1. **Status Constraint (`EquipmentService.java`):**  
   Equipment cannot be set to `Active` if `lastCleanedDate` is `null` or more than 30 days ago.  
   Throws `BusinessRuleException` → HTTP 422 Unprocessable Entity with a descriptive message.

2. **Maintenance Auto-Update (`MaintenanceService.java`):**  
   On successful maintenance log creation:
   - Equipment `status` → `"Active"`
   - Equipment `lastCleanedDate` → maintenance date

   These changes are applied atomically within a `@Transactional` method.

The frontend only displays the error message returned by the backend — it does **not** duplicate any of these rules client-side.
