import { HoleBackground } from "@workspace/ui/components/animate-ui/components/backgrounds/hole";

export function App() {
  return (
    <>
      <HoleBackground className="w-dvw h-dvh" />

      <section className="flex flex-col items-center justify-center gap-2 fixed inset-10 z-10">
        <p className="mt-4 text-lg text-center text-neutral-800">
          What can i do for you?
        </p>

        <h1 className="text-4xl font-bold text-center">
          You are in Mirza's ecosystem
        </h1>

        <a href="https://mhmirzaei.ir" className="text-blue-500 underline mt-10">
          Visit my website
        </a>
      </section>
    </>
  )
}
