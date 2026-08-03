import { Locale } from '@/app/[lang]/dictionaries';
import { urlFor } from '@/sanity/lib/image'
import { Softline82Item } from '@/types/queries/softline82';
import { getLocalizedText } from '@/types/shared/locale'
import Image from 'next/image'
import React from 'react'

export const iconMapper: Record<string, React.ReactNode> = {
  ruler: "📐",
  thermal: "🔥",
  sound: "🔇",
  shield: "🛡️",
  gear: "⚙️",
  palette: "🎨",
};

export function getIcon(value: string): React.ReactNode {
  return iconMapper[value] || "⚙️";
}

interface CharacteristicsSectionProps {
  softline82: Softline82Item;
  lang: Locale;
  t: Record<string, any>;
}

export const CharacteristicsSection = ({ softline82, lang, t }:CharacteristicsSectionProps) => {
  return (
         <section className="flex flex-col lg:flex-row gap-6 lg:gap-8">
              {softline82.image ? (
                <Image
                  src={urlFor(softline82.image).width(400).url()}
                  alt={getLocalizedText(softline82, "title", lang)}
                  width={400}
                  height={300}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105 mx-auto lg:mx-0 rounded-md"
                  priority={false}
                />
              ) : null}
              <div className="space-y-3">
                <p className="text-lg">
                  {getLocalizedText(softline82, "description", lang)}
                </p>
                <label className="font-bold text-lg underline">
                  {t.characteristics}:
                </label>
                <ul className="grid grid-cols-1 gap-2 mt-3">
                  {softline82.characteristics?.map((chr, index) => (
                    <li
                      key={index}
                      className="flex flex-col sm:flex-row items-center min-h-12 p-2 bg-white border border-gray-200 rounded-lg shadow-sm"
                    >
                      <div className="flex items-center gap-2 mb-2 sm:mb-0 sm:flex-1">
                        {chr.icon && (
                          <span className="text-xl">
                            {getIcon(chr.icon)}
                          </span>
                        )}
                        <span className="font-medium text-gray-800 text-sm sm:text-base">
                          {getLocalizedText(chr, "name", lang)}
                        </span>
                      </div>
    
                      <div className="sm:text-right">
                        <span className="font-semibold text-gray-900 text-sm sm:text-base">
                          {getLocalizedText(chr, "value", lang)}
                          {chr.unit && (
                            <span className="font-normal text-gray-600 ml-1">
                              {chr.unit}
                            </span>
                          )}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
  )
}
