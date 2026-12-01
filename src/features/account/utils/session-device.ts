import { UAParser } from 'ua-parser-js'

export type DeviceType =
  | 'Desktop'
  | 'Mobile'
  | 'Tablet'
  | 'TV'
  | 'Wearable'
  | 'Embedded'
  | 'Unknown'

type SessionDeviceInfo = {
  browser: string
  os: string
  device: DeviceType
}

export function parseSessionDevice(userAgent?: string | null): SessionDeviceInfo {
  if (!userAgent) {
    return {
      browser: 'Unknown browser',
      os: 'Unknown OS',
      device: 'Unknown',
    }
  }

  const parser = new UAParser(userAgent)
  const browser = parser.getBrowser()
  const os = parser.getOS()
  const deviceType = parser.getDevice().type

  const device: DeviceType =
    deviceType === 'mobile'
      ? 'Mobile'
      : deviceType === 'tablet'
        ? 'Tablet'
        : deviceType === 'smarttv'
          ? 'TV'
          : deviceType === 'wearable'
            ? 'Wearable'
            : deviceType === 'embedded'
              ? 'Embedded'
              : 'Desktop'

  return {
    browser: [browser.name, browser.major].filter(Boolean).join(' ') || 'Unknown browser',
    os: os.name?.toLowerCase().includes('mac')
      ? 'macOS'
      : [os.name, os.version].filter(Boolean).join(' ') || 'Unknown OS',
    device,
  }
}
