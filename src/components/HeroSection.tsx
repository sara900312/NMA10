import { useEffect, useState } from 'react';
import { getHeroBackground } from '@/lib/hero';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface HeroSectionProps {
  pageName?: string;
  mainTitle?: string;
  subtitle?: string;
  badge?: string;
  primaryButtonText?: string;
  primaryButtonLink?: string;
  secondaryButtonText?: string;
  secondaryButtonLink?: string;
  showButtons?: boolean;
  overlayOpacity?: number;
  gradientOpacity?: number;
}

export default function HeroSection({
  pageName = 'home',
  mainTitle = 'مرحباً بك في NEOMART',
  subtitle = 'مركز الدعم الأكاديمي الذي يساعدك في إعداد وتطوير أبحاثك الجامعية باحترافية.',
  badge,
  primaryButtonText,
  primaryButtonLink,
  secondaryButtonText,
  secondaryButtonLink,
  showButtons = true,
  overlayOpacity = 0.3,
  gradientOpacity = 0.85,
}: HeroSectionProps) {
  const { language, t } = useLanguage();
  const [bgUrl, setBgUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchBackground = async () => {
      setIsLoading(true);
      const url = await getHeroBackground(pageName);
      setBgUrl(url);
      setIsLoading(false);
    };

    fetchBackground();
  }, [pageName]);

  return (
    <section className="relative w-full overflow-hidden py-24 md:py-32 lg:py-40 flex items-center justify-center">
      {/* Background Image */}
      {bgUrl && (
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url(${bgUrl})`,
            opacity: overlayOpacity,
          }}
          aria-hidden="true"
        />
      )}

      {/* Gradient Overlay */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-white/70 via-white/80 to-white/90"
        style={{ opacity: gradientOpacity }}
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 md:px-6 text-center">
        {/* Badge */}
        {badge && (
          <div className="inline-block bg-blue-100 text-blue-700 px-6 py-2 rounded-full text-sm font-semibold mb-8" style={{ fontFamily: 'Tajawal, sans-serif' }}>
            {badge}
          </div>
        )}

        {/* Main Title and Subtitle Container */}
        <div className="space-y-6">
          {/* Main Title */}
          <h1
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight"
            style={{
              fontFamily: 'Cairo, Tajawal, sans-serif',
              fontWeight: 700,
              letterSpacing: '-0.02em',
              wordSpacing: '0.05em',
            }}
          >
            {mainTitle}{' '}
            <span
              className="bg-gradient-to-r from-blue-600 to-blue-500 bg-clip-text text-transparent"
              style={{
                fontWeight: 800,
                letterSpacing: '-0.01em',
              }}
            >
              NEOMART
            </span>
          </h1>

          {/* Subtitle */}
          <p
            className="text-lg md:text-xl text-slate-700 leading-relaxed max-w-3xl mx-auto"
            style={{
              fontFamily: 'Tajawal, sans-serif',
              fontWeight: 400,
              letterSpacing: '0.02em',
              lineHeight: 1.7,
            }}
          >
            {subtitle}
          </p>
        </div>

        {/* Call-to-Action Buttons */}
        {showButtons && (primaryButtonLink || secondaryButtonLink) && (
          <div className="flex gap-4 justify-center flex-wrap mt-10 md:mt-12">
            {primaryButtonLink && primaryButtonText && (
              <Link to={primaryButtonLink}>
                <Button
                  size="lg"
                  className="text-base md:text-lg px-8 py-6 shadow-lg hover:shadow-xl transition-all"
                  style={{ fontFamily: 'Tajawal, sans-serif' }}
                >
                  {primaryButtonText}
                  <ArrowRight
                    className={`w-5 h-5 transform transition-transform ${
                      language === 'ar' ? 'rotate-180' : ''
                    }`}
                  />
                </Button>
              </Link>
            )}

            {secondaryButtonLink && secondaryButtonText && (
              <Link to={secondaryButtonLink}>
                <Button
                  size="lg"
                  variant="outline"
                  className="text-base md:text-lg px-8 py-6"
                  style={{ fontFamily: 'Tajawal, sans-serif' }}
                >
                  {secondaryButtonText}
                </Button>
              </Link>
            )}
          </div>
        )}

        {/* Loading Indicator */}
        {isLoading && !bgUrl && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-8 h-8 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
          </div>
        )}
      </div>
    </section>
  );
}
