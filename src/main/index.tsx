
  import React, { useEffect, useState } from 'react'

  import Home from '../Hero'
  import About from '../About'
  import Services from '../services'
  import Destinations from '../destinations'
  import Packages from '../TravelPackages'
  import Contact from '../Contact'

  import type { PageKey, Prefill } from '../shared/fashi/data'

  interface FashiTravelsProps {
    start?: string
  }

  export const viewport = 'web'

  export default function FashiTravels({ start }: FashiTravelsProps) {
    const [page, setPage] = useState<PageKey>(
      () => (start as PageKey) || 'home'
    )

    const [prefill, setPrefill] = useState<Prefill | undefined>(undefined)

    useEffect(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }, [page, prefill])

    const navigate = (next: PageKey, p?: Prefill) => {
      setPrefill(p)
      setPage(next)
    }

    switch (page) {
      case 'about':
        return <About onNavigate={navigate} />

      case 'services':
        return (
          <Services
            onNavigate={navigate}
            focusService={prefill?.service}
          />
        )

      case 'destinations':
        return <Destinations onNavigate={navigate} />

      case 'packages':
        return <Packages onNavigate={navigate} />

      case 'contact':
        return (
          <Contact
            onNavigate={navigate}
            service={prefill?.service}
            destination={prefill?.destination}
            message={prefill?.message}
          />
        )

      case 'home':
      default:
        return <Home onNavigate={navigate} />
    }
  }
