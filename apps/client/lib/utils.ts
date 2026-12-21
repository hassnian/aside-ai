export function debounce<This, Args extends unknown[]>(func: (this: This, ...args: Args) => void, timeout: number) {
  let timeoutId: ReturnType<typeof setTimeout> | undefined = undefined

  return function (this: This, ...args: Args) {
    clearTimeout(timeoutId)

    timeoutId = setTimeout(() => {
      func.apply(this, args)
    }, timeout)
  }
}
