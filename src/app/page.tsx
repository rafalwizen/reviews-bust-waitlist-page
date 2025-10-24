"use client"

import { HeroSection } from "@/components/hero-section"
import { ProblemSection } from "@/components/problem-section"
import { SolutionSection } from "@/components/solution-section"
import { CtaSection } from "@/components/cta-section"
import { Footer } from "@/components/footer"

export default function HomePage() {
    return (
        <div className="min-h-screen">
            <HeroSection />
            <ProblemSection />
            <SolutionSection />
            <CtaSection />
            <Footer />
        </div>
    )
}
