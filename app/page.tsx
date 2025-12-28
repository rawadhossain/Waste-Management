import Link from "next/link"
import { Trash2, BarChart3, Route, MapPin, Shield, TrendingUp, Clock, CheckCircle2, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <nav className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center">
                <Trash2 className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-semibold text-foreground">WasteFlow</span>
            </div>
            <div className="hidden md:flex items-center gap-6">
              <Link
                href="/dashboard"
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                Dashboard
              </Link>
              <Link
                href="/analytics"
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                Analytics
              </Link>
              <Link
                href="/admin"
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                Admin
              </Link>
              <Link href="/login">
                <Button variant="outline" size="sm">
                  Log in
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <section className="py-20 sm:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-8">
              <CheckCircle2 className="h-4 w-4" />
              Real-time waste management platform
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground tracking-tight text-balance mb-6">
              Smart waste collection for modern cities
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground text-balance mb-10">
              Monitor bin capacity in real-time, optimize collection routes, and reduce operational costs with
              intelligent waste management.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/dashboard">
                <Button size="lg" className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground">
                  View Live Dashboard
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/analytics">
                <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent">
                  Explore Analytics
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 border-y border-border bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-foreground mb-2">240+</div>
              <div className="text-sm text-muted-foreground">Active Bins</div>
            </div>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-foreground mb-2">92%</div>
              <div className="text-sm text-muted-foreground">Collection Efficiency</div>
            </div>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-foreground mb-2">45%</div>
              <div className="text-sm text-muted-foreground">Cost Reduction</div>
            </div>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-foreground mb-2">24/7</div>
              <div className="text-sm text-muted-foreground">Real-time Monitoring</div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Everything you need to manage waste efficiently
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive tools for municipalities, administrators, and collection teams
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            <Link href="/dashboard" className="group">
              <Card className="h-full border-2 hover:border-primary transition-all duration-300 hover:shadow-lg">
                <CardContent className="p-6">
                  <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">Public Dashboard</h3>
                  <p className="text-muted-foreground mb-4">
                    Real-time bin status, interactive maps, and collection schedules for public transparency
                  </p>
                  <div className="flex items-center text-primary font-medium group-hover:gap-2 transition-all">
                    Explore dashboard
                    <ArrowRight className="ml-1 h-4 w-4" />
                  </div>
                </CardContent>
              </Card>
            </Link>

            <Link href="/admin" className="group">
              <Card className="h-full border-2 hover:border-primary transition-all duration-300 hover:shadow-lg">
                <CardContent className="p-6">
                  <div className="h-12 w-12 bg-chart-4/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-chart-4/20 transition-colors">
                    <Shield className="h-6 w-6 text-chart-4" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">Admin Control</h3>
                  <p className="text-muted-foreground mb-4">
                    Manage bins, create optimized routes, and track all system activities with comprehensive logs
                  </p>
                  <div className="flex items-center text-primary font-medium group-hover:gap-2 transition-all">
                    Admin panel
                    <ArrowRight className="ml-1 h-4 w-4" />
                  </div>
                </CardContent>
              </Card>
            </Link>

            <Link href="/driver" className="group">
              <Card className="h-full border-2 hover:border-primary transition-all duration-300 hover:shadow-lg">
                <CardContent className="p-6">
                  <div className="h-12 w-12 bg-chart-3/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-chart-3/20 transition-colors">
                    <Route className="h-6 w-6 text-chart-3" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">Driver Routes</h3>
                  <p className="text-muted-foreground mb-4">
                    Step-by-step navigation, route claiming, and real-time progress tracking for collection teams
                  </p>
                  <div className="flex items-center text-primary font-medium group-hover:gap-2 transition-all">
                    View routes
                    <ArrowRight className="ml-1 h-4 w-4" />
                  </div>
                </CardContent>
              </Card>
            </Link>

            <Card className="border-2">
              <CardContent className="p-6">
                <div className="h-12 w-12 bg-chart-2/10 rounded-lg flex items-center justify-center mb-4">
                  <BarChart3 className="h-6 w-6 text-chart-2" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">Advanced Analytics</h3>
                <p className="text-muted-foreground">
                  Performance metrics, collection trends, and operational insights with interactive charts
                </p>
              </CardContent>
            </Card>

            <Card className="border-2">
              <CardContent className="p-6">
                <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <TrendingUp className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">Route Optimization</h3>
                <p className="text-muted-foreground">
                  AI-powered route planning to minimize travel time and maximize collection efficiency
                </p>
              </CardContent>
            </Card>

            <Card className="border-2">
              <CardContent className="p-6">
                <div className="h-12 w-12 bg-chart-5/10 rounded-lg flex items-center justify-center mb-4">
                  <Clock className="h-6 w-6 text-chart-5" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">Predictive Alerts</h3>
                <p className="text-muted-foreground">
                  Smart notifications when bins reach capacity thresholds or require immediate attention
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20 bg-foreground text-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Ready to optimize your waste management?</h2>
            <p className="text-lg text-background/80 mb-8">
              Explore the demo with full access to all features. No sign-up required.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/dashboard">
                <Button size="lg" variant="secondary" className="w-full sm:w-auto">
                  Try Live Demo
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/analytics">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto bg-transparent text-background border-background/20 hover:bg-background/10"
                >
                  View Analytics
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-border py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center">
                  <Trash2 className="h-5 w-5 text-primary-foreground" />
                </div>
                <span className="text-lg font-semibold">WasteFlow</span>
              </div>
              <p className="text-sm text-muted-foreground">Smart waste management for modern cities</p>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Platform</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/dashboard" className="hover:text-foreground transition-colors">
                    Dashboard
                  </Link>
                </li>
                <li>
                  <Link href="/analytics" className="hover:text-foreground transition-colors">
                    Analytics
                  </Link>
                </li>
                <li>
                  <Link href="/admin" className="hover:text-foreground transition-colors">
                    Admin
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Access</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/driver" className="hover:text-foreground transition-colors">
                    Driver Portal
                  </Link>
                </li>
                <li>
                  <Link href="/login" className="hover:text-foreground transition-colors">
                    Login
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Demo Credentials</h4>
              <div className="text-xs text-muted-foreground space-y-1">
                <p className="font-mono">admin@wastemanagement.com</p>
                <p className="font-mono">driver@wastemanagement.com</p>
                <p className="font-mono">Password: demo123</p>
              </div>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>Demo mode enabled. All data is simulated for demonstration purposes.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
