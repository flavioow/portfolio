"use client"

import { useTranslations } from "next-intl"
import { createPortal } from "react-dom"
import { useEffect, useState } from "react"

import DarkVeil from "@/components/dark-veil"
import { HeroEffect } from "@/components/hero-scene/hero-effect"
import LanguageToggle from "@/components/layout/language-toggle"
import { ThemeToggle } from "@/components/layout/theme-toggle"
import RotatingText from "@/components/rotating-text"

export default function Hero() {
  const t = useTranslations("routes.home.hero")
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const roles = [
    t("roles.keyboardist"),
    t("roles.designer"),
    t("roles.developer"),
    t("roles.brazilian"),
    t("roles.handsome"),
    t("roles.artist"),
    t("roles.formula"),
    t("roles.science"),
    t("roles.creative"),
  ]

  return (
    <section
      itemScope
      itemType="https://schema.org/Person"
      className="relative isolate h-dvh w-dvw overflow-hidden bg-background">
      <DarkVeil
        animationSpeed={0.3}
        autoRotationSpeed={0.3}
        colorA="#CDDB95"
        colorB="#9da76f"
        colorC="#858e5c"
        colorBlendIntensity={2}
        pointerParallaxEffect={3}
        pointerRotationEffect={0.5}
        depthIntensity={0.8}
        patternScale={1.6}
        alphaThreshold={0}
        alphaSoftness={0.02}
        className="dark:opacity-50"
      />

      <HeroEffect />

      <div className="container-wrapper h-full content-end pb-8 pointer-events-none select-none text-background dark:text-foreground mix-blend-difference -z-10">
        <div className="container-breakout">
          <div className="flex flex-col md:flex-row gap-4 md:justify-between md:items-end">
            <div>
              <h1
                data-loader-title
                className="font-hero text-[clamp(4rem,8vw,8rem)] leading-[0.9] tracking-tighter -rotate-2 skew-x-6 mb-2">
                Flavi.<span className="font-cursive">oow</span>
              </h1>

              <p className="text-[clamp(1.4rem,2vw,2rem)] md:text-[clamp(1.6rem,2.4vw,2.4rem)]">
                <span>{t("title")}&nbsp;</span>

                <RotatingText
                  texts={roles}
                  mainClassName="overflow-hidden"
                  staggerFrom="last"
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  exit={{ y: "-120%" }}
                  staggerDuration={0.02}
                  splitLevelClassName="overflow-hidden"
                  transition={{
                    type: "spring",
                    damping: 30,
                    stiffness: 400,
                  }}
                  rotationInterval={3000}
                  splitBy="characters"
                  auto
                  loop
                />
              </p>
            </div>
          </div>
        </div>
      </div>

      {mounted &&
        createPortal(
          <div className="fixed bottom-8 right-8 z-10 flex items-center gap-8">
            <LanguageToggle />
            <ThemeToggle />
          </div>,
          document.body,
        )}
    </section>
  )
}
