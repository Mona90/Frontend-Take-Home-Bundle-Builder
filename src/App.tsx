import { Builder } from "@/components/builder/Builder";
import { ReviewPanel } from "@/components/review/ReviewPanel";

export default function App() {
  return (
    <div className="min-h-full">
      <header className="border-b border-panel-border bg-white">
        <div className="mx-auto w-full max-w-6xl px-4 py-4">
          <h1 className="text-lg font-semibold text-ink">Let's get started!</h1>
          <p className="text-sm text-muted">Build the security system that fits your home.</p>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl px-4 py-6 lg:py-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_360px]">
          <Builder />
          <div className="self-start lg:sticky lg:top-6">
            <ReviewPanel />
          </div>
        </div>
      </main>
    </div>
  );
}
