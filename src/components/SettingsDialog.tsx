import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Gear } from '@phosphor-icons/react'
import { toast } from 'sonner'

export interface Settings {
  hourlyRate: number
  taxPercentage: number
}

interface SettingsDialogProps {
  settings: Settings
  onSave: (settings: Settings) => void
}

export function SettingsDialog({ settings, onSave }: SettingsDialogProps) {
  const [open, setOpen] = useState(false)
  const [formData, setFormData] = useState({
    hourlyRate: settings.hourlyRate.toString(),
    taxPercentage: settings.taxPercentage.toString(),
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const hourlyRate = parseFloat(formData.hourlyRate)
    const taxPercentage = parseFloat(formData.taxPercentage)

    if (hourlyRate <= 0) {
      toast.error('Hourly rate must be greater than 0')
      return
    }

    if (taxPercentage < 0 || taxPercentage > 100) {
      toast.error('Tax percentage must be between 0 and 100')
      return
    }

    onSave({ hourlyRate, taxPercentage })
    setOpen(false)
    toast.success('Settings saved successfully')
  }

  const isFormValid = formData.hourlyRate && formData.taxPercentage

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon" className="h-10 w-10">
          <Gear size={24} />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Default Settings</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label htmlFor="settings-hourly-rate">Default Hourly Rate ($)</Label>
            <Input
              id="settings-hourly-rate"
              type="number"
              step="0.01"
              min="0"
              placeholder="25.00"
              value={formData.hourlyRate}
              onChange={(e) => setFormData({ ...formData, hourlyRate: e.target.value })}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="settings-tax-percentage">Default Tax Rate (%)</Label>
            <Input
              id="settings-tax-percentage"
              type="number"
              step="0.1"
              min="0"
              max="100"
              placeholder="20"
              value={formData.taxPercentage}
              onChange={(e) =>
                setFormData({ ...formData, taxPercentage: e.target.value })
              }
              required
            />
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={!isFormValid}
              className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              Save Settings
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
