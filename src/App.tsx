import { useKV } from '@github/spark/hooks'
import { Job } from '@/lib/types'
import { calculateSummary, getMonthYear } from '@/lib/job-utils'
import { EarningsDashboard } from '@/components/EarningsDashboard'
import { MonthlyReport } from '@/components/MonthlyReport'
import { AddJobDialog } from '@/components/AddJobDialog'
import { SettingsDialog, Settings } from '@/components/SettingsDialog'
import { Toaster } from '@/components/ui/sonner'
import { Briefcase } from '@phosphor-icons/react'

function App() {
  const [jobs, setJobs] = useKV<Job[]>('jobs', [])
  const [settings, setSettings] = useKV<Settings>('settings', {
    hourlyRate: 25,
    taxPercentage: 20,
    breakMinutes: 30,
    breakPaid: false,
  })

  const jobsList = jobs ?? []
  const currentSettings = settings ?? { 
    hourlyRate: 25, 
    taxPercentage: 20,
    breakMinutes: 30,
    breakPaid: false,
  }

  const currentMonth = getMonthYear(new Date().toISOString().split('T')[0])
  const currentMonthJobs = jobsList.filter((job) => getMonthYear(job.date) === currentMonth)
  const summary = calculateSummary(currentMonthJobs)

  const handleAddJob = (job: Job) => {
    setJobs((currentJobs) => [job, ...(currentJobs ?? [])])
  }

  const handleDeleteJob = (id: string) => {
    setJobs((currentJobs) => (currentJobs ?? []).filter((job) => job.id !== id))
  }

  const handleSaveSettings = (newSettings: Settings) => {
    setSettings(newSettings)
  }

  return (
    <>
      <div className="min-h-screen bg-background pb-24">
        <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-40">
          <div className="container max-w-4xl mx-auto px-4 py-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Briefcase size={24} weight="duotone" className="text-primary" />
                </div>
                <div>
                  <h1 className="text-lg font-semibold text-foreground">Work Tracker</h1>
                  <p className="text-xs text-muted-foreground">
                    {currentMonth}
                  </p>
                </div>
              </div>
              <SettingsDialog settings={currentSettings} onSave={handleSaveSettings} />
            </div>
          </div>
        </header>

        <main className="container max-w-4xl mx-auto px-4 py-4 space-y-6">
          {currentMonthJobs.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="p-4 bg-muted rounded-full mb-4">
                <Briefcase size={48} weight="duotone" className="text-muted-foreground" />
              </div>
              <h2 className="text-xl font-semibold text-foreground mb-2">
                No jobs this month
              </h2>
              <p className="text-muted-foreground max-w-sm mb-6">
                Start tracking your work hours and earnings by adding your first job
              </p>
            </div>
          ) : (
            <>
              <EarningsDashboard summary={summary} />
              <MonthlyReport jobs={jobsList} onDeleteJob={handleDeleteJob} />
            </>
          )}
        </main>

        <AddJobDialog onAddJob={handleAddJob} defaultSettings={currentSettings} />
      </div>
      <Toaster />
    </>
  )
}

export default App