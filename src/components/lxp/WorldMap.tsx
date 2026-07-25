import { useMemo } from 'react'
import { motion } from 'framer-motion'
import DottedMap from 'dotted-map'

/**
 * Dotted map of INDONESIA (not the world) with emerald member-city pins.
 * Uses dotted-map's `region` + `addPin` so positions are exact.
 */

const CITIES = [
  { lat: -6.2, lng: 106.8 }, // Jakarta
  { lat: -6.9, lng: 107.6 }, // Bandung
  { lat: -7.3, lng: 112.7 }, // Surabaya
  { lat: -7.8, lng: 110.4 }, // Yogyakarta
  { lat: 3.6, lng: 98.7 }, // Medan
  { lat: 0.5, lng: 101.4 }, // Pekanbaru
  { lat: -8.65, lng: 115.2 }, // Denpasar
  { lat: -5.1, lng: 119.4 }, // Makassar
  { lat: -0.02, lng: 109.3 }, // Pontianak
  { lat: 1.49, lng: 124.8 }, // Manado
  { lat: -1.27, lng: 116.8 }, // Balikpapan
  { lat: -3.65, lng: 128.2 }, // Ambon
]

export default function WorldMap() {
  const svg = useMemo(() => {
    const map = new DottedMap({
      width: 150,
      grid: 'diagonal',
      region: { lat: { min: -11.5, max: 7 }, lng: { min: 94, max: 142 } },
    })
    for (const c of CITIES) {
      map.addPin({ lat: c.lat, lng: c.lng, svgOptions: { color: '#12a873', radius: 0.6 } })
    }
    return map.getSVG({
      radius: 0.22,
      color: 'rgba(120,120,120,0.5)',
      shape: 'circle',
      backgroundColor: 'transparent',
    })
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto w-full max-w-4xl"
    >
      <img
        src={`data:image/svg+xml;utf8,${encodeURIComponent(svg)}`}
        alt="Member AI Builder tersebar di seluruh Indonesia"
        className="w-full select-none [mask-image:linear-gradient(to_right,transparent,black_7%,black_93%,transparent)]"
        draggable={false}
      />
    </motion.div>
  )
}
