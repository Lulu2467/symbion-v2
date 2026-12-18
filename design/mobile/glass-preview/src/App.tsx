import { useState, type ReactNode } from 'react'
import { GlassButton, GlassCard, GlassTabs } from '@/components/liquid-glass'

const tools = ['Doc', 'Deck', 'Numbers', 'SymTex', 'Code'] as const
type Tool = (typeof tools)[number]

const lines: Record<Tool, string> = {
  Doc: 'What do you want to write?',
  Deck: 'What do you want to present?',
  Numbers: 'What do you want to calculate?',
  SymTex: 'What do you want to typeset?',
  Code: 'What do you want to build?',
}

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>
  )
}

function MenuIcon() {
  return (
    <Icon>
      <path d="M5 7.5h14M5 12h14M5 16.5h14" />
      <circle cx="17.5" cy="7.5" r="2.2" fill="#3c7a94" stroke="none" />
    </Icon>
  )
}

function BellIcon() {
  return (
    <Icon>
      <path d="M6.5 16.5h11l-1.2-2.2V11a4.3 4.3 0 0 0-8.6 0v3.3L6.5 16.5z" />
      <path d="M10 16.5a2 2 0 0 0 4 0" />
    </Icon>
  )
}

function HomeIcon() {
  return (
    <Icon>
      <path d="M4 11.2 12 4l8 7.2V20a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z" />
      <path d="M9 21v-6h6v6" />
    </Icon>
  )
}

function ChatsIcon() {
  return (
    <Icon>
      <path d="M6 17.5 4.5 20.5c1.2-.2 2.4-1 3.2-1.6A8 8 0 1 0 6 17.5z" />
      <path d="M8 10h6M8 13h4" />
    </Icon>
  )
}

function MeIcon() {
  return (
    <Icon>
      <circle cx="12" cy="8" r="3" />
      <path d="M6 19c.6-2.6 2.8-4 6-4s5.4 1.4 6 4" />
    </Icon>
  )
}

function PlusIcon() {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" fill="none" aria-hidden="true">
      <path d="M8 3.25v9.5M3.25 8h9.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  )
}

function MicIcon() {
  return (
    <svg viewBox="0 0 1024 1024" width="22" height="22" aria-hidden="true">
      <path d="M674.8 77.1A46 46 0 0 0 608.6 77.1a46 46 0 0 0 0 63 520.6 520.6 0 0 1 0 735.5 47.3 47.3 0 0 0 0 66.8 47.3 47.3 0 0 0 66.8 0A614.5 614.5 0 0 0 674.8 77.1z" fill="currentColor" />
      <path d="M467.5 242.9a47.3 47.3 0 0 0-63 0 46.6 46.6 0 0 0 0 63 299.4 299.4 0 0 1 0 422.3 47.3 47.3 0 0 0 0 63 46.6 46.6 0 0 0 63 0 393.9 393.9 0 0 0 0-548.3zM190.1 457.8a78.2 78.2 0 0 0 0 110.9 78.8 78.8 0 1 0 0-110.9z" fill="currentColor" />
    </svg>
  )
}

function KeysIcon() {
  return (
    <svg viewBox="0 0 1024 1024" width="22" height="22" aria-hidden="true">
      <path d="M512 64A448 448 0 1 0 960 512 448.5 448.5 0 0 0 512 64zm0 832a384 384 0 1 1 384-384 384.5 384.5 0 0 1-384 384z" fill="currentColor" />
      <path d="M320 400m-48 0a48 48 0 1 0 96 0 48 48 0 1 0-96 0z" fill="currentColor" />
      <path d="M448 448A48 48 0 1 0 400 400a48 48 0 0 0 48 48zm128-96a48 48 0 1 0 48 48 48 48 0 0 0-48-48zm128 0a48 48 0 1 0 48 48 48 48 0 0 0-48-48z" fill="currentColor" />
      <path d="M320 528m-48 0a48 48 0 1 0 96 0 48 48 0 1 0-96 0z" fill="currentColor" />
      <path d="M448 576a48 48 0 1 0-48-48 48 48 0 0 0 48 48zm128 64H448a48 48 0 0 0 0 96h128a48 48 0 1 0 0-96zm0-160a48 48 0 1 0 48 48 48 48 0 0 0-48-48zm128 0a48 48 0 1 0 48 48 48 48 0 0 0-48-48z" fill="currentColor" />
    </svg>
  )
}

export default function App() {
  const [tab, setTab] = useState<'home' | 'chats' | 'me'>('home')
  const [tool, setTool] = useState<Tool | null>(null)
  const [voice, setVoice] = useState(false)

  const ask = voice ? 'Hold to talk' : tool ? lines[tool] : 'Ask Citta'
  const greet = tool ? lines[tool] : 'What do you want to work on?'

  return (
    <main className="grid min-h-dvh place-items-center p-8">
      <div>
        <p className="mb-2.5 text-[13px] font-semibold text-[#3a3f45]">Home · liquid glass</p>
        <section className="relative h-[844px] w-[390px] overflow-hidden rounded-[28px] bg-[linear-gradient(180deg,#d5eaf3_0%,#eef6f9_200px,#fff_380px)] shadow-[0_18px_50px_rgba(24,36,48,0.16)]">
          <div className="flex h-[54px] items-end justify-between px-6 pb-2 text-[15px] font-semibold tracking-[-0.02em]">
            <span>9:41</span>
            <span className="text-[12px] font-medium tracking-normal text-black/70">LTE</span>
          </div>

          <div className="flex items-center gap-2 px-5">
            <GlassButton size="md" aria-label="Menu" icon={<MenuIcon />} className="w-10 !px-0" />
            <GlassButton size="md">Citta</GlassButton>
            <GlassButton size="md" aria-label="Notifications" icon={<BellIcon />} className="ml-auto w-10 !px-0" />
          </div>

          <div className="flex h-[620px] flex-col justify-center px-5 pb-[72px]">
            <div className="mb-7 px-[18px] text-center">
              <h1 className="text-[26px] leading-8 font-semibold tracking-[-0.03em]">Good afternoon, Lulu</h1>
              <p className="mt-2 text-[16px] leading-6 text-[#656d76]">{greet}</p>
            </div>

            {tool === null && (
              <div className="mb-2.5 flex gap-2 overflow-x-auto [mask-image:linear-gradient(to_right,#000_0,#000_calc(100%-44px),transparent_100%)] [scrollbar-width:none]">
                {tools.map((name) => (
                  <GlassButton key={name} size="sm" className="shrink-0" onClick={() => setTool(name)}>
                    {name}
                  </GlassButton>
                ))}
              </div>
            )}

            <GlassCard className="w-full p-3">
              {tool !== null && (
                <div className="mb-3 flex items-center gap-2 px-1 text-[16px] text-[#2c2c2c]">
                  <span>{tool}</span>
                  <button
                    type="button"
                    aria-label="Close"
                    className="ml-auto grid size-7 place-items-center text-[#6a6a6a]"
                    onClick={() => setTool(null)}
                  >
                    ×
                  </button>
                </div>
              )}
              <div className={`flex items-center gap-2 ${voice ? 'justify-center' : ''}`}>
                {!voice && (
                  <button type="button" aria-label="Attach" className="grid size-9 shrink-0 place-items-center rounded-full bg-[#f3f4f6] text-[#1a1d21]">
                    <PlusIcon />
                  </button>
                )}
                <span className={`min-w-0 flex-1 text-[16px] ${voice ? 'text-center font-medium text-[#1a1d21]' : 'text-[#8d8d8d]'}`}>{ask}</span>
                <button
                  type="button"
                  aria-label={voice ? 'Keyboard' : 'Voice'}
                  aria-pressed={voice}
                  className="grid size-9 shrink-0 place-items-center text-[#1a1a1a]"
                  onClick={() => setVoice((on) => !on)}
                >
                  {voice ? <KeysIcon /> : <MicIcon />}
                </button>
              </div>
            </GlassCard>
          </div>

          <div className="absolute bottom-[22px] left-0 right-0 flex justify-center">
            <GlassTabs
              aria-label="Primary"
              size="lg"
              value={tab}
              onValueChange={setTab}
              highlightClassName="bg-[#e7e7e7]"
              className="w-[240px] justify-around"
              options={[
                { value: 'home', label: '', icon: <HomeIcon />, 'aria-label': 'Home' },
                { value: 'chats', label: '', icon: <ChatsIcon />, 'aria-label': 'Chats' },
                { value: 'me', label: '', icon: <MeIcon />, 'aria-label': 'Me' },
              ]}
            />
          </div>
        </section>
      </div>
    </main>
  )
}
