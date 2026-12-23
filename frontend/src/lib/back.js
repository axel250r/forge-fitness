// Android's back button. The native shell (MainActivity.java) asks window.vigorBack() what to do;
// anything but `true` sends the app to the background. Without this, back left the app from every
// screen: an open video, the Premium sheet, the middle of a workout.
//
// Order, as on any Android app: close what is on top, leave a detail page the way you came,
// go from any other tab to Home, and only leave the app from Home.
const DETAIL = ['/plan/r/', '/history', '/quick-sessions', '/settings']

export function backAction({ sheets, path, canGoBack }) {
  const top = sheets[sheets.length - 1]
  if (top) return top.locked ? 'stay' : 'close'   // locked: the sheet needs an answer first
  if (path === '/home' || path === '/') return 'exit'
  return canGoBack && DETAIL.some(d => path.startsWith(d)) ? 'back' : 'home'
}

export function installBack({ ui, nav }) {
  window.vigorBack = () => {
    const { sheets, closeSheet } = ui()
    const a = backAction({ sheets, path: location.hash.slice(1) || '/', canGoBack: (history.state?.idx || 0) > 0 })
    if (a === 'close') closeSheet(sheets[sheets.length - 1].id)
    else if (a === 'back') nav(-1)
    else if (a === 'home') nav('/home')
    return a !== 'exit'
  }
}
