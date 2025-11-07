import { Job, EarningsSummary } from './types'

export function calculateHoursWorked(startTime: string, endTime: string, breakMinutes: number = 0): number {
  const [startHour, startMin] = startTime.split(':').map(Number)
  const [endHour, endMin] = endTime.split(':').map(Number)
  
  let totalMinutes = (endHour * 60 + endMin) - (startHour * 60 + startMin)
  
  if (totalMinutes < 0) {
    totalMinutes += 24 * 60
  }
  
  totalMinutes -= breakMinutes
  
  return Math.max(0, totalMinutes / 60)
}

export function calculateEarnings(
  hoursWorked: number,
  hourlyRate: number,
  taxPercentage: number
) {
  const grossPay = hoursWorked * hourlyRate
  const taxAmount = (grossPay * taxPercentage) / 100
  const netPay = grossPay - taxAmount
  
  return {
    grossPay: Math.round(grossPay * 100) / 100,
    taxAmount: Math.round(taxAmount * 100) / 100,
    netPay: Math.round(netPay * 100) / 100,
  }
}

export function createJob(data: {
  date: string
  startTime: string
  endTime: string
  breakMinutes: number
  hourlyRate: number
  taxPercentage: number
}): Job {
  const hoursWorked = calculateHoursWorked(data.startTime, data.endTime, data.breakMinutes)
  const earnings = calculateEarnings(hoursWorked, data.hourlyRate, data.taxPercentage)
  
  return {
    id: Date.now().toString(),
    ...data,
    hoursWorked: Math.round(hoursWorked * 100) / 100,
    ...earnings,
  }
}

export function calculateSummary(jobs: Job[]): EarningsSummary {
  return jobs.reduce(
    (summary, job) => ({
      totalHours: summary.totalHours + job.hoursWorked,
      totalGross: summary.totalGross + job.grossPay,
      totalTax: summary.totalTax + job.taxAmount,
      totalNet: summary.totalNet + job.netPay,
      jobCount: summary.jobCount + 1,
    }),
    {
      totalHours: 0,
      totalGross: 0,
      totalTax: 0,
      totalNet: 0,
      jobCount: 0,
    }
  )
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'GBP',
  }).format(amount)
}

export function formatHours(hours: number): string {
  return `${hours.toFixed(2)}h`
}

export function formatDate(dateStr: string): string {
  const date = new Date(dateStr + 'T00:00:00')
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date)
}

export function getMonthYear(dateStr: string): string {
  const date = new Date(dateStr + 'T00:00:00')
  return new Intl.DateTimeFormat('en-US', {
    month: 'long',
    year: 'numeric',
  }).format(date)
}

export function filterJobsByMonth(jobs: Job[], monthYear: string): Job[] {
  return jobs.filter((job) => getMonthYear(job.date) === monthYear)
}

export function getAvailableMonths(jobs: Job[]): string[] {
  const months = new Set<string>()
  jobs.forEach((job) => {
    months.add(getMonthYear(job.date))
  })
  return Array.from(months).sort((a, b) => {
    const dateA = new Date(a)
    const dateB = new Date(b)
    return dateB.getTime() - dateA.getTime()
  })
}
