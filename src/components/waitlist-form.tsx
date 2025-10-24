"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { CheckCircle2, Mail } from "lucide-react"

interface WaitlistFormProps {
    variant?: "default" | "secondary"
    showIcon?: boolean
}

export function WaitlistForm({ variant = "default", showIcon = true }: WaitlistFormProps) {
    const [email, setEmail] = useState("")
    const [isSubmitted, setIsSubmitted] = useState(false)

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        console.log("Waitlist email submitted:", email)
        setIsSubmitted(true)
        setTimeout(() => {
            setIsSubmitted(false)
            setEmail("")
        }, 3000)
    }

    return (
        <form onSubmit={handleSubmit} className="w-full max-w-md mx-auto space-y-4">
            <div className="flex flex-col sm:flex-row gap-3">
                <Input
                    type="email"
                    placeholder="Twój adres email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className={`flex-1 h-12 text-base ${variant === "secondary" ? "bg-primary-foreground text-foreground" : ""}`}
                    disabled={isSubmitted}
                />
                <Button
                    type="submit"
                    size="lg"
                    variant={variant === "secondary" ? "secondary" : "default"}
                    className="h-12 px-8 font-semibold"
                    disabled={isSubmitted}
                >
                    {isSubmitted ? (
                        <>
                            <CheckCircle2 className="mr-2 h-5 w-5" />
                            Zapisano!
                        </>
                    ) : (
                        <>
                            {showIcon && variant === "default" && <Mail className="mr-2 h-5 w-5" />}
                            {variant === "default" ? "Dołącz do listy" : "Zapisz się"}
                        </>
                    )}
                </Button>
            </div>
            {variant === "default" && (
                <p className="text-sm text-muted-foreground">Powiadomimy Cię, gdy aplikacja będzie gotowa</p>
            )}
        </form>
    )
}
