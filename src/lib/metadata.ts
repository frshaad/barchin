import type { Metadata } from 'next'

type PageMetadataOptions = Omit<Metadata, 'title'>

export function createPageMetadata(title: string, options: PageMetadataOptions = {}): Metadata {
  return {
    ...options,
    title,
  }
}
