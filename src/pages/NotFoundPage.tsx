import type { FunctionComponent } from "react"

export const NotFoundPage: FunctionComponent = () => {

  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-background text-foreground p-4">
      <h1 className="text-4xl font-bold mb-4">404 - Page Not Found</h1>
    </main>
  )
}