'use client'

import { useEffect } from 'react'
import { captureVisitSource } from '@/lib/visitSource'

// Records how the visitor arrived (see lib/visitSource.ts). Renders nothing.
export default function VisitSource() {
  useEffect(() => { captureVisitSource() }, [])
  return null
}
