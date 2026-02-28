import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { AlertCircle } from 'lucide-react'

const STATUSES = ['Active', 'Inactive', 'Under Maintenance']

export function EquipmentForm({ initialData, equipmentTypes, onSubmit, onCancel, loading }) {
  const [form, setForm] = useState({
    name: '',
    typeId: '',
    status: '',
    lastCleanedDate: '',
  })
  const [error, setError] = useState('')

  useEffect(() => {
    if (initialData) {
      setForm({
        name: initialData.name || '',
        typeId: String(initialData.typeId || ''),
        status: initialData.status || '',
        lastCleanedDate: initialData.lastCleanedDate || '',
      })
    }
  }, [initialData])

  const validate = () => {
    if (!form.name.trim()) return 'Name is required.'
    if (!form.typeId) return 'Equipment type is required.'
    if (!form.status) return 'Status is required.'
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
        name: form.name.trim(),
        typeId: Number(form.typeId),
        status: form.status,
        lastCleanedDate: form.lastCleanedDate || null,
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
        <Label htmlFor="name">Name</Label>
        <Input
          id="name"
          placeholder="Enter equipment name"
          value={form.name}
          onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="type">Type</Label>
        <Select
          value={form.typeId}
          onValueChange={(val) => setForm((f) => ({ ...f, typeId: val }))}
        >
          <SelectTrigger id="type">
            <SelectValue placeholder="Select type" />
          </SelectTrigger>
          <SelectContent>
            {equipmentTypes.map((t) => (
              <SelectItem key={t.id} value={String(t.id)}>
                {t.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="status">Status</Label>
        <Select
          value={form.status}
          onValueChange={(val) => setForm((f) => ({ ...f, status: val }))}
        >
          <SelectTrigger id="status">
            <SelectValue placeholder="Select status" />
          </SelectTrigger>
          <SelectContent>
            {STATUSES.map((s) => (
              <SelectItem key={s} value={s}>
                {s}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="lastCleanedDate">Last Cleaned Date</Label>
        <Input
          id="lastCleanedDate"
          type="date"
          value={form.lastCleanedDate}
          onChange={(e) => setForm((f) => ({ ...f, lastCleanedDate: e.target.value }))}
        />
      </div>

      <div className="flex justify-end gap-2 pt-2">
        <Button variant="outline" onClick={onCancel} disabled={loading}>
          Cancel
        </Button>
        <Button onClick={handleSubmit} disabled={loading}>
          {loading ? 'Saving...' : initialData ? 'Update Equipment' : 'Add Equipment'}
        </Button>
      </div>
    </div>
  )
}
