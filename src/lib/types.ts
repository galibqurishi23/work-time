export interface Job {
  id: string
  date: string
  startTime: string
  endTime: string
  breakMinutes: number
  hourlyRate: number
  taxPercentage: number
  hoursWorked: number
  grossPay: number
  taxAmount: number
  netPay: number
}

export interface EarningsSummary {
  totalHours: number
  totalGross: number
  totalTax: number
  totalNet: number
  jobCount: number
}
