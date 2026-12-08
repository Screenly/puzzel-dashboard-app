import './style.css'
import '@screenly/edge-apps/components'
import {
  getSettingWithDefault,
  setupErrorHandling,
  setupSentry,
  setupTheme,
  signalReady,
} from '@screenly/edge-apps'
import { getLocale } from '@screenly/edge-apps/utils'
import { refresh } from './dashboard'
import { DEFAULT_REFRESH_INTERVAL_SECONDS } from './constants'

document.addEventListener('DOMContentLoaded', async () => {
  setupSentry('puzzel-dashboard-app')
  setupErrorHandling()
  setupTheme()

  const refreshInterval = getSettingWithDefault<number>(
    'refresh_interval',
    DEFAULT_REFRESH_INTERVAL_SECONDS,
  )
  const locale = await getLocale()

  await refresh(locale)
  signalReady()

  setInterval(() => refresh(locale), refreshInterval * 1000)
})
