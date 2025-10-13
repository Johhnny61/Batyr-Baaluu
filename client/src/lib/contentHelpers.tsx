import type { SiteContent } from '@shared/schema';

export function getContent(siteContent: SiteContent[], key: string, language: 'ru' | 'en'): string {
  const content = siteContent.find(item => item.key === key);
  if (!content) return '';
  return language === 'ru' ? (content.contentRu || '') : (content.contentEn || '');
}

export function getTextStyle(siteContent: SiteContent[], key: string): React.CSSProperties {
  const content = siteContent.find(item => item.key === key);
  if (!content) return {};
  
  const style: React.CSSProperties = {};
  
  if (content.fontFamily && content.fontFamily !== 'inherit') {
    style.fontFamily = content.fontFamily;
  }
  
  if (content.textColor) {
    style.color = content.textColor;
  }
  
  return style;
}

export function getSectionStyle(siteContent: SiteContent[], key: string): React.CSSProperties {
  const content = siteContent.find(item => item.key === key);
  if (!content || content.backgroundType === 'none') return {};
  
  const style: React.CSSProperties = {};
  
  if (content.backgroundType === 'color' && content.backgroundColor) {
    style.backgroundColor = content.backgroundColor;
  }
  
  if (content.backgroundType === 'image' && content.backgroundImage) {
    style.backgroundImage = `url(${content.backgroundImage})`;
    style.backgroundSize = 'cover';
    style.backgroundPosition = 'center';
  }
  
  return style;
}

export function getSectionOverlay(siteContent: SiteContent[], key: string): React.ReactNode | null {
  const content = siteContent.find(item => item.key === key);
  if (!content || content.backgroundType === 'none') return null;
  
  const blur = parseInt(content.backgroundBlur || '0');
  const opacity = parseInt(content.backgroundOpacity || '100');
  const darkenAmount = (100 - opacity) / 100;  // 70% → 0.3 затемнения
  
  if (blur === 0 && opacity === 100) return null;
  
  return (
    <div 
      className="absolute inset-0 z-0 pointer-events-none"
      style={{
        backgroundColor: `rgba(0, 0, 0, ${darkenAmount})`,
        backdropFilter: blur > 0 ? `blur(${blur}px)` : 'none',
      }}
    />
  );
}

export function hasCustomBackground(siteContent: SiteContent[], key: string): boolean {
  const content = siteContent.find(item => item.key === key);
  return !!(content?.backgroundType && content.backgroundType !== 'none');
}
