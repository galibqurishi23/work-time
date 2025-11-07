import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Job } from '@/lib/types'
import { formatCurrency, formatHours, formatDate } from '@/lib/job-utils'
import { Trash, Clock, CurrencyDollar } from '@phosphor-icons/react'

interface JobCardProps {
  job: Job
  onDelete: (id: string) => void
}

export function JobCard({ job, onDelete }: JobCardProps) {
  return (
    <Card className="p-4 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 space-y-3">
          <div className="flex items-start justify-between">
            <div>
              <p className="font-medium text-foreground">{formatDate(job.date)}</p>
              <div className="flex items-center gap-2 mt-1 text-sm text-muted-foreground">
                <Clock size={16} weight="duotone" />
                <span>
                  {job.startTime} - {job.endTime} ({formatHours(job.hoursWorked)})
                </span>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onDelete(job.id)}
              className="text-muted-foreground hover:text-destructive -mt-1"
            >
              <Trash size={18} />
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2 border-t border-border">
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wider">Rate</p>
              <p className="text-sm font-medium text-foreground mt-1">
                {formatCurrency(job.hourlyRate)}/hr
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wider">Tax</p>
              <p className="text-sm font-medium text-foreground mt-1">{job.taxPercentage}%</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wider">Gross</p>
              <p className="text-sm font-medium text-foreground mt-1">
                {formatCurrency(job.grossPay)}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wider">Net Pay</p>
              <p className="text-sm font-semibold text-accent mt-1 flex items-center gap-1">
                <CurrencyDollar size={16} weight="bold" />
                {formatCurrency(job.netPay)}
              </p>
            </div>
          </div>
        </div>
      </div>
    </Card>
  )
}
