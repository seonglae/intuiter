import { useState, useEffect, useRef } from 'react'
import { invoke } from '@tauri-apps/api/core'
import { open } from '@tauri-apps/plugin-shell'
import { exit } from '@tauri-apps/plugin-process'
import DancingButton from 'dancing-button'
import { groups, main, modLabel, type Shortcut } from './shortcuts'

const tabs = ['Home', 'Shortcut', 'Document']

const KBD = 'inline-flex min-w-[1.6rem] justify-center px-1.5 py-0.5 rounded border border-zinc-600 bg-zinc-800 font-mono text-xs text-zinc-100'

function Keys({ s }: { s: Shortcut }) {
  return (
    <span className="flex items-center gap-1 whitespace-nowrap">
      {s.mods.map(m => <kbd key={m} className={KBD}>{modLabel(m)}</kbd>)}
      <span className="text-zinc-500">+</span>
      {s.keys.split(' ').map(k => <kbd key={k} className={KBD}>{k}</kbd>)}
    </span>
  )
}

const idOf = (s: Shortcut) => s.mods.join('+') + ' ' + s.keys

export default function App() {
  const [activeTab, setActiveTab] = useState(0)
  const [loading, setLoading] = useState(false)
  const buttonRef = useRef<SVGSVGElement>(null)

  useEffect(() => {
    if (buttonRef.current) {
      new DancingButton(buttonRef.current)
    }
  }, [])

  async function handleStart() {
    setLoading(true)
    try {
      await invoke('spawn_input')
    } catch (e) {
      console.error(e)
    }
    setLoading(false)
  }

  async function handleGithub() {
    await open('https://github.com/seonglae/intuiter')
  }

  async function handleExit() {
    await exit(0)
  }

  return (
    <div className="fixed inset-0 flex flex-col bg-[#121314] text-white rounded-3xl overflow-hidden">
      {/* Header */}
      <header className="flex items-center px-4 py-3 bg-[#1a1b1c] rounded-t-xl" style={{ WebkitAppRegion: 'drag' } as React.CSSProperties}>
        <h1 className="text-lg uppercase tracking-wide mr-4">
          <span className="font-bold">Intuit</span>
          <span className="font-light">Manager</span>
        </h1>

        <nav className="flex-1 flex justify-center gap-1" style={{ WebkitAppRegion: 'no-drag' } as React.CSSProperties}>
          {tabs.map((tab, i) => (
            <button
              key={tab}
              onClick={() => setActiveTab(i)}
              className={`px-4 py-2 text-sm transition-colors ${
                activeTab === i
                  ? 'text-white border-b-2 border-white'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </nav>

        <div className="flex gap-2" style={{ WebkitAppRegion: 'no-drag' } as React.CSSProperties}>
          <button onClick={handleGithub} className="px-3 py-1 text-sm hover:text-zinc-300">
            Github
          </button>
          <button onClick={handleExit} className="px-3 py-1 text-sm hover:text-zinc-300">
            Exit
          </button>
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 flex items-center justify-center overflow-y-auto">
        {activeTab === 0 && (
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-6">Intuiter</h1>
            <svg ref={buttonRef} onClick={handleStart} className="w-[200px] h-[60px] cursor-pointer mx-auto" />
            <section className="mx-auto mt-10 max-w-4xl text-left">
              <div className="flex items-baseline justify-between mb-3">
                <h2 className="text-sm text-zinc-400">Main shortcuts</h2>
                <button onClick={() => setActiveTab(1)} className="text-sm text-zinc-400 hover:text-white">
                  All shortcuts
                </button>
              </div>
              <ul className="grid grid-cols-2 gap-x-12 gap-y-2">
                {main.map(s => (
                  <li key={idOf(s)} className="grid grid-cols-[11rem_1fr] items-center gap-3">
                    <Keys s={s} />
                    <span className="text-sm text-zinc-300">{s.action}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        )}

        {activeTab === 1 && (
          <div className="self-start w-full max-w-3xl px-8 py-6 space-y-6">
            {groups.map(g => (
              <section key={g.name}>
                <h2 className="mb-2 text-sm text-zinc-400">
                  {g.name}
                  {g.note && <span className="ml-3 text-zinc-500">{g.note}</span>}
                </h2>
                <table className="w-full text-left">
                  <tbody>
                    {g.items.map(s => (
                      <tr key={idOf(s)}>
                        <td className="w-64 py-1 pr-6"><Keys s={s} /></td>
                        <td className="py-1 text-sm text-zinc-300">{s.action}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </section>
            ))}
          </div>
        )}

        {activeTab === 2 && (
          <iframe
            src="https://intuiter.vercel.app/en/usages/text.html"
            className="w-full h-full border-none"
          />
        )}
      </main>

      {/* Loading overlay */}
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/50">
          <div className="w-12 h-12 border-4 border-white border-t-transparent rounded-full animate-spin" />
        </div>
      )}
    </div>
  )
}
