import { Card } from '@/components/ui/card'
import { EarningsSummary } from '@/lib/types'
import { formatCurrency, formatHours } from '@/lib/job-utils'
import { Clock, CurrencyDollar } from '@phosphor-icons/react'

interface StatCardProps {
  title: string
  value: string
  icon: React.ReactNode
  subtitle?: string
}

function StatCard({ title, value, icon, subtitle }: StatCardProps) {
  return (
    <Card className="p-4 bg-gradient-to-br from-card to-card/50">
      <div className="flex items-center justify-between mb-2">
        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
          {title}
        </p>
        <div className="p-1.5 rounded-lg bg-primary/10">
          {icon}
        </div>
      </div>
      <p className="text-3xl font-bold text-foreground mb-1">
        {value}
      </p>
      {subtitle && (
        <p className="text-xs text-muted-foreground">
          {subtitle}
        </p>
      )}
    </Card>
  )
}

interface EarningsDashboardProps {
  summary: EarningsSummary
}

export function EarningsDashboard({ summary }: EarningsDashboardProps) {
  return (
    <div className="space-y-3">
      <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">This Month</h2>
      <div className="grid grid-cols-2 gap-3">
        <StatCard
          title="Hours Worked"
          value={formatHours(summary.totalHours)}
          icon={<Clock size={20} weight="duotone" className="text-primary" />}
          subtitle={`${summary.jobCount} ${summary.jobCount === 1 ? 'job' : 'jobs'}`}
        />
        <StatCard
          title="Earned"
          value={formatCurrency(summary.totalNet)}
          icon={<CurrencyDollar size={20} weight="duotone" className="text-accent" />}
          subtitle={`-${formatCurrency(summary.totalTax)} tax`}
        />
      </div>
    </div>
  )
}
