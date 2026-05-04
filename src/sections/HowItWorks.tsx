import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { PenTool, Cpu, Rocket } from 'lucide-react'

const steps = [
  {
    number: '01',
    title: '프롬프트 입력',
    desc: '원하는 것을 평범한 말로 설명핸주세요. "힙한 카페 사이트 만들어줘" 정도면 충분합니다.',
    icon: PenTool,
    color: 'text-neon-blue',
    bg: 'bg-neon-blue/10',
  },
  {
    number: '02',
    title: 'AI가 작업 시작',
    desc: 'AI 에이전트가 설계도를 그리고, 코드를 짜고, 디자인을 입힙니다. 망치질 소리 들려요! 🔨',
    icon: Cpu,
    color: 'text-neon-purple',
    bg: 'bg-neon-purple/10',
  },
  {
    number: '03',
    title: '완성 & 배포',
    desc: '몇 분이면 끝! 완성된 결과를 바로 미리보고, 원하면 수정 요청도 할 수 있어요.',
    icon: Rocket,
    color: 'text-green-400',
    bg: 'bg-green-400/10',
  },
]

export default function HowItWorks() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="how-it-works" className="py-24 sm:py-32 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            <span className="text-gradient">3단계</span>면 끝나요
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            복잡한 설정은 NO. 입력하고 기다리면 AI가 알아서 다 해드립니다.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connecting line for desktop */}
          <div className="hidden md:block absolute top-16 left-[16%] right-[16%] h-px bg-gradient-to-r from-neon-blue/50 via-neon-purple/50 to-green-400/50" />

          {steps.map((step, i) => {
            const Icon = step.icon
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.2 }}
                className="relative text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl border border-white/10 mb-6 relative z-10 bg-bf-950">
                  <div className={`w-12 h-12 rounded-xl ${step.bg} flex items-center justify-center`}>
                    <Icon className={`w-6 h-6 ${step.color}`} />
                  </div>
                </div>
                <span className="text-xs font-bold text-gray-500 tracking-widest mb-2 block">
                  STEP {step.number}
                </span>
                <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{step.desc}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}