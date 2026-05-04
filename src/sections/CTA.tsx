import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'

export default function CTA() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="cta" className="py-24 sm:py-32 px-6">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        className="max-w-4xl mx-auto relative"
      >
        <div className="glass rounded-3xl p-10 sm:p-16 text-center overflow-hidden relative">
          {/* Glow effects */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-neon-blue/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-48 h-48 bg-neon-purple/10 rounded-full blur-3xl" />

          <div className="relative z-10">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-neon-blue to-bf-500 mb-6">
              <Sparkles className="w-7 h-7 text-white" />
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              지금 바로 <span className="text-gradient">묣코딩</span>을 시작핸보세요
            </h2>
            <p className="text-gray-400 mb-8 max-w-lg mx-auto">
              회원가입도 복잡한 설정도 필요 없습니다.
              <br />
              프롬프트 하나로 당신만의 프로젝트를 만들어보세요.
            </p>

            <a
              href="#hero"
              className="inline-flex items-center gap-2 h-12 px-8 rounded-xl bg-gradient-to-r from-bf-500 to-bf-700 hover:from-bf-400 hover:to-bf-600 text-white font-semibold transition-all hover:scale-105 active:scale-95"
            >
              묣코딩 시작하기
              <ArrowRight className="w-5 h-5" />
            </a>

            <p className="mt-4 text-xs text-gray-500">
              완전 묣료. 신용카드 불필요.
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  )
}