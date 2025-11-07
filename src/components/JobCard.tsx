import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Job } from '@/lib/types'
import { formatCurrency, formatHours, formatDate } from '@/lib/job-utils'
import { Trash, Clock } from '@phosphor-icons/react'

interface JobCardProps {
  job: Job
  onDelete: (id: string) => void
}

export function JobCard({ job, onDelete }: JobCardProps) {
  return (
    <Card className="p-4">
      <div className="flex items-start justify-between mb-3">
        <div>
          <p className="font-semibold text-foreground">{formatDate(job.date)}</p>
          <div className="flex items-center gap-1.5 mt-1 text-xs text-muted-foreground">
            <Clock size={14} weight="duotone" />
            <span>
              {job.startTime} - {job.endTime}
            </span>
          </div>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => onDelete(job.id)}
          className="text-muted-foreground hover:text-destructive h-8 w-8 -mt-1 -mr-1"
        >
          <Trash size={16} />
        </Button>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <div>
          <p className="text-xs text-muted-foreground mb-1">Hours</p>
          <p className="text-sm font-semibold text-foreground">
            {formatHours(job.hoursWorked)}
          </p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground mb-1">Rate</p>
          <p className="text-sm font-semibold text-foreground">
            £{job.hourlyRate}/h
          </p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground mb-1">Net</p>
          <p className="text-sm font-bold text-accent">
            {formatCurrency(job.netPay)}
          </p>
        </div>
      </div>
    </Card>
  )
}
