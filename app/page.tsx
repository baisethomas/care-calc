import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Calculator, Shield, TrendingUp, Clock, Heart, CheckCircle2 } from "lucide-react"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center">
              <Image 
                src="/images/logo.png" 
                alt="CareCalc" 
                width={240} 
                height={160} 
                className="h-40 w-auto"
              />
            </Link>
            <nav className="hidden md:flex items-center gap-8">
              <a href="#how-it-works" className="text-muted-foreground hover:text-foreground transition-colors text-sm">
                How It Works
              </a>
              <a href="#faq" className="text-muted-foreground hover:text-foreground transition-colors text-sm">
                FAQ
              </a>
            </nav>
            <Button asChild>
              <Link href="/calculator">Estimate Costs</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative min-h-[600px] md:min-h-[700px] lg:min-h-[80vh] flex items-center overflow-hidden">
        {/* Background Image */}
        <Image 
          src="/images/hero-caregiver.png" 
          alt="A caregiver and elderly man smiling while looking at a photo album together on a couch"
          fill
          className="object-cover object-center z-0"
          priority
          sizes="100vw"
        />
        {/* Overlay for text readability */}
        <div className="absolute inset-0 z-[1] bg-gradient-to-r from-background/95 via-background/80 to-background/40" />
        
        {/* Content */}
        <div className="relative z-[2] max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card/90 backdrop-blur-sm text-foreground text-sm mb-6 shadow-sm">
              <CheckCircle2 className="w-4 h-4 text-primary" />
              <span>Free, transparent estimates</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight tracking-tight text-balance">
              Understand the Real Cost of Home Care
            </h1>
            <p className="mt-6 text-lg md:text-xl text-foreground/80 leading-relaxed text-pretty">
              Planning care for a loved one? Get accurate, state-level cost estimates backed by transparent data—so you can plan with confidence.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-start gap-4">
              <Button size="lg" className="text-base px-8 py-6 shadow-lg" asChild>
                <Link href="/calculator">
                  Estimate Home Care Costs
                </Link>
              </Button>
              <a href="#how-it-works" className="text-foreground/70 hover:text-foreground transition-colors text-sm underline underline-offset-4 py-3">
                Learn how it works
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-12 border-y border-border bg-card/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="flex flex-col items-center gap-2">
              <span className="text-3xl font-bold text-foreground">50+</span>
              <span className="text-muted-foreground text-sm">States & Territories Covered</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <span className="text-3xl font-bold text-foreground">100%</span>
              <span className="text-muted-foreground text-sm">Free Core Estimates</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <span className="text-3xl font-bold text-foreground">2024</span>
              <span className="text-muted-foreground text-sm">Data Updated Annually</span>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground text-balance">
              How the Calculator Works
            </h2>
            <p className="mt-4 text-muted-foreground max-w-2xl mx-auto text-pretty">
              Our calculator uses real market data to give you accurate, location-specific estimates in just a few clicks.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="bg-card border-border">
              <CardContent className="pt-6">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <span className="text-primary font-bold text-lg">1</span>
                </div>
                <h3 className="font-semibold text-foreground text-lg mb-2">Enter Your Details</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Select your state, care type, and the hours per week you need. No personal information required.
                </p>
              </CardContent>
            </Card>
            <Card className="bg-card border-border">
              <CardContent className="pt-6">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <span className="text-primary font-bold text-lg">2</span>
                </div>
                <h3 className="font-semibold text-foreground text-lg mb-2">Get Your Estimate</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  See weekly, monthly, and annual costs with low, typical, and high ranges based on real market data.
                </p>
              </CardContent>
            </Card>
            <Card className="bg-card border-border">
              <CardContent className="pt-6">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <span className="text-primary font-bold text-lg">3</span>
                </div>
                <h3 className="font-semibold text-foreground text-lg mb-2">Plan with Confidence</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Understand what drives costs and use the information to make informed decisions for your family.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 md:py-24 bg-card/50 border-y border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground text-balance">
              Built for Clarity and Trust
            </h2>
            <p className="mt-4 text-muted-foreground max-w-2xl mx-auto text-pretty">
              We believe in transparent, honest information—no hidden agendas, no sales pitches.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="flex flex-col items-start gap-3 p-6 rounded-xl bg-background border border-border">
              <Shield className="w-8 h-8 text-primary" />
              <h3 className="font-semibold text-foreground">Transparent Data</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                See exactly how we calculate costs and what assumptions we make.
              </p>
            </div>
            <div className="flex flex-col items-start gap-3 p-6 rounded-xl bg-background border border-border">
              <TrendingUp className="w-8 h-8 text-primary" />
              <h3 className="font-semibold text-foreground">Real Market Rates</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Our data reflects actual costs from providers across the country.
              </p>
            </div>
            <div className="flex flex-col items-start gap-3 p-6 rounded-xl bg-background border border-border">
              <Clock className="w-8 h-8 text-primary" />
              <h3 className="font-semibold text-foreground">Updated Annually</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                We refresh our data each year to ensure accuracy and relevance.
              </p>
            </div>
            <div className="flex flex-col items-start gap-3 p-6 rounded-xl bg-background border border-border">
              <Heart className="w-8 h-8 text-primary" />
              <h3 className="font-semibold text-foreground">No Sales Pressure</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                This is not a marketplace. We're here to inform, not to sell.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-16 md:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground text-balance">
              Frequently Asked Questions
            </h2>
            <p className="mt-4 text-muted-foreground text-pretty">
              Common questions about home care costs and our calculator.
            </p>
          </div>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1" className="border-border">
              <AccordionTrigger className="text-left text-foreground hover:text-foreground">
                What is home care, and how is it different from nursing homes?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                Home care allows your loved one to receive assistance with daily activities while remaining in their own home. Unlike nursing homes, which provide 24/7 medical care in a facility, home care is flexible and can range from a few hours per week of companion care to full-time personal care assistance.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2" className="border-border">
              <AccordionTrigger className="text-left text-foreground hover:text-foreground">
                How accurate are these cost estimates?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                Our estimates are based on real market data from home care providers across all 50 states. We provide low, typical, and high ranges to give you a realistic picture. However, actual costs can vary based on specific provider rates, care complexity, and local market conditions.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3" className="border-border">
              <AccordionTrigger className="text-left text-foreground hover:text-foreground">
                {"What's the difference between companion care and personal care?"}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                Companion care includes non-medical assistance like meal preparation, light housekeeping, transportation, and companionship. Personal care (ADL assistance) includes hands-on help with activities of daily living such as bathing, dressing, toileting, and mobility—and typically costs more due to the higher level of training required.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4" className="border-border">
              <AccordionTrigger className="text-left text-foreground hover:text-foreground">
                Does Medicare or insurance cover home care?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                Medicare typically does not cover non-medical home care services. Some long-term care insurance policies may cover home care, and Medicaid may provide coverage in certain states for eligible individuals. We recommend consulting with a financial advisor or your insurance provider for specific coverage questions.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-5" className="border-border">
              <AccordionTrigger className="text-left text-foreground hover:text-foreground">
                Is this a quote for actual services?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                No. This calculator provides estimates for planning purposes only. We are not a home care provider or marketplace. For actual service quotes, you would need to contact home care agencies in your area directly.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-6" className="border-border">
              <AccordionTrigger className="text-left text-foreground hover:text-foreground">
                How often is your data updated?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                We update our cost data annually to reflect current market rates. Our most recent data update was in 2024. Home care costs can fluctuate based on labor markets, minimum wage changes, and local economic conditions.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-primary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground text-balance">
            Ready to Plan with Confidence?
          </h2>
          <p className="mt-4 text-primary-foreground/80 max-w-xl mx-auto text-pretty">
            Get a clear picture of home care costs in your state. Free, transparent, and no strings attached.
          </p>
          <Button 
            size="lg" 
            variant="secondary" 
            className="mt-8 text-base px-8 py-6" 
            asChild
          >
            <Link href="/calculator">
              Estimate Home Care Costs
            </Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border bg-card/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <Link href="/" className="flex items-center">
              <Image 
                src="/images/logo.png" 
                alt="CareCalc" 
                width={120} 
                height={34} 
                className="h-35 w-auto"
              />
            </Link>
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
              <a href="#" className="hover:text-foreground transition-colors">Terms</a>
              <a href="#" className="hover:text-foreground transition-colors">Contact</a>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-border">
            <p className="text-xs text-muted-foreground text-center leading-relaxed max-w-2xl mx-auto">
              <strong>Important:</strong> This calculator provides estimates for informational and planning purposes only. It is not medical advice, and the information provided should not be used as a substitute for professional medical guidance. Actual costs may vary. CareCalc is not a home care provider, marketplace, or quote engine.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
