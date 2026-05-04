import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Wand2 } from 'lucide-react'
import AgentWorking from '../components/AgentWorking'

interface HeroProps {
  onPromptSubmit: () => void
  isAgentWorking: boolean
}

export default function Hero({ onPromptSubmit, isAgentWorking }: HeroProps) {
  const [prompt, setPrompt] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!prompt.trim()) return
    onPromptSubmit()
  }

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-20 pb-16 overflow-hidden"
    >
      {/* Background gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-purple/20 rounded-full blur-3xl animate-pulse-glow" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-neon-blue/15 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: '1s' }} />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm text-gray-300 mb-6">
            <Wand2 className="w-4 h-4 text-neon-blue" />
            AI 에이전트가 당신의 아이디어를 현실로 만듭니다
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight leading-tight mb-6"
        >
          상상한 모든 것을{' '}
          <span className="text-gradient">코드 없이</span>
          <br />
          만들어보세요
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg sm:text-xl text-gray-400 mb-10 max-w-2xl mx-auto"
        >
          문법? 몰라도 돼요. 그냥 원하는 것을 말핸주세요.
          <br className="hidden sm:block" />
          Blueforge AI가 당신만의 웹앱, 게임, 도구를 뚝딱 만들어드립니다.
        </motion.p>

        <motion.form
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          onSubmit={handleSubmit}
          className="relative max-w-2xl mx-auto"
        >
          <div className="relative flex items-center">
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="예: 힙한 카페 소개 랜딩페이지를 만들어줘"
              className="w-full h-14 sm:h-16 pl-6 pr-36 rounded-2xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-neon-blue/50 focus:ring-2 focus:ring-neon-blue/20 transition-all text-base sm:text-lg"
            />
            <button
              type="submit"
              disabled={isAgentWorking}
              className="absolute right-2 h-10 sm:h-12 px-5 rounded-xl bg-gradient-to-r from-bf-500 to-bf-700 hover:from-bf-400 hover:to-bf-600 text-white font-semibold text-sm sm:text-base transition-all flex items-center gap-2 disabled:opacity-50"
            >
              {isAgentWorking ? '생성 중...' : '만들기'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </motion.form>

        {isAgentWorking && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-10"
          >
            <AgentWorking prompt={prompt} />
          </motion.div>
        )}

        {!isAgentWorking && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3 text-sm text-gray-500"
          >
            <span>추천:</span>
            {['개인 포트폴리오 사이트', '투두리스트 앱', '간단한 게임'].map((tag) => (
              <button
                key={tag}
                onClick={() => setPrompt(tag + '를 만들어줘')}
                className="px-3 py-1 rounded-full bg-white/5 hover:bg-white/10 border border-white/5 transition-colors"
              >
                {tag}
              </button>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  )
}