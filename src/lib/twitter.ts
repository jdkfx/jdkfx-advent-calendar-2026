interface TwitterWidgets {
  load(element: HTMLElement): Promise<unknown>
}

let loading: Promise<TwitterWidgets> | undefined

export function loadTwitterWidgets(): Promise<TwitterWidgets> {
  if (loading) return loading

  loading = new Promise<TwitterWidgets>((resolve, reject) => {
    const script = document.createElement('script')
    script.src = 'https://platform.twitter.com/widgets.js'
    script.async = true
    script.onload = () => {
      const twitter = (window as Window & { twttr?: { widgets?: TwitterWidgets } }).twttr
      if (twitter?.widgets) resolve(twitter.widgets)
      else reject(new Error('X widgets are unavailable'))
    }
    script.onerror = () => {
      script.remove()
      reject(new Error('Failed to load X widgets'))
    }
    document.head.append(script)
  }).catch((error: unknown) => {
    loading = undefined
    throw error
  })

  return loading
}
