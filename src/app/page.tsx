import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-950 dark:via-blue-950 dark:to-indigo-950 p-4">
      <Card className="max-w-md w-full shadow-2xl border-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm">
        <CardHeader className="text-center pb-2">
          <Badge className="mb-4 self-center bg-gradient-to-r from-blue-500 to-indigo-500 text-white px-4 py-1 text-xs uppercase tracking-wider">
            Bem-vindo
          </Badge>
          <CardTitle className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 bg-clip-text text-transparent">
            Hello World
          </CardTitle>
          <CardDescription className="text-base mt-2 text-slate-600 dark:text-slate-400">
            Seu projeto Next.js com shadcn/ui está pronto!
          </CardDescription>
        </CardHeader>
        <CardContent className="text-center space-y-4">
          <div className="h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent dark:via-slate-700" />
          <div className="flex justify-center gap-2 text-sm text-slate-500 dark:text-slate-400">
            <Badge variant="secondary" className="text-xs">
              Next.js 16
            </Badge>
            <Badge variant="secondary" className="text-xs">
              Tailwind v4
            </Badge>
            <Badge variant="secondary" className="text-xs">
              shadcn/ui
            </Badge>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400 italic">
            Feito com carinho e deployed na Vercel 🚀
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
