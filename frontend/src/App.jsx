import { useState, useEffect, useCallback } from 'react'
import { api } from '@/lib/api'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { EquipmentForm } from '@/components/EquipmentForm'
import { MaintenanceForm } from '@/components/MaintenanceForm'
import { MaintenanceHistoryModal } from '@/components/MaintenanceHistoryModal'
import { Plus, Pencil, Trash2, ClipboardList, Wrench, AlertCircle, Loader2 } from 'lucide-react'

const statusBadgeVariant = {
  Active: 'success',
  Inactive: 'inactive',
  'Under Maintenance': 'warning',
}

export default function App() {
  const [equipment, setEquipment] = useState([])
  const [equipmentTypes, setEquipmentTypes] = useState([])
  const [filterStatus, setFilterStatus] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // Modal states
  const [addOpen, setAddOpen] = useState(false)
  const [editItem, setEditItem] = useState(null)
  const [deleteItem, setDeleteItem] = useState(null)
  const [maintenanceItem, setMaintenanceItem] = useState(null)
  const [historyItem, setHistoryItem] = useState(null)
  const [formLoading, setFormLoading] = useState(false)

  const loadEquipment = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const data = await api.getEquipment(filterStatus || undefined)
      setEquipment(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [filterStatus])

  useEffect(() => {
    loadEquipment()
  }, [loadEquipment])

  useEffect(() => {
    api.getEquipmentTypes().then(setEquipmentTypes).catch(console.error)
  }, [])

  const handleAdd = async (data) => {
    setFormLoading(true)
    try {
      await api.createEquipment(data)
      setAddOpen(false)
      loadEquipment()
    } finally {
      setFormLoading(false)
    }
  }

  const handleEdit = async (data) => {
    setFormLoading(true)
    try {
      await api.updateEquipment(editItem.id, data)
      setEditItem(null)
      loadEquipment()
    } finally {
      setFormLoading(false)
    }
  }

  const handleDelete = async () => {
    setFormLoading(true)
    try {
      await api.deleteEquipment(deleteItem.id)
      setDeleteItem(null)
      loadEquipment()
    } catch (err) {
      setError(err.message)
      setDeleteItem(null)
    } finally {
      setFormLoading(false)
    }
  }

  const handleMaintenance = async (data) => {
    setFormLoading(true)
    try {
      await api.logMaintenance(data)
      setMaintenanceItem(null)
      loadEquipment()
    } finally {
      setFormLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center gap-3">
          <Wrench className="h-6 w-6 text-primary" />
          <h1 className="text-xl font-semibold text-gray-900">Equipment Management System</h1>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {error && (
          <Alert variant="destructive" className="mb-4">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        <div className="bg-white rounded-lg border shadow-sm">
          <div className="flex items-center justify-between p-4 border-b">
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium text-gray-700">Filter by status:</span>
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="All statuses" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All statuses</SelectItem>
                  <SelectItem value="Active">Active</SelectItem>
                  <SelectItem value="Inactive">Inactive</SelectItem>
                  <SelectItem value="Under Maintenance">Under Maintenance</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button onClick={() => setAddOpen(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Add Equipment
            </Button>
          </div>

          {loading ? (
            <div className="flex justify-center py-16">
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            </div>
          ) : equipment.length === 0 ? (
            <div className="text-center py-16 text-muted-foreground">
              <Wrench className="h-10 w-10 mx-auto mb-3 opacity-30" />
              <p>No equipment found. Add your first equipment to get started.</p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Last Cleaned</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {equipment.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="font-medium">{item.name}</TableCell>
                    <TableCell>{item.typeName}</TableCell>
                    <TableCell>
                      <Badge variant={statusBadgeVariant[item.status] || 'outline'}>
                        {item.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {item.lastCleanedDate || '—'}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center justify-end gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => setHistoryItem(item)}
                          title="View maintenance history"
                        >
                          <ClipboardList className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => setMaintenanceItem(item)}
                          title="Log maintenance"
                        >
                          <Wrench className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => setEditItem(item)}
                          title="Edit equipment"
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => setDeleteItem(item)}
                          title="Delete equipment"
                          className="text-destructive hover:text-destructive"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </div>
      </main>

      {/* Add Equipment Dialog */}
      <Dialog open={addOpen} onOpenChange={setAddOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Equipment</DialogTitle>
          </DialogHeader>
          <EquipmentForm
            equipmentTypes={equipmentTypes}
            onSubmit={handleAdd}
            onCancel={() => setAddOpen(false)}
            loading={formLoading}
          />
        </DialogContent>
      </Dialog>

      {/* Edit Equipment Dialog */}
      <Dialog open={!!editItem} onOpenChange={(open) => !open && setEditItem(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Equipment</DialogTitle>
          </DialogHeader>
          <EquipmentForm
            initialData={editItem}
            equipmentTypes={equipmentTypes}
            onSubmit={handleEdit}
            onCancel={() => setEditItem(null)}
            loading={formLoading}
          />
        </DialogContent>
      </Dialog>

      {/* Delete Confirm Dialog */}
      <Dialog open={!!deleteItem} onOpenChange={(open) => !open && setDeleteItem(null)}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle>Delete Equipment</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">
            Are you sure you want to delete <strong>{deleteItem?.name}</strong>? This will also
            delete all maintenance records for this equipment.
          </p>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="outline" onClick={() => setDeleteItem(null)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDelete} disabled={formLoading}>
              {formLoading ? 'Deleting...' : 'Delete'}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Log Maintenance Dialog */}
      <Dialog open={!!maintenanceItem} onOpenChange={(open) => !open && setMaintenanceItem(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Log Maintenance — {maintenanceItem?.name}</DialogTitle>
          </DialogHeader>
          <MaintenanceForm
            equipmentId={maintenanceItem?.id}
            onSubmit={handleMaintenance}
            onCancel={() => setMaintenanceItem(null)}
            loading={formLoading}
          />
        </DialogContent>
      </Dialog>

      {/* Maintenance History Modal */}
      <MaintenanceHistoryModal
        equipment={historyItem}
        open={!!historyItem}
        onClose={() => setHistoryItem(null)}
      />
    </div>
  )
}
