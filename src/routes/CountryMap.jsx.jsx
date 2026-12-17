import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/CountryMap/jsx')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/CountryMap/jsx"!</div>
}
