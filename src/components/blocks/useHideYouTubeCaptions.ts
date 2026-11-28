import { useEffect, type RefObject } from 'react'

const YT_ORIGIN = 'https://www.youtube.com'
const HELLO_MS = 500
const HIDE_MS = 1000

// YouTube ignores commands until it answers "listening". Once it has, we keep
// switching captions off: they come back on by themselves at the loop to 0:00.
export function useHideYouTubeCaptions(frameRef: RefObject<HTMLIFrameElement | null>) {
  useEffect(() => {
    const frame = frameRef.current
    if (!frame) return

    const send = (message: object) => frame.contentWindow?.postMessage(JSON.stringify(message), YT_ORIGIN)
    const hide = () => send({ event: 'command', func: 'unloadModule', args: ['captions'] })
    const hello = window.setInterval(() => send({ event: 'listening' }), HELLO_MS)
    let hider: number | undefined

    const onMessage = (event: MessageEvent) => {
      if (event.source !== frame.contentWindow || hider !== undefined) return
      window.clearInterval(hello)
      hide()
      hider = window.setInterval(hide, HIDE_MS)
    }

    window.addEventListener('message', onMessage)
    return () => {
      window.clearInterval(hello)
      window.clearInterval(hider)
      window.removeEventListener('message', onMessage)
    }
  }, [frameRef])
}
