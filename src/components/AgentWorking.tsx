import { motion } from 'framer-motion'

interface AgentWorkingProps {
  prompt: string
}

const steps = [
  { icon: '📋', label: '요청 분석 중...', delay: 0 },
  { icon: '👨‍🔧', label: '설계 도면 그리는 중...', delay: 0.4 },
  { icon: '🔨', label: '망치질 시작! 코드 생성 중...', delay: 0.8 },
  { icon: '🪵', label: '자재(컴포넌트) 운송 중...', delay: 1.2 },
  { icon: '📐', label: '정렬 & 맞춤 조정 중...', delay: 1.6 },
  { icon: '✨', label: '마무리 광택 작업 중...', delay: 2.0 },
]

export default function AgentWorking({ prompt }: AgentWorkingProps) {
  return (
    <div className="glass rounded-2xl p-6 sm:p-8 max-w-xl mx-auto text-left">
      <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/10">
        <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse" />
        <span className="text-sm font-medium text-gray-300">
          Blueforge AI가 "{prompt}" 작업 중
        </span>
      </div>

      <div className="space-y-4">
        {steps.map((step, i) => (
          <motion.div
            key={step.label}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: step.delay, duration: 0.4 }}
            className="flex items-center gap-4"
          >
            <motion.span
              className="text-2xl"
              animate={
                i === 1
                  ? { y: [0, -4, 0] }
                  : i === 2
                  ? { rotate: [0, -20, 0] }
                  : i === 3
                  ? { x: [0, 6, 0] }
                  : i === 4
                  ? { rotate: [0, 10, -10, 0] }
                  : { scale: [1, 1.1, 1] }
              }
              transition={{ repeat: Infinity, duration: 1.2, delay: i * 0.1 }}
            >
              {step.icon}
            </motion.span>
            <span className="text-sm sm:text-base text-gray-200">{step.label}</span>
            {i < 5 && (
              <motion.div
                className="ml-auto w-16 h-1 rounded-full bg-white/10 overflow-hidden"
              >
                <motion.div
                  className="h-full bg-gradient-to-r from-neon-blue to-bf-400"
                  initial={{ width: '0%' }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 1.5, delay: step.delay + 0.3 }}
                />
              </motion.div>
            )}
            {i === 5 && (
              <motion.span
                className="ml-auto text-neon-blue"
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
              >
                거의 완성!
              </motion.span>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  )
}