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

    const actualBreakMinutes = defaultSettings.breakPaid ? 0 : defaultSettings.breakMinutes

    const job = createJob({
      date: formData.date,
      startTime: formData.startTime,
      endTime: formData.endTime,
      breakMinutes: actualBreakMinutes,
      hourlyRate: defaultSettings.hourlyRate,
      taxPercentage: defaultSettings.taxPercentage,
    })

    onAddJob(job)
    setOpen(false)
    toast.success('Job added successfully')
    
    setFormData({
      date: new Date().toISOString().split('T')[0],
      startTime: '09:00',
      endTime: '17:00',
    })
  }

  const isFormValid =
    formData.date &&
    formData.startTime &&
    formData.endTime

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

          <div className="p-3 rounded-lg border border-border bg-muted/30">
            <p className="text-sm text-muted-foreground">
              Break: <span className="font-semibold text-foreground">{defaultSettings.breakMinutes} min</span>
              {defaultSettings.breakPaid ? (
                <span className="text-accent ml-1">(Paid)</span>
              ) : (
                <span className="text-muted-foreground ml-1">(Unpaid)</span>
              )}
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Configure break settings in the settings menu
            </p>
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
