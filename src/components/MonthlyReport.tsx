import { useState } from 'react'
import { Job } from '@/lib/types'
import {
  filterJobsByMonth,
  getAvailableMonths,
  calculateSummary,
  formatCurrency,
  formatHours,
} from '@/lib/job-utils'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Card } from '@/components/ui/card'
import { JobCard } from './JobCard'
import { Calendar, ChartBar } from '@phosphor-icons/react'

interface MonthlyReportProps {
  jobs: Job[]
  onDeleteJob: (id: string) => void
}

export function MonthlyReport({ jobs, onDeleteJob }: MonthlyReportProps) {
  const availableMonths = getAvailableMonths(jobs)
  const [selectedMonth, setSelectedMonth] = useState<string>(
    availableMonths[0] || ''
  )

  if (jobs.length === 0) {
    return null
  }

  const filteredJobs = selectedMonth
    ? filterJobsByMonth(jobs, selectedMonth)
    : jobs

  const monthlySummary = calculateSummary(filteredJobs)

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-medium text-foreground">Monthly Report</h2>
        <Select value={selectedMonth} onValueChange={setSelectedMonth}>
          <SelectTrigger className="w-[200px]">
            <Calendar size={16} weight="duotone" className="mr-2" />
            <SelectValue placeholder="Select month" />
          </SelectTrigger>
          <SelectContent>
            {availableMonths.map((month) => (
              <SelectItem key={month} value={month}>
                {month}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {filteredJobs.length > 0 ? (
        <>
          <Card className="p-4 bg-primary/5 border-primary/20">
            <div className="flex items-center gap-2 mb-3">
              <ChartBar size={20} weight="duotone" className="text-primary" />
              <h3 className="font-medium text-foreground">{selectedMonth} Summary</h3>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider">Jobs</p>
                <p className="text-lg font-semibold text-foreground mt-1">
                  {monthlySummary.jobCount}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider">Hours</p>
                <p className="text-lg font-semibold text-foreground mt-1">
                  {formatHours(monthlySummary.totalHours)}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider">Gross</p>
                <p className="text-lg font-semibold text-foreground mt-1">
                  {formatCurrency(monthlySummary.totalGross)}
                </p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider">Net</p>
                <p className="text-lg font-semibold text-accent mt-1">
                  {formatCurrency(monthlySummary.totalNet)}
                </p>
              </div>
            </div>
          </Card>

          <div className="space-y-3">
            {filteredJobs.map((job) => (
              <JobCard key={job.id} job={job} onDelete={onDeleteJob} />
            ))}
          </div>
        </>
      ) : (
        <Card className="p-8 text-center">
          <p className="text-muted-foreground">No jobs found for {selectedMonth}</p>
        </Card>
      )}
    </div>
  )
}
