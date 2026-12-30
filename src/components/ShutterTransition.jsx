import { motion } from 'framer-motion'

const SHUTTER_COLUMNS = [0, 1, 2, 3, 4]
const SHUTTER_EASE = [0.76, 0, 0.24, 1]

export default function ShutterTransition({ phase }) {
  const isIdle = phase === 'idle'

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[120] grid grid-cols-5 gap-0 overflow-hidden pointer-events-none ${
        isIdle ? 'invisible' : 'visible'
      }`}
    >
      {SHUTTER_COLUMNS.map((i) => (
        <motion.div
          key={i}
          initial={false}
          animate={
            phase === 'entering'
              ? {
                  scaleY: 1,
                  transition: {
                    duration: 0.34,
                    ease: SHUTTER_EASE,
                    delay: i * 0.035,
                  },
                }
              : phase === 'exiting'
                ? {
                    scaleY: 0,
                    transition: {
                      duration: 0.34,
                      ease: SHUTTER_EASE,
                      delay: (4 - i) * 0.035,
                    },
                  }
                : { scaleY: 0, transition: { duration: 0 } }
          }
          style={{ transformOrigin: 'top' }}
          className="relative h-full w-[calc(100%+2px)] -ml-[1px] bg-black border-0 outline-none will-change-transform"
        />
      ))}
    </div>
  )
}
