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
import { Plus } from '@phosphor-icons/react'
import { createJob } from '@/lib/job-utils'
import { Job } from '@/lib/types'
import { toast } from 'sonner'
import { Settings } from './SettingsDialog'

interface AddJobDialogProps {
  onAddJob: (job: Job) => void
  defaultSettings: Settings
}

export function AddJobDialog({ onAddJob, defaultSettings }: AddJobDialogProps) {
  const [open, setOpen] = useState(false)
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    startTime: '09:00',
    endTime: '17:00',
    breakMinutes: (defaultSettings.breakMinutes ?? 30).toString(),
    hourlyRate: (defaultSettings.hourlyRate ?? 25).toString(),
    taxPercentage: (defaultSettings.taxPercentage ?? 20).toString(),
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const startHour = parseInt(formData.startTime.split(':')[0])
    const endHour = parseInt(formData.endTime.split(':')[0])
    const startMin = parseInt(formData.startTime.split(':')[1])
    const endMin = parseInt(formData.endTime.split(':')[1])
    
    if (
      startHour > endHour ||
      (startHour === endHour && startMin >= endMin)
    ) {
      if (startHour === endHour && startMin === endMin) {
        toast.error('Start time and end time cannot be the same')
        return
      }
    }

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

    const actualBreakMinutes = defaultSettings.breakPaid ? 0 : breakMinutes

    const job = createJob({
      date: formData.date,
      startTime: formData.startTime,
      endTime: formData.endTime,
      breakMinutes: actualBreakMinutes,
      hourlyRate,
      taxPercentage,
    })

    onAddJob(job)
    setOpen(false)
    toast.success('Job added successfully')
    
    setFormData({
      date: new Date().toISOString().split('T')[0],
      startTime: '09:00',
      endTime: '17:00',
      breakMinutes: (defaultSettings.breakMinutes ?? 30).toString(),
      hourlyRate: (defaultSettings.hourlyRate ?? 25).toString(),
      taxPercentage: (defaultSettings.taxPercentage ?? 20).toString(),
    })
  }

  const isFormValid =
    formData.date &&
    formData.startTime &&
    formData.endTime &&
    formData.breakMinutes !== '' &&
    formData.hourlyRate &&
    formData.taxPercentage

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          size="lg"
          className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg bg-primary hover:bg-primary/90 text-primary-foreground z-50 sm:w-auto sm:px-6"
        >
          <Plus size={24} weight="bold" className="sm:mr-2" />
          <span className="hidden sm:inline">Add Job</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add New Job</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label htmlFor="date">Date</Label>
            <Input
              id="date"
              type="date"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="start-time">Start Time</Label>
              <Input
                id="start-time"
                type="time"
                value={formData.startTime}
                onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="end-time">End Time</Label>
              <Input
                id="end-time"
                type="time"
                value={formData.endTime}
                onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="break-minutes">
              Break Duration (minutes) {defaultSettings.breakPaid && <span className="text-xs text-muted-foreground">- Paid</span>}
            </Label>
            <Input
              id="break-minutes"
              type="number"
              min="0"
              placeholder="30"
              value={formData.breakMinutes}
              onChange={(e) => setFormData({ ...formData, breakMinutes: e.target.value })}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="hourly-rate">Hourly Rate (£)</Label>
              <Input
                id="hourly-rate"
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
              <Label htmlFor="tax-percentage">Tax (%)</Label>
              <Input
                id="tax-percentage"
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
              Save Job
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
