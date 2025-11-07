import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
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
  breakMinutes: number
  breakPaid: boolean
}

interface SettingsDialogProps {
  settings: Settings
  onSave: (settings: Settings) => void
}

export function SettingsDialog({ settings, onSave }: SettingsDialogProps) {
  const [open, setOpen] = useState(false)
  const [formData, setFormData] = useState({
    hourlyRate: (settings.hourlyRate ?? 25).toString(),
    taxPercentage: (settings.taxPercentage ?? 20).toString(),
    breakMinutes: (settings.breakMinutes ?? 30).toString(),
    breakPaid: settings.breakPaid ?? false,
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const hourlyRate = parseFloat(formData.hourlyRate)
    const taxPercentage = parseFloat(formData.taxPercentage)
    const breakMinutes = parseInt(formData.breakMinutes)

    if (hourlyRate <= 0) {
      toast.error('Hourly rate must be greater than 0')
      return
    }

    if (taxPercentage < 0 || taxPercentage > 100) {
      toast.error('Tax percentage must be between 0 and 100')
      return
    }

    if (breakMinutes < 0) {
      toast.error('Break duration cannot be negative')
      return
    }

    onSave({ hourlyRate, taxPercentage, breakMinutes, breakPaid: formData.breakPaid })
    setOpen(false)
    toast.success('Settings saved successfully')
  }

  const isFormValid = formData.hourlyRate && formData.taxPercentage && formData.breakMinutes !== ''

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
            <Label htmlFor="settings-hourly-rate">Default Hourly Rate (£)</Label>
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

          <div className="space-y-2">
            <Label htmlFor="settings-break-minutes">Default Break Duration (minutes)</Label>
            <Input
              id="settings-break-minutes"
              type="number"
              min="0"
              placeholder="30"
              value={formData.breakMinutes}
              onChange={(e) =>
                setFormData({ ...formData, breakMinutes: e.target.value })
              }
              required
            />
          </div>

          <div className="flex items-center justify-between p-4 rounded-lg border border-border bg-muted/30">
            <div className="space-y-0.5">
              <Label htmlFor="settings-break-paid" className="text-base cursor-pointer">
                Paid Break
              </Label>
              <p className="text-xs text-muted-foreground">
                {formData.breakPaid ? 'Break time is paid' : 'Break time is unpaid'}
              </p>
            </div>
            <Switch
              id="settings-break-paid"
              checked={formData.breakPaid}
              onCheckedChange={(checked) =>
                setFormData({ ...formData, breakPaid: checked })
              }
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
