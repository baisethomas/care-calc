"use client"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { FileText, TrendingUp, Calendar, BarChart3, Download } from "lucide-react"

interface UpgradeModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const features = [
  {
    icon: TrendingUp,
    title: "Scenario Modeling",
    description: "Compare different care schedules and see how costs change",
  },
  {
    icon: Calendar,
    title: "Time Projections",
    description: "See 6, 12, 18, and 24-month cost forecasts",
  },
  {
    icon: BarChart3,
    title: "Best/Worst Case Analysis",
    description: "Understand the full range of potential costs",
  },
  {
    icon: Download,
    title: "Shareable PDF Report",
    description: "Download a polished report to share with family",
  },
]

export function UpgradeModal({ open, onOpenChange }: UpgradeModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-2">
            <FileText className="w-6 h-6 text-primary" />
          </div>
          <DialogTitle className="text-foreground">Planning Report</DialogTitle>
          <DialogDescription>
            Get deeper insights to plan care with confidence.
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4 py-4">
          {features.map((feature) => (
            <div key={feature.title} className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center shrink-0">
                <feature.icon className="w-4 h-4 text-primary" />
              </div>
              <div>
                <div className="font-medium text-foreground text-sm">{feature.title}</div>
                <div className="text-xs text-muted-foreground">{feature.description}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-muted/50 rounded-lg p-4 text-center">
          <div className="text-3xl font-bold text-foreground">$19</div>
          <div className="text-sm text-muted-foreground">One-time purchase</div>
        </div>

        <Button className="w-full" size="lg" disabled>
          Coming Soon
        </Button>
        
        <p className="text-xs text-center text-muted-foreground">
          Secure payment. Instant access. No subscription.
        </p>
      </DialogContent>
    </Dialog>
  )
}
