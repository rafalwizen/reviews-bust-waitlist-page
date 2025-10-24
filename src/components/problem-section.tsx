import { Card, CardContent } from "@/components/ui/card"
import { Star, TrendingUp, MessageSquare } from "lucide-react"

export function ProblemSection() {
    return (
        <section className="px-4 py-16 md:py-24 bg-secondary/30">
            <div className="container mx-auto max-w-5xl">
                <div className="text-center space-y-6 mb-12 animate-in fade-in slide-in-from-bottom-4 duration-1000">
                    <h2 className="text-3xl md:text-4xl font-bold text-balance">Dlaczego opinie Google są tak ważne?</h2>
                    <p className="text-lg text-muted-foreground text-balance max-w-2xl mx-auto leading-relaxed">
                        W dzisiejszym świecie cyfrowym opinie klientów decydują o sukcesie lokalnych firm
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
                    <Card className="border-2 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-100">
                        <CardContent className="pt-8 pb-8 space-y-4">
                            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                                <Star className="h-6 w-6 text-primary" />
                            </div>
                            <h3 className="text-xl font-semibold">Budowanie zaufania</h3>
                            <p className="text-muted-foreground leading-relaxed">
                                88% konsumentów ufa opiniom online tak samo jak rekomendacjom znajomych
                            </p>
                        </CardContent>
                    </Card>

                    <Card className="border-2 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-200">
                        <CardContent className="pt-8 pb-8 space-y-4">
                            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                                <TrendingUp className="h-6 w-6 text-primary" />
                            </div>
                            <h3 className="text-xl font-semibold">Lepsze pozycje w Google</h3>
                            <p className="text-muted-foreground leading-relaxed">
                                Więcej opinii = wyższa pozycja w wynikach wyszukiwania lokalnego
                            </p>
                        </CardContent>
                    </Card>

                    <Card className="border-2 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-300">
                        <CardContent className="pt-8 pb-8 space-y-4">
                            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                                <MessageSquare className="h-6 w-6 text-primary" />
                            </div>
                            <h3 className="text-xl font-semibold">Większa wiarygodność</h3>
                            <p className="text-muted-foreground leading-relaxed">
                                Firmy z licznymi opiniami są postrzegane jako bardziej profesjonalne
                            </p>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </section>
    )
}
