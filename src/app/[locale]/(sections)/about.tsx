import { useTranslations } from "next-intl"
import FlexCarousel from "@/components/flex-carousel"
import ScrollReveal from "@/components/scroll-reveal"

export default function About() {
  const t = useTranslations("routes.home.about")
  const itemT = useTranslations("routes.home.about.carousel.items")

  const items = [
    {
      src: "https://images.unsplash.com/photo-1528114039593-4366cc08227d?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      alt: itemT("bardini.alt"),
      title: itemT("bardini.title"),
      description: itemT("bardini.description"),
    },
    {
      src: "https://images.unsplash.com/photo-1523365154888-8a758819b722?q=80&w=1469&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      alt: itemT("scopello.alt"),
      title: itemT("scopello.title"),
      description: itemT("scopello.description"),
    },
    {
      src: "https://images.unsplash.com/photo-1555992828-ca4dbe41d294?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      alt: itemT("colosseum.alt"),
      title: itemT("colosseum.title"),
      subtitle: itemT("colosseum.subtitle"),
      description: itemT("colosseum.description"),
    },
    {
      src: "https://images.unsplash.com/photo-1536140012599-830a641c27e6?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      alt: itemT("harvest.alt"),
      title: itemT("harvest.title"),
      description: itemT("harvest.description"),
    },
    {
      src: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      alt: itemT("braies.alt"),
      title: itemT("braies.title"),
      description: itemT("braies.description"),
    },
    {
      src: "https://images.unsplash.com/photo-1569230516306-5a8cb5586399?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      alt: itemT("trastevere.alt"),
      title: itemT("trastevere.title"),
      description: itemT("trastevere.description"),
    },
  ]

  return (
    <section className="container-wrapper py-16 md:py-64 gap-y-16 md:gap-y-32 max-w-full overflow-hidden">
      <ScrollReveal
        baseOpacity={0.1}
        enableBlur
        baseRotation={0}
        blurStrength={8}
        textClassName="text-center text-[clamp(2rem,3vw,3rem)] md:text-[clamp(4rem,6vw,6rem)]"
        wordAnimationEnd="top top">
        {t("description")}
      </ScrollReveal>

      <div className="relative h-140 w-full overflow-hidden [transition:height_500ms_cubic-bezier(0.22,1,0.36,1)] has-[[data-focus-open]]:h-[min(90dvh,900px)]">
        <div className="pointer-events-none absolute top-0 left-0 z-10 block h-full w-30 bg-linear-to-r from-background to-background/0"></div>
        <div className="pointer-events-none absolute top-0 right-0 z-10 block h-full w-30 bg-linear-to-l from-background to-background/0"></div>
        <div className="z-0 h-full">
          <FlexCarousel
            items={items}
            preset="liquid"
            intro="spin"
            cardHeight={0.66}
            gap={0}
            squeeze={0.27}
            focusOnClick
            captions
            fit="natural"
            radius={0}
            lensWidth={0.81}
            lensHeight={1.43}
            tilt={62}
            roundness={1}
            bend={0.23}
            reach={0.4}
            curl="twist"
            dispersion={0.65}
            liquid={1}
            followCursor={false}
            autoplay
            interval={6}
            captureWheel
          />
        </div>
      </div>
    </section>
  )
}
