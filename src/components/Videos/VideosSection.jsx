// ─────────────────────────────────────────────────────────────
// HIGHLIGHTS · Video principal (portada + adelanto al hover) + reels
// Estructura del template: encabezado, video principal enmarcado y
// slider de reels (3 visibles en desktop, 1 y pico en mobile).
// Animación SUTIL: reveal con GSAP + número fantasma con parallax.
// ─────────────────────────────────────────────────────────────
import { useEffect, useRef, useState } from 'react'
import { Box, Flex, Text } from '@chakra-ui/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { FaInstagram } from 'react-icons/fa'
import { playerData } from '../../data/playerData'
import { Eyebrow, HighlightPlayer, ReelModal, ReelSlider, ReelSliderNav, useReelSlider, usePlayer, reduceMotion } from './videoShared'
import { VerticalTitleRow } from './VerticalTitleRow'
import { useT } from '../../i18n'

gsap.registerPlugin(ScrollTrigger)

export default function VideosSection() {
  const t = useT()
  const hl = playerData.highlight
  const player = usePlayer()
  const [open, setOpen] = useState(null)
  const root = useRef(null)
  const desktop = useReelSlider()
  const mobile = useReelSlider()

  useEffect(() => {
    if (reduceMotion()) return
    const ctx = gsap.context(() => {
      gsap.fromTo('.va-head', { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: '.va-head', start: 'top 85%', once: true } })
      gsap.fromTo('.va-player', { y: 60, opacity: 0, scale: 0.97 }, { y: 0, opacity: 1, scale: 1, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: '.va-player', start: 'top 85%', once: true } })
      gsap.fromTo('.reel-card', { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 1, stagger: 0.12, ease: 'power3.out', scrollTrigger: { trigger: '.va-reels', start: 'top 85%', once: true } })
      gsap.to('.va-ghost', { yPercent: -18, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true } })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <Box as="section" id="videos" ref={root} position="relative" bg="brand.dark" overflow="hidden"
      px={{ base: 5, md: 12, lg: 10 }} pt={{ base: 20, lg: 28 }} pb={{ base: 16, lg: 28 }}>
      <Text className="va-ghost" aria-hidden position="absolute" top="6%" right={{ base: '-8%', md: '2%' }}
        fontFamily="heading" fontSize={{ base: '70vw', md: '42vw' }} lineHeight={0.8} color="transparent"
        sx={{ WebkitTextStroke: '1.5px rgba(255,255,255,0.06)' }} pointerEvents="none">{playerData.number}</Text>

      <Box maxW="1200px" mx="auto" position="relative">
        <Flex className="va-head" justify="space-between" align="flex-end" wrap="wrap" gap={4} mb={{ base: 6, lg: 10 }}>
          <Box>
            <Eyebrow color="brand.bone">MEDIA</Eyebrow>
            <Text as="h2" fontFamily="heading" fontSize={{ base: '6xl', lg: '8xl' }} lineHeight={0.9}>{t('Videos')}</Text>
          </Box>
        </Flex>

        <Box className="va-player">
          <HighlightPlayer player={player} />
        </Box>

        <Box className="va-reels" mt={{ base: 14, lg: 20 }}>
          <VerticalTitleRow title="Instagram" icon={FaInstagram} itemRatio={16 / 9} titleClassName="reel-card" columns={3}
            display={{ base: 'none', md: 'grid' }} gap={{ md: 5, lg: 10 }}>
            {/* mismo ancho de tarjeta que las 3 columnas de la grilla: (100% - 2 gaps) / 3 */}
            <ReelSlider slider={desktop} videos={playerData.videos} onOpen={setOpen} gridColumn="span 3"
              gap={{ md: 5, lg: 10 }} itemWidth={{ md: 'calc((100% - 2.5rem) / 3)', lg: 'calc((100% - 5rem) / 3)' }} />
          </VerticalTitleRow>
          <ReelSliderNav slider={desktop} display={{ base: 'none', md: 'flex' }} mt={8} />

          {/* Mobile: título horizontal + slider */}
          <Box display={{ base: 'block', md: 'none' }}>
            <Flex align="center" gap={3} mb={5}>
              <Box as={FaInstagram} fontSize="18px" />
              <Text fontFamily="heading" fontSize="3xl" lineHeight={1}>{t('En Instagram')}</Text>
            </Flex>
            <ReelSlider slider={mobile} videos={playerData.videos} onOpen={setOpen} gap={4} itemWidth="72%" snap="center" mx={-5} px={5} pb={2} />
            <ReelSliderNav slider={mobile} mt={5} />
          </Box>
        </Box>
      </Box>
      <ReelModal video={open} onClose={() => setOpen(null)} />
    </Box>
  )
}
