import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Globe, Gamepad2, ShoppingBag, BarChart3, Music, MessageSquare } from 'lucide-react'

const showcases = [
  {
    title: '랜딩페이지',
    desc: '서비스 소개용 깔끔한 페이지',
    icon: Globe,
    gradient: 'from-neon-blue/20 to-bf-500/20',
    tags: ['마케팅', '소개'],
  },
  {
    title: '미니 게임',
    desc: '친구들과 즐기는 웹 게임',
    icon: Gamepad2,
    gradient: 'from-neon-purple/20 to-pink-500/20',
    tags: ['엔터테인먼트', '인터랙티브'],
  },
  {
    title: '쇼핑몰',
    desc: '간단한 상품 판매 페이지',
    icon: ShoppingBag,
    gradient: 'from-green-400/20 to-emerald-600/20',
    tags: ['커머스', '결제'],
  },
  {
    title: '대시보드',
    desc: '데이터를 한눈에 보는 화면',
    icon: BarChart3,
    gradient: 'from-orange-400/20 to-red-500/20',
    tags: ['업무', '분석'],
  },
  {
    title: '뮤직 플레이어',
    desc: '나만의 플레이리스트 UI',
    icon: Music,
    gradient: 'from-violet-400/20 to-indigo-600/20',
    tags: ['미디어', '취미'],
  },
  {
    title: '채팅 앱',
    desc: '실시간 대화 인터페이스',
    icon: MessageSquare,
    gradient: 'from-cyan-400/20 to-blue-600/20',
    tags: ['소셜', '커뮤니티'],
  },
]

function Card({ item, index }: { item: typeof showcases[0]; index: number }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })
  const Icon = item.icon

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative rounded-2xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.05] hover:border-white/20 transition-all duration-300 p-6 cursor-pointer"
    >
      <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
      <div className="relative z-10">
        <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
          <Icon className="w-6 h-6 text-gray-200 group-hover:text-neon-blue transition-colors" />
        </div>
        <h3 className="text-lg font-bold text-white mb-1">{item.title}</h3>
        <p className="text-sm text-gray-400 mb-4">{item.desc}</p>
        <div className="flex flex-wrap gap-2">
          {item.tags.map((tag) => (
            <span key={tag} className="text-xs px-2 py-1 rounded-md bg-white/5 text-gray-400">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export default function Showcase() {
  const headerRef = useRef(null)
  const headerInView = useInView(headerRef, { once: true })

  return (
    <section id="showcase" className="py-24 sm:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 20 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            이런 것도 <span className="text-gradient">뚝딱</span> 만들 수 있어요
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            코딩 한 줄 몰라도 괜찮습니다. 문장 몇 개만 던지면 AI가 다 만들어드립니다.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {showcases.map((item, i) => (
            <Card key={item.title} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}