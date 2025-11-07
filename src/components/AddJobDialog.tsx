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

interface AddJobDialogProps {
  onAddJob: (job: Job) => void
}

export function AddJobDialog({ onAddJob }: AddJobDialogProps) {
  const [open, setOpen] = useState(false)
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    startTime: '09:00',
    endTime: '17:00',
    hourlyRate: '',
    taxPercentage: '',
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

    if (hourlyRate <= 0) {
      toast.error('Hourly rate must be greater than 0')
      return
    }

    if (taxPercentage < 0 || taxPercentage > 100) {
      toast.error('Tax percentage must be between 0 and 100')
      return
    }

    const job = createJob({
      date: formData.date,
      startTime: formData.startTime,
      endTime: formData.endTime,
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
      hourlyRate: '',
      taxPercentage: '',
    })
  }

  const isFormValid =
    formData.date &&
    formData.startTime &&
    formData.endTime &&
    formData.hourlyRate &&
    formData.taxPercentage

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          size="lg"
          className="fixed bottom-6 right-6 h-14 px-6 shadow-lg bg-accent hover:bg-accent/90 text-accent-foreground z-50"
        >
          <Plus size={20} weight="bold" className="mr-2" />
          Add Job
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

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="hourly-rate">Hourly Rate ($)</Label>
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
              className="flex-1 bg-accent hover:bg-accent/90 text-accent-foreground"
            >
              Save Job
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
