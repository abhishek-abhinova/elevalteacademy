import { motion } from 'framer-motion'
import { partners } from '../data/data'
import { Award, Building2, TrendingUp, Users, Sparkles } from 'lucide-react'
import { useState } from 'react'

function PartnerLogo({ partner }) {
  const [imgError, setImgError] = useState(false)

  return (
    <div className="flex-shrink-0 group">
      <div className="h-16 px-6 sm:px-8 rounded-2xl bg-white border border-slate-200/90 shadow-2xs hover:shadow-md hover:border-blue-500/40 backdrop-blur-md flex items-center justify-center transition-all duration-300 transform group-hover:-translate-y-1">
        {!imgError ? (
          <img
            src={partner.logo}
            alt={partner.name}
            onError={() => setImgError(true)}
            className="h-7 sm:h-9 w-auto max-w-[130px] object-contain filter grayscale group-hover:grayscale-0 opacity-80 group-hover:opacity-100 transition-all duration-300"
          />
        ) : (
          <div className="flex items-center gap-2 font-display font-bold text-sm sm:text-base text-slate-800 group-hover:text-blue-600 transition-colors">
            <span
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: partner.color || '#2563EB' }}
            />
            {partner.name}
          </div>
        )}
      </div>
    </div>
  )
}

export default function TrustedBy() {
  const doubledPartners = [...partners, ...partners, ...partners]

    
}
