import { useState } from 'react'
import { Job } from '@/lib/types'
import {
  filterJobsByMonth,
  getAvailableMonths,
} from '@/lib/job-utils'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { JobCard } from './JobCard'
import { Calendar } from '@phosphor-icons/react'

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

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">Job History</h2>
        {availableMonths.length > 1 && (
          <Select value={selectedMonth} onValueChange={setSelectedMonth}>
            <SelectTrigger className="w-[180px] h-9">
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
        )}
      </div>

      {filteredJobs.length > 0 ? (
        <div className="space-y-3">
          {filteredJobs.map((job) => (
            <JobCard key={job.id} job={job} onDelete={onDeleteJob} />
          ))}
        </div>
      ) : (
        <div className="text-center py-8 text-muted-foreground text-sm">
          No jobs found for {selectedMonth}
        </div>
      )}
    </div>
  )
}
