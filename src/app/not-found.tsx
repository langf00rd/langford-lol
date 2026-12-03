import { PillLink } from '@/components/ui/pill-link'

export default function NotFound() {
  return (
    <div className="flex flex-col items-center px-6 py-32 text-center">
      <p className="text-[13px] text-muted">404</p>
      <h1 className="mt-4 text-[34px] leading-[1.2] tracking-heading">
        page not found
      </h1>
      <div className="mt-8">
        <PillLink href="/">back home</PillLink>
      </div>
    </div>
  )
}
