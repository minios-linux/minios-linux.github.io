import React, { useEffect, useRef } from 'react';
import { useTranslation } from '../contexts/LanguageContext';
import { useContent } from '@/hooks/use-local-data';
import { DynamicIcon } from './DynamicIcon';
import type { Feature } from '@/lib/types';

// Default features for fallback
const defaultFeatures: Feature[] = [
  {
    "id": "usb-boot",
    "icon": "Usb",
    "title": "MiniOS straight from USB",
    "description": "Start MiniOS from a USB stick to see how it runs on your computer. Your usual system stays on the disk, and there’s nothing to install.",
    "bulletPoints": [
      "No installation required",
      "BIOS and UEFI support",
      "x32 and x64 editions of Standard and Flux"
    ],
    "order": 0
  },
  {
    "id": "persistence",
    "icon": "Save",
    "title": "Another computer, the same desktop",
    "description": "Save your session on the USB stick. When you start MiniOS on another compatible computer, you’ll find your files, apps and settings where you left them.",
    "bulletPoints": [
      "Saved files, apps and settings",
      "Separate work and personal sessions",
      "Optional password protection"
    ],
    "order": 1
  },
  {
    "id": "ram-boot",
    "icon": "MemoryStick",
    "title": "MiniOS in memory",
    "description": "After startup, MiniOS reads system files from memory instead of the USB stick. On a slow stick, apps can open faster the first time. Once the stick is no longer in use and has been unmounted, you can unplug it and keep working.",
    "bulletPoints": [
      "System files copied into memory at startup",
      "Optional in-memory copy of your saved session",
      "Changes can be saved separately"
    ],
    "order": 2
  },
  {
    "id": "modular",
    "icon": "PackageOpen",
    "title": "Your choice of apps",
    "description": "Choose a program in MiniOS Store and install it right away. You can also save it as a module, a separate file you can load when you need the program.",
    "bulletPoints": [
      "App catalog with screenshots",
      "Optional modules for the next boot",
      "Disabled modules stay on disk"
    ],
    "order": 3
  },
  {
    "id": "image-builder",
    "icon": "Disc3",
    "title": "Your own MiniOS build",
    "description": "Image Builder puts your chosen tools into a bootable ISO. You can write it to another USB stick or share your setup with someone else.",
    "bulletPoints": [
      "Bootable ISO image",
      "Custom selection of programs",
      "Configurable boot menu"
    ],
    "order": 4
  },
  {
    "id": "installation",
    "icon": "HardDrive",
    "title": "MiniOS on your computer’s drive",
    "description": "If you use MiniOS every day on the same computer, you can install it on the disk. It will start without the USB stick.",
    "bulletPoints": [
      "Classic or modular installation",
      "Saved sessions in modular mode",
      "Modular installation on a compatible partition without formatting"
    ],
    "order": 5
  }
];

const Features: React.FC = () => {
  const { t } = useTranslation();
  const [content, , loading] = useContent();
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  // Use loaded features or defaults
  const features = content.features?.length > 0 ? content.features : defaultFeatures;
  const displayFeatures = [...features].sort((a, b) => a.order - b.order);

  // Mobile scroll-based activation effect
  useEffect(() => {
    const isMobile = window.matchMedia('(max-width: 900px)').matches;
    if (!isMobile) return;

    const cards = cardsRef.current.filter(Boolean) as HTMLDivElement[];
    if (cards.length === 0) return;

    const observerOptions: IntersectionObserverInit = {
      root: null,
      rootMargin: '-40% 0px -40% 0px', // Active when in the middle 20% of screen
      threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        const card = entry.target as HTMLElement;
        // Find the sibling spacer element
        const spacer = card.nextElementSibling as HTMLElement | null;
        
        if (entry.isIntersecting) {
          card.classList.add('mobile-active');
          // Also add to spacer so it expands and creates space
          if (spacer?.classList.contains('spacer')) {
            spacer.classList.add('mobile-active');
          }
        } else {
          card.classList.remove('mobile-active');
          if (spacer?.classList.contains('spacer')) {
            spacer.classList.remove('mobile-active');
          }
        }
      });
    }, observerOptions);

    cards.forEach(card => observer.observe(card));

    return () => {
      cards.forEach(card => observer.unobserve(card));
    };
  }, [displayFeatures]);

  if (loading) {
    return null;
  }

  return (
    <section id="features">
      <div className="container">
        <div className="section-header">
          <h2>{t(content.homePage.features.sectionTitle)}</h2>
          <p className="text-muted">{t(content.homePage.features.sectionSubtitle)}</p>
        </div>
        <div className="grid-3">
          {displayFeatures.map((feature: Feature, index: number) => (
            <div key={feature.id} className="feature-wrapper">
              <div 
                className="feature-card"
                ref={(el) => { cardsRef.current[index] = el; }}
              >
                <DynamicIcon name={feature.icon} className="f-icon" />
                <h3>{t(feature.title)}</h3>
                <p className="feature-desc">{t(feature.description)}</p>
                <ul className="feature-list">
                  {feature.bulletPoints.map((item: string, i: number) => (
                    <li key={i}>{t(item)}</li>
                  ))}
                </ul>
              </div>
              {/* Spacer for hover effect */}
              <div className="feature-card spacer">
                <DynamicIcon name={feature.icon} className="f-icon" />
                <h3>{t(feature.title)}</h3>
                <p className="feature-desc">{t(feature.description)}</p>
                <ul className="feature-list">
                  {feature.bulletPoints.map((item: string, i: number) => (
                    <li key={i}>{t(item)}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
