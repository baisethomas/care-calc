"use client"

import { useState, useMemo, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { Calculator, ArrowLeft, Info, Clock, MapPin, FileText, HelpCircle } from "lucide-react"
import { UpgradeModal } from "@/components/upgrade-modal"

// State-level cost data structure (ready for Supabase)
// Schema: state, care_type, low_hourly, typical_hourly, high_hourly, min_weekly_hours, weekend_multiplier
interface StateCostBand {
  companion: { low: number; typical: number; high: number }
  personal: { low: number; typical: number; high: number }
  minWeeklyHours: number
  weekendMultiplier: number
}

const stateCostData: Record<string, StateCostBand> = {
  "Alabama": { companion: { low: 18, typical: 22, high: 26 }, personal: { low: 22, typical: 26, high: 32 }, minWeeklyHours: 4, weekendMultiplier: 1.15 },
  "Alaska": { companion: { low: 26, typical: 32, high: 38 }, personal: { low: 30, typical: 36, high: 44 }, minWeeklyHours: 4, weekendMultiplier: 1.15 },
  "Arizona": { companion: { low: 22, typical: 27, high: 32 }, personal: { low: 26, typical: 31, high: 38 }, minWeeklyHours: 4, weekendMultiplier: 1.15 },
  "Arkansas": { companion: { low: 17, typical: 21, high: 25 }, personal: { low: 21, typical: 25, high: 30 }, minWeeklyHours: 4, weekendMultiplier: 1.15 },
  "California": { companion: { low: 28, typical: 34, high: 42 }, personal: { low: 32, typical: 40, high: 50 }, minWeeklyHours: 4, weekendMultiplier: 1.20 },
  "Colorado": { companion: { low: 24, typical: 29, high: 35 }, personal: { low: 28, typical: 34, high: 42 }, minWeeklyHours: 4, weekendMultiplier: 1.15 },
  "Connecticut": { companion: { low: 26, typical: 32, high: 38 }, personal: { low: 30, typical: 37, high: 45 }, minWeeklyHours: 4, weekendMultiplier: 1.15 },
  "Delaware": { companion: { low: 23, typical: 28, high: 34 }, personal: { low: 27, typical: 33, high: 40 }, minWeeklyHours: 4, weekendMultiplier: 1.15 },
  "Florida": { companion: { low: 22, typical: 27, high: 32 }, personal: { low: 26, typical: 31, high: 38 }, minWeeklyHours: 4, weekendMultiplier: 1.15 },
  "Georgia": { companion: { low: 20, typical: 24, high: 29 }, personal: { low: 24, typical: 29, high: 35 }, minWeeklyHours: 4, weekendMultiplier: 1.15 },
  "Hawaii": { companion: { low: 28, typical: 34, high: 40 }, personal: { low: 32, typical: 39, high: 48 }, minWeeklyHours: 4, weekendMultiplier: 1.20 },
  "Idaho": { companion: { low: 20, typical: 25, high: 30 }, personal: { low: 24, typical: 29, high: 36 }, minWeeklyHours: 4, weekendMultiplier: 1.15 },
  "Illinois": { companion: { low: 23, typical: 28, high: 34 }, personal: { low: 27, typical: 33, high: 40 }, minWeeklyHours: 4, weekendMultiplier: 1.15 },
  "Indiana": { companion: { low: 20, typical: 24, high: 29 }, personal: { low: 24, typical: 28, high: 35 }, minWeeklyHours: 4, weekendMultiplier: 1.15 },
  "Iowa": { companion: { low: 19, typical: 24, high: 29 }, personal: { low: 23, typical: 28, high: 34 }, minWeeklyHours: 4, weekendMultiplier: 1.15 },
  "Kansas": { companion: { low: 19, typical: 24, high: 29 }, personal: { low: 23, typical: 28, high: 34 }, minWeeklyHours: 4, weekendMultiplier: 1.15 },
  "Kentucky": { companion: { low: 18, typical: 23, high: 28 }, personal: { low: 22, typical: 27, high: 33 }, minWeeklyHours: 4, weekendMultiplier: 1.15 },
  "Louisiana": { companion: { low: 18, typical: 22, high: 27 }, personal: { low: 22, typical: 26, high: 32 }, minWeeklyHours: 4, weekendMultiplier: 1.15 },
  "Maine": { companion: { low: 23, typical: 28, high: 34 }, personal: { low: 27, typical: 33, high: 40 }, minWeeklyHours: 4, weekendMultiplier: 1.15 },
  "Maryland": { companion: { low: 24, typical: 29, high: 35 }, personal: { low: 28, typical: 34, high: 42 }, minWeeklyHours: 4, weekendMultiplier: 1.15 },
  "Massachusetts": { companion: { low: 27, typical: 33, high: 40 }, personal: { low: 31, typical: 38, high: 47 }, minWeeklyHours: 4, weekendMultiplier: 1.20 },
  "Michigan": { companion: { low: 21, typical: 26, high: 31 }, personal: { low: 25, typical: 30, high: 37 }, minWeeklyHours: 4, weekendMultiplier: 1.15 },
  "Minnesota": { companion: { low: 24, typical: 29, high: 35 }, personal: { low: 28, typical: 34, high: 41 }, minWeeklyHours: 4, weekendMultiplier: 1.15 },
  "Mississippi": { companion: { low: 17, typical: 21, high: 25 }, personal: { low: 21, typical: 25, high: 30 }, minWeeklyHours: 4, weekendMultiplier: 1.15 },
  "Missouri": { companion: { low: 19, typical: 24, high: 29 }, personal: { low: 23, typical: 28, high: 34 }, minWeeklyHours: 4, weekendMultiplier: 1.15 },
  "Montana": { companion: { low: 22, typical: 27, high: 32 }, personal: { low: 26, typical: 31, high: 38 }, minWeeklyHours: 4, weekendMultiplier: 1.15 },
  "Nebraska": { companion: { low: 20, typical: 25, high: 30 }, personal: { low: 24, typical: 29, high: 36 }, minWeeklyHours: 4, weekendMultiplier: 1.15 },
  "Nevada": { companion: { low: 23, typical: 28, high: 34 }, personal: { low: 27, typical: 33, high: 40 }, minWeeklyHours: 4, weekendMultiplier: 1.15 },
  "New Hampshire": { companion: { low: 25, typical: 30, high: 36 }, personal: { low: 29, typical: 35, high: 43 }, minWeeklyHours: 4, weekendMultiplier: 1.15 },
  "New Jersey": { companion: { low: 26, typical: 32, high: 38 }, personal: { low: 30, typical: 37, high: 45 }, minWeeklyHours: 4, weekendMultiplier: 1.20 },
  "New Mexico": { companion: { low: 20, typical: 25, high: 30 }, personal: { low: 24, typical: 29, high: 36 }, minWeeklyHours: 4, weekendMultiplier: 1.15 },
  "New York": { companion: { low: 27, typical: 33, high: 40 }, personal: { low: 31, typical: 38, high: 48 }, minWeeklyHours: 4, weekendMultiplier: 1.20 },
  "North Carolina": { companion: { low: 20, typical: 25, high: 30 }, personal: { low: 24, typical: 29, high: 36 }, minWeeklyHours: 4, weekendMultiplier: 1.15 },
  "North Dakota": { companion: { low: 22, typical: 27, high: 32 }, personal: { low: 26, typical: 31, high: 38 }, minWeeklyHours: 4, weekendMultiplier: 1.15 },
  "Ohio": { companion: { low: 20, typical: 25, high: 30 }, personal: { low: 24, typical: 29, high: 36 }, minWeeklyHours: 4, weekendMultiplier: 1.15 },
  "Oklahoma": { companion: { low: 18, typical: 22, high: 27 }, personal: { low: 22, typical: 26, high: 32 }, minWeeklyHours: 4, weekendMultiplier: 1.15 },
  "Oregon": { companion: { low: 25, typical: 30, high: 36 }, personal: { low: 29, typical: 35, high: 43 }, minWeeklyHours: 4, weekendMultiplier: 1.15 },
  "Pennsylvania": { companion: { low: 23, typical: 28, high: 34 }, personal: { low: 27, typical: 33, high: 40 }, minWeeklyHours: 4, weekendMultiplier: 1.15 },
  "Rhode Island": { companion: { low: 25, typical: 31, high: 37 }, personal: { low: 29, typical: 36, high: 44 }, minWeeklyHours: 4, weekendMultiplier: 1.15 },
  "South Carolina": { companion: { low: 19, typical: 24, high: 29 }, personal: { low: 23, typical: 28, high: 34 }, minWeeklyHours: 4, weekendMultiplier: 1.15 },
  "South Dakota": { companion: { low: 21, typical: 26, high: 31 }, personal: { low: 25, typical: 30, high: 37 }, minWeeklyHours: 4, weekendMultiplier: 1.15 },
  "Tennessee": { companion: { low: 19, typical: 23, high: 28 }, personal: { low: 23, typical: 27, high: 33 }, minWeeklyHours: 4, weekendMultiplier: 1.15 },
  "Texas": { companion: { low: 20, typical: 25, high: 30 }, personal: { low: 24, typical: 29, high: 36 }, minWeeklyHours: 4, weekendMultiplier: 1.15 },
  "Utah": { companion: { low: 22, typical: 27, high: 32 }, personal: { low: 26, typical: 31, high: 38 }, minWeeklyHours: 4, weekendMultiplier: 1.15 },
  "Vermont": { companion: { low: 24, typical: 29, high: 35 }, personal: { low: 28, typical: 34, high: 42 }, minWeeklyHours: 4, weekendMultiplier: 1.15 },
  "Virginia": { companion: { low: 22, typical: 27, high: 33 }, personal: { low: 26, typical: 32, high: 39 }, minWeeklyHours: 4, weekendMultiplier: 1.15 },
  "Washington": { companion: { low: 26, typical: 31, high: 38 }, personal: { low: 30, typical: 36, high: 45 }, minWeeklyHours: 4, weekendMultiplier: 1.20 },
  "West Virginia": { companion: { low: 18, typical: 22, high: 27 }, personal: { low: 22, typical: 26, high: 32 }, minWeeklyHours: 4, weekendMultiplier: 1.15 },
  "Wisconsin": { companion: { low: 22, typical: 27, high: 32 }, personal: { low: 26, typical: 31, high: 38 }, minWeeklyHours: 4, weekendMultiplier: 1.15 },
  "Wyoming": { companion: { low: 22, typical: 27, high: 33 }, personal: { low: 26, typical: 32, high: 39 }, minWeeklyHours: 4, weekendMultiplier: 1.15 },
  "District of Columbia": { companion: { low: 28, typical: 34, high: 42 }, personal: { low: 32, typical: 40, high: 50 }, minWeeklyHours: 4, weekendMultiplier: 1.20 },
}

const states = Object.keys(stateCostData).sort()

export default function CalculatorPage() {
  const [selectedState, setSelectedState] = useState<string>("")
  const [hoursPerWeek, setHoursPerWeek] = useState<number>(20)
  const [daysPerWeek, setDaysPerWeek] = useState<string>("5")
  const [careType, setCareType] = useState<string>("companion")
  const [showResults, setShowResults] = useState(false)
  const [showUpgradeModal, setShowUpgradeModal] = useState(false)
  const [showUpgradeCue, setShowUpgradeCue] = useState(false)
  const [hasCalculated, setHasCalculated] = useState(false)

  // Show upgrade cue when inputs change after first calculation
  useEffect(() => {
    if (hasCalculated) {
      setShowUpgradeCue(true)
    }
  }, [selectedState, hoursPerWeek, daysPerWeek, careType, hasCalculated])

  const estimates = useMemo(() => {
    if (!selectedState || !stateCostData[selectedState]) {
      return null
    }

    const stateData = stateCostData[selectedState]
    const rates = stateData[careType as "companion" | "personal"]
    
    // Apply weekend multiplier for 6-7 day schedules
    const multiplier = Number(daysPerWeek) >= 6 ? stateData.weekendMultiplier : 1
    
    const adjustedRates = {
      low: rates.low * multiplier,
      typical: rates.typical * multiplier,
      high: rates.high * multiplier,
    }

    const weeklyLow = adjustedRates.low * hoursPerWeek
    const weeklyTypical = adjustedRates.typical * hoursPerWeek
    const weeklyHigh = adjustedRates.high * hoursPerWeek

    const monthlyLow = weeklyLow * 4.33
    const monthlyTypical = weeklyTypical * 4.33
    const monthlyHigh = weeklyHigh * 4.33

    const annualLow = weeklyLow * 52
    const annualTypical = weeklyTypical * 52
    const annualHigh = weeklyHigh * 52

    return {
      hourlyRate: adjustedRates,
      weekly: { low: weeklyLow, typical: weeklyTypical, high: weeklyHigh },
      monthly: { low: monthlyLow, typical: monthlyTypical, high: monthlyHigh },
      annual: { low: annualLow, typical: annualTypical, high: annualHigh },
    }
  }, [selectedState, hoursPerWeek, daysPerWeek, careType])

  const handleCalculate = () => {
    if (selectedState) {
      setShowResults(true)
      setHasCalculated(true)
      setShowUpgradeCue(false)
    }
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(amount)
  }

  return (
    <TooltipProvider>
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <Link href="/" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
                <ArrowLeft className="w-4 h-4" />
                <span className="text-sm">Back to Home</span>
              </Link>
              <Link href="/" className="flex items-center">
                <Image 
                  src="/images/logo.png" 
                  alt="CareCalc" 
                  width={140} 
                  height={40} 
                  className="h-10 w-auto"
                />
              </Link>
              <div className="w-24" />
            </div>
          </div>
        </header>

        <main className="py-8 md:py-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Page Header */}
            <div className="text-center mb-8">
              <h1 className="text-3xl md:text-4xl font-bold text-foreground text-balance">
                Home Care Cost Calculator
              </h1>
              <p className="mt-3 text-muted-foreground max-w-xl mx-auto text-pretty">
                Get a personalized estimate based on your state and care needs.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Input Form */}
              <Card className="bg-card border-border h-fit">
                <CardHeader>
                  <CardTitle className="text-foreground">Your Care Details</CardTitle>
                  <CardDescription>
                    Enter your information to get an estimate
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* State Selection */}
                  <div className="space-y-2">
                    <Label htmlFor="state" className="text-foreground flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-muted-foreground" />
                      State
                    </Label>
                    <Select value={selectedState} onValueChange={setSelectedState}>
                      <SelectTrigger id="state" className="w-full">
                        <SelectValue placeholder="Select your state" />
                      </SelectTrigger>
                      <SelectContent>
                        {states.map((state) => (
                          <SelectItem key={state} value={state}>
                            {state}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Care Type */}
                  <div className="space-y-2">
                    <Label className="text-foreground flex items-center gap-2">
                      <Info className="w-4 h-4 text-muted-foreground" />
                      Type of Care
                    </Label>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setCareType("companion")}
                        className={`p-4 rounded-lg border text-left transition-all ${
                          careType === "companion"
                            ? "border-primary bg-primary/5 ring-1 ring-primary"
                            : "border-border bg-background hover:border-muted-foreground"
                        }`}
                      >
                        <div className="font-medium text-foreground text-sm">Companion Care</div>
                        <div className="text-xs text-muted-foreground mt-1">
                          Meals, housekeeping, companionship
                        </div>
                      </button>
                      <button
                        type="button"
                        onClick={() => setCareType("personal")}
                        className={`p-4 rounded-lg border text-left transition-all ${
                          careType === "personal"
                            ? "border-primary bg-primary/5 ring-1 ring-primary"
                            : "border-border bg-background hover:border-muted-foreground"
                        }`}
                      >
                        <div className="font-medium text-foreground text-sm flex items-center gap-1">
                          Personal Care
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <HelpCircle className="w-3.5 h-3.5 text-muted-foreground" />
                            </TooltipTrigger>
                            <TooltipContent className="max-w-xs">
                              <p className="text-sm">
                                Personal care includes hands-on help with daily activities such as bathing, dressing, toileting, mobility, and meal assistance.
                              </p>
                              <p className="text-sm mt-2">
                                It typically costs more than companion care due to the level of support required.
                              </p>
                            </TooltipContent>
                          </Tooltip>
                        </div>
                        <div className="text-xs text-muted-foreground mt-1">
                          Bathing, dressing, mobility help
                        </div>
                      </button>
                    </div>
                  </div>

                  {/* Hours Per Week */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <Label className="text-foreground flex items-center gap-2">
                        <Clock className="w-4 h-4 text-muted-foreground" />
                        Hours Per Week
                      </Label>
                      <span className="text-lg font-semibold text-primary">{hoursPerWeek} hrs</span>
                    </div>
                    <Slider
                      value={[hoursPerWeek]}
                      onValueChange={([value]) => setHoursPerWeek(value)}
                      min={4}
                      max={80}
                      step={1}
                      className="w-full"
                    />
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>4 hrs</span>
                      <span>40 hrs</span>
                      <span>80 hrs</span>
                    </div>
                  </div>

                  {/* Days Per Week */}
                  <div className="space-y-2">
                    <Label className="text-foreground">Days Per Week</Label>
                    <div className="grid grid-cols-3 gap-3">
                      {["5", "6", "7"].map((days) => (
                        <button
                          key={days}
                          type="button"
                          onClick={() => setDaysPerWeek(days)}
                          className={`py-3 px-4 rounded-lg border text-sm font-medium transition-all ${
                            daysPerWeek === days
                              ? "border-primary bg-primary/5 text-primary ring-1 ring-primary"
                              : "border-border bg-background text-foreground hover:border-muted-foreground"
                          }`}
                        >
                          {days} days
                        </button>
                      ))}
                    </div>
                  </div>

                  <Button 
                    className="w-full mt-4" 
                    size="lg"
                    onClick={handleCalculate}
                    disabled={!selectedState}
                  >
                    Calculate Estimate
                  </Button>

                  {/* Upgrade cue on input change */}
                  {showUpgradeCue && hasCalculated && (
                    <div className="p-3 rounded-lg bg-primary/5 border border-primary/20">
                      <p className="text-sm text-foreground">
                        Want to see how this cost changes over time?
                      </p>
                      <button 
                        type="button"
                        onClick={() => setShowUpgradeModal(true)}
                        className="text-sm text-primary hover:underline mt-1"
                      >
                        Unlock a full planning report with projections and scenarios.
                      </button>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Results */}
              <div className="space-y-6">
                {showResults && estimates ? (
                  <>
                    {/* Cost Summary - Weekly, Monthly, Annual FIRST */}
                    <Card className="bg-card border-border">
                      <CardHeader className="pb-2">
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-foreground text-lg">
                            Your Estimated Costs
                          </CardTitle>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <button type="button" className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground">
                                <HelpCircle className="w-3.5 h-3.5" />
                                <span>Estimate confidence</span>
                              </button>
                            </TooltipTrigger>
                            <TooltipContent className="max-w-xs">
                              <p className="font-medium text-sm mb-1">Estimate confidence</p>
                              <p className="text-sm">
                                This estimate is based on recent, state-level cost-of-care data from published sources and reflects typical market variation across providers.
                              </p>
                            </TooltipContent>
                          </Tooltip>
                        </div>
                        <CardDescription>
                          {selectedState} • {careType === "companion" ? "Companion" : "Personal"} Care • {hoursPerWeek} hrs/week
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-6">
                        {/* Weekly */}
                        <div className="space-y-2">
                          <div className="text-sm font-medium text-muted-foreground">Weekly cost (typical)</div>
                          <div className="text-2xl font-bold text-foreground">
                            {formatCurrency(estimates.weekly.low)} – {formatCurrency(estimates.weekly.high)}
                          </div>
                          <div className="flex gap-4 text-sm">
                            <span className="text-muted-foreground">
                              Low: <span className="text-foreground">{formatCurrency(estimates.weekly.low)}</span>
                            </span>
                            <span className="text-muted-foreground">
                              Typical: <span className="text-foreground">{formatCurrency(estimates.weekly.typical)}</span>
                            </span>
                            <span className="text-muted-foreground">
                              High: <span className="text-foreground">{formatCurrency(estimates.weekly.high)}</span>
                            </span>
                          </div>
                        </div>

                        <div className="h-px bg-border" />

                        {/* Monthly */}
                        <div className="space-y-2">
                          <div className="text-sm font-medium text-muted-foreground">Monthly cost (typical)</div>
                          <div className="text-3xl font-bold text-foreground">
                            {formatCurrency(estimates.monthly.low)} – {formatCurrency(estimates.monthly.high)}
                          </div>
                          <div className="flex gap-4 text-sm">
                            <span className="text-muted-foreground">
                              Low: <span className="text-foreground">{formatCurrency(estimates.monthly.low)}</span>
                            </span>
                            <span className="text-muted-foreground">
                              Typical: <span className="text-foreground">{formatCurrency(estimates.monthly.typical)}</span>
                            </span>
                            <span className="text-muted-foreground">
                              High: <span className="text-foreground">{formatCurrency(estimates.monthly.high)}</span>
                            </span>
                          </div>
                        </div>

                        <div className="h-px bg-border" />

                        {/* Annual */}
                        <div className="space-y-2">
                          <div className="text-sm font-medium text-muted-foreground">Annual cost (typical)</div>
                          <div className="text-2xl font-bold text-foreground">
                            {formatCurrency(estimates.annual.low)} – {formatCurrency(estimates.annual.high)}
                          </div>
                          <div className="flex gap-4 text-sm">
                            <span className="text-muted-foreground">
                              Low: <span className="text-foreground">{formatCurrency(estimates.annual.low)}</span>
                            </span>
                            <span className="text-muted-foreground">
                              Typical: <span className="text-foreground">{formatCurrency(estimates.annual.typical)}</span>
                            </span>
                            <span className="text-muted-foreground">
                              High: <span className="text-foreground">{formatCurrency(estimates.annual.high)}</span>
                            </span>
                          </div>
                          {/* Upgrade cue on annual totals */}
                          <div className="mt-3 pt-3 border-t border-border">
                            <button 
                              type="button"
                              onClick={() => setShowUpgradeModal(true)}
                              className="text-sm text-primary hover:underline"
                            >
                              See how this cost plays out over 6–24 months with a detailed planning report.
                            </button>
                          </div>
                        </div>

                        <div className="h-px bg-border" />

                        {/* Hourly Rate - Supporting context LAST */}
                        <div className="space-y-2">
                          <div className="text-sm text-muted-foreground">
                            Typical hourly cost in your state
                          </div>
                          <div className="text-lg font-semibold text-foreground">
                            ${estimates.hourlyRate.low.toFixed(0)} – ${estimates.hourlyRate.high.toFixed(0)} per hour
                          </div>
                          <p className="text-xs text-muted-foreground">
                            Hourly rates are shown for context. Most families plan care costs monthly.
                          </p>
                        </div>
                      </CardContent>
                    </Card>

                    {/* How We Calculate This */}
                    <Card className="bg-card border-border">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-foreground text-base">How We Calculate This</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        {/* Always visible short version */}
                        <p className="text-sm text-muted-foreground">
                          We estimate home care costs using state-level pricing data from published cost-of-care sources, shown as a range rather than a single number.
                        </p>
                        <p className="text-sm text-muted-foreground">
                          Actual rates vary by provider, schedule, and care needs.
                        </p>
                        
                        {/* Learn more expandable */}
                        <details className="group">
                          <summary className="text-sm text-primary cursor-pointer hover:underline list-none flex items-center gap-1">
                            <span>Learn more</span>
                            <span className="group-open:rotate-180 transition-transform">
                              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                              </svg>
                            </span>
                          </summary>
                          <div className="mt-3 text-sm text-muted-foreground space-y-3">
                            <p>Our estimates are based on:</p>
                            <ul className="list-disc list-inside space-y-1 ml-2">
                              <li>Recent, publicly available state-level cost-of-care data</li>
                              <li>Typical variation seen across providers in each state</li>
                              <li>Differences between companion care and personal care</li>
                              <li>Common pricing adjustments for 6–7 day schedules</li>
                            </ul>
                            <p>
                              We show low, typical, and high ranges to reflect how home care is actually priced in the real world—not a single guaranteed rate.
                            </p>
                          </div>
                        </details>
                      </CardContent>
                    </Card>

                    {/* Upgrade CTA */}
                    <Card className="bg-primary/5 border-primary/20">
                      <CardContent className="pt-6">
                        <div className="flex items-start gap-4">
                          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                            <FileText className="w-5 h-5 text-primary" />
                          </div>
                          <div className="space-y-3">
                            <div>
                              <h3 className="font-semibold text-foreground">Want to Plan Further?</h3>
                              <p className="text-sm text-muted-foreground mt-1">
                                Unlock scenario modeling, time-based projections, and a shareable planning report.
                              </p>
                            </div>
                            <Button variant="default" size="sm" onClick={() => setShowUpgradeModal(true)}>
                              Get Planning Report
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </>
                ) : (
                  <Card className="bg-card border-border">
                    <CardContent className="py-16 text-center">
                      <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                        <Calculator className="w-8 h-8 text-muted-foreground" />
                      </div>
                      <h3 className="font-semibold text-foreground mb-2">Your Estimate Will Appear Here</h3>
                      <p className="text-sm text-muted-foreground max-w-xs mx-auto">
                        Fill out the form and click {"\"Calculate Estimate\""} to see your personalized cost breakdown.
                      </p>
                    </CardContent>
                  </Card>
                )}
              </div>
            </div>

            {/* Disclaimer */}
            <div className="mt-12 p-4 rounded-lg bg-muted/50 border border-border">
              <p className="text-xs text-muted-foreground text-center leading-relaxed">
                <strong>Important:</strong> These estimates are for planning purposes only and do not constitute a quote for services. 
                Actual costs may vary based on provider, care complexity, and local market conditions. 
                This is not medical advice. Please consult with healthcare professionals for medical decisions.
              </p>
            </div>
          </div>
        </main>

        <UpgradeModal open={showUpgradeModal} onOpenChange={setShowUpgradeModal} />
      </div>
    </TooltipProvider>
  )
}
