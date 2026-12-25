import React, { useEffect, useRef, useState } from 'react';
import { doctorData } from '../../data/doctorData';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import { WhatsAppIcon } from '../ui/WhatsAppIcon';

export const Hero: React.FC = () => {
  const images = doctorData.heroImages;
  const [currentIndex, setCurrentIndex] = useState(0);
  const startX = useRef(0);

  const goToSlide = (index: number) => {
    setCurrentIndex((index + images.length) % images.length);
  };

  const nextSlide = () => {
    setCurrentIndex((index) => (index + 1) % images.length);
  };
  const prevSlide = () => {
    setCurrentIndex((index) => (index - 1 + images.length) % images.length);
  };

  useEffect(() => {
    if (images.length < 2) return;

    const intervalId = window.setInterval(() => {
      setCurrentIndex((index) => (index + 1) % images.length);
    }, 10_000);

    return () => window.clearInterval(intervalId);
  }, [images.length]);

  const handleTouchStart = (e: React.TouchEvent) => {
    startX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const endX = e.changedTouches[0].clientX;
    const diff = startX.current - endX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) nextSlide();
      else prevSlide();
    }
  };

  return (
    <section id="hero" className="hero">
      <div className="hero-container relative grid lg:grid-cols-2 gap-8 items-center" style={{ direction: 'ltr' }}>
        <div className="hero-image-column">
          <div className="hero-slider" onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
            {images.map((src, i) => (
              <div
                key={src}
                className={`hero-slide ${i === currentIndex ? 'active' : ''}`}
                aria-hidden={i !== currentIndex}
              >
                <img
                  src={src}
                  alt={
                    i === 0
                      ? 'د. علي محمد علي – طبيب أمراض الباطنة العامة'
                      : `د. علي محمد علي – صورة ${i + 1}`
                  }
                  width={960}
                  height={1280}
                  loading={i === 0 ? 'eager' : 'lazy'}
                  fetchPriority={i === 0 ? 'high' : 'low'}
                  decoding="async"
                  style={{ objectPosition: 'center 32%' }}
                />
              </div>
            ))}
            <button
              className="hero-slider-nav prev"
              onClick={prevSlide}
              aria-label="الصورة السابقة"
              disabled={images.length <= 1}
            >
              <ChevronLeft size={24} />
            </button>
            <button
              className="hero-slider-nav next"
              onClick={nextSlide}
              aria-label="الصورة التالية"
              disabled={images.length <= 1}
            >
              <ChevronRight size={24} />
            </button>
          </div>
          <div className="hero-slider-dots">
            {images.map((_, i) => (
              <button
                key={i}
                className={`hero-dot ${i === currentIndex ? 'active' : ''}`}
                onClick={() => goToSlide(i)}
                aria-label={`الصورة ${i + 1}`}
              />
            ))}
          </div>
        </div>

        <div className="hero-content-column">
          <div className="hero-overlay">
            <div className="hero-content">
              <span className="hero-eyebrow">طبيب متخصص في أمراض الباطنة العامة</span>
              <h1>{doctorData.name}</h1>
              <p className="hero-specialty">{doctorData.specialty}</p>
              <p className="hero-summary">{doctorData.shortBio}</p>
              <div className="hero-actions">
                <a href={`tel:${doctorData.phone}`} className="hero-btn">
                  اتصل الآن
                </a>
                <a href={`https://wa.me/${doctorData.whatsapp.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" className="hero-btn">
                  <WhatsAppIcon />
                  تواصل عبر واتساب
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
