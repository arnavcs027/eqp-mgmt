import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { AlertCircle } from 'lucide-react'

export function MaintenanceForm({ equipmentId, onSubmit, onCancel, loading }) {
  const [form, setForm] = useState({
    maintenanceDate: new Date().toISOString().split('T')[0],
    performedBy: '',
    notes: '',
  })
  const [error, setError] = useState('')

  const validate = () => {
    if (!form.maintenanceDate) return 'Maintenance date is required.'
    if (!form.performedBy.trim()) return 'Performed by is required.'
    return null
  }

  const handleSubmit = async () => {
    setError('')
    const validationError = validate()
    if (validationError) {
      setError(validationError)
      return
    }
    try {
      await onSubmit({
        equipmentId,
        maintenanceDate: form.maintenanceDate,
        performedBy: form.performedBy.trim(),
        notes: form.notes.trim() || null,
      })
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="space-y-4">
      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <div className="space-y-2">
        <Label htmlFor="maintenanceDate">Maintenance Date</Label>
        <Input
          id="maintenanceDate"
          type="date"
          value={form.maintenanceDate}
          onChange={(e) => setForm((f) => ({ ...f, maintenanceDate: e.target.value }))}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="performedBy">Performed By</Label>
        <Input
          id="performedBy"
          placeholder="Technician name"
          value={form.performedBy}
          onChange={(e) => setForm((f) => ({ ...f, performedBy: e.target.value }))}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="notes">Notes</Label>
        <Textarea
          id="notes"
          placeholder="Optional maintenance notes..."
          value={form.notes}
          onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
        />
      </div>

      <div className="flex justify-end gap-2 pt-2">
        <Button variant="outline" onClick={onCancel} disabled={loading}>
          Cancel
        </Button>
        <Button onClick={handleSubmit} disabled={loading}>
          {loading ? 'Logging...' : 'Log Maintenance'}
        </Button>
      </div>
    </div>
  )
}
