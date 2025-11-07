import { Card } from '@/components/ui/card'
import { EarningsSummary } from '@/lib/types'
import { formatCurrency, formatHours } from '@/lib/job-utils'
import { Clock, CurrencyDollar, Wallet, ChartBar } from '@phosphor-icons/react'

interface StatCardProps {
  title: string
  value: string
  icon: React.ReactNode
  variant?: 'default' | 'accent'
}

function StatCard({ title, value, icon, variant = 'default' }: StatCardProps) {
  return (
    <Card className={`p-4 ${variant === 'accent' ? 'bg-accent/10 border-accent/20' : ''}`}>
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
            {title}
          </p>
          <p className={`text-2xl font-semibold ${variant === 'accent' ? 'text-accent' : 'text-foreground'}`}>
            {value}
          </p>
        </div>
        <div className={`p-2 rounded-lg ${variant === 'accent' ? 'bg-accent/20' : 'bg-primary/10'}`}>
          {icon}
        </div>
      </div>
    </Card>
  )
}

interface EarningsDashboardProps {
  summary: EarningsSummary
}

export function EarningsDashboard({ summary }: EarningsDashboardProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-medium text-foreground">Overview</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Hours"
          value={formatHours(summary.totalHours)}
          icon={<Clock size={24} weight="duotone" className="text-primary" />}
        />
        <StatCard
          title="Gross Earnings"
          value={formatCurrency(summary.totalGross)}
          icon={<CurrencyDollar size={24} weight="duotone" className="text-primary" />}
        />
        <StatCard
          title="Tax Deducted"
          value={formatCurrency(summary.totalTax)}
          icon={<ChartBar size={24} weight="duotone" className="text-primary" />}
        />
        <StatCard
          title="Net Earnings"
          value={formatCurrency(summary.totalNet)}
          icon={<Wallet size={24} weight="duotone" className="text-accent" />}
          variant="accent"
        />
      </div>
    </div>
  )
}
