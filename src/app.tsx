import { useState } from 'preact/hooks'
import preactLogo from './assets/preact.svg'
import viteLogo from '/vite.svg'

export function App() {
  const [count, setCount] = useState(0)

  return (
    <div class="max-w-5xl mx-auto p-8 text-center">
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} class="h-24 p-6 hover:drop-shadow-[0_0_2em_#646cffaa] transition-all" alt="Vite logo" />
        </a>
        <a href="https://preactjs.com" target="_blank">
          <img src={preactLogo} class="h-24 p-6 hover:drop-shadow-[0_0_2em_#673ab8aa] transition-all" alt="Preact logo" />
        </a>
      </div>
      <h1 class="text-5xl leading-tight">Vite + Preact</h1>
      <div class="p-8">
        <button 
          class="rounded-lg border border-transparent px-5 py-3 text-base font-medium bg-gray-800 hover:border-[#646cff] transition-colors cursor-pointer"
          onClick={() => setCount((count) => count + 1)}
        >
          count is {count}
        </button>
        <p>
          Edit <code>src/app.tsx</code> and save to test HMR
        </p>
      </div>
      <p>
        Check out{' '}
        <a
          href="https://preactjs.com/guide/v10/getting-started#create-a-vite-powered-preact-app"
          target="_blank"
        >
          create-preact
        </a>
        , the official Preact + Vite starter
      </p>
      <p class="text-gray-500">
        Click on the Vite and Preact logos to learn more
      </p>
    </div>
  )
}
