"use client"

import { ReactLenis, type LenisRef } from "lenis/react"
import {
    cancelFrame,
    easeInOut,
    frame,
    motion,
    useScroll,
    useTransform,
} from "motion/react"
import { ReactNode, useEffect, useRef } from "react"

interface SectionData {
    id: string
    image: ReactNode
    title: string
}

const SECTIONS: SectionData[] = [
    { id: `1`, image: <iframe className="w-full" src="https://lottie.host/embed/612e1d51-715c-4170-8182-b7becdab1e9e/TmkZ54vS66.lottie"></iframe>, title: "Create your account (as Buyer or Seller)." },
    { id: `2`, image: <iframe src="https://lottie.host/embed/8a4639a2-1718-4dc0-812b-963408c77c31/Iyc2xG0ErD.lottie"></iframe>, title: "List your product or browse listings." },
    { id: `3`, image: <iframe src="https://lottie.host/embed/a58bc1e4-baed-4017-86d3-ef30770ed5db/M5gq72yzFn.lottie"></iframe>, title: "Complete a secure transaction." },
    { id: `4`, image: "", title: "Receive your product and leave a review." },
]


function ProcessTimeline() {
    const lenisRef = useRef<LenisRef>(null)
    const scrollRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        // "setup" runs before Motion measures scroll, so useScroll
        // sees the scroll position Lenis writes in the same frame.
        const update = ({ timestamp }: { timestamp: number }) => {
            lenisRef.current?.lenis?.raf(timestamp)
        }

        frame.setup(update, true)

        return () => cancelFrame(update)
    }, [])

    const { scrollYProgress } = useScroll({
        target: scrollRef,
        offset: ["start start", "end end"],
    })
    const scrollProgress = useTransform(scrollYProgress, (value) =>
        Math.min(1, Math.max(0, value)),
    )
    const x = useTransform(scrollProgress, [0, 1], ["0%", "-75%"])
    const progress = useTransform(
        scrollProgress,
        [0, 1],
        ["scaleX(0)", "scaleX(1)"],
    )

    const scrollToSection = (index: number) => {
        const element = scrollRef.current
        if (!element) return

        const top = element.getBoundingClientRect().top + window.scrollY
        const distance = element.offsetHeight - window.innerHeight

        lenisRef.current?.lenis?.scrollTo(
            top + (distance * index) / (SECTIONS.length - 1),
            { duration: 1.6, easing: easeInOut },
        )
    }

    return (
        <ReactLenis root options={{ autoRaf: false }} ref={lenisRef}>
            <div ref={scrollRef} className="hiw-scroll">
                <div className="hiw-sticky">
                    <div className="hiw-box">
                        <nav className="lenis-nav">
                            {SECTIONS.map(({ id }, i) => (
                                <button key={id} onClick={() => scrollToSection(i)}>
                                    0{i + 1}
                                </button>
                            ))}
                        </nav>

                        <div className="hiw-body">
                            <motion.div className="hiw-track" style={{ x }}>
                                {SECTIONS.map((section) => (
                                    <Section key={section.id} {...section} />
                                ))}
                            </motion.div>
                        </div>

                        <motion.div
                            className="lenis-progress"
                            style={{ transform: progress }}
                        />
                    </div>
                </div>
            </div>
        </ReactLenis>
    )
}

function Section({ id, image, title }: SectionData) {
    const ref = useRef(null)
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"],
    })
    const transform = useTransform(
        scrollYProgress,
        [0, 1],
        ["translateX(-700px)", "translateY(-100px)"]
    )

    return (
        <section id={id} ref={ref} className="lenis-section ">
            <div className="bg-black">
                {image}
                <h1 className="text-white">{title}</h1>
            </div>
            <motion.h2 style={{ transform }}>#00{id}</motion.h2>
        </section>
    )
}


export default function HowItWorks() {
    return <ProcessTimeline />
}
