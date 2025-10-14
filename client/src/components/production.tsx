import { useLanguage } from "./language-provider";
import { ScrollAnimation } from "./scroll-animation";
import { useQuery } from "@tanstack/react-query";
import type { SiteContent, SiteSettings } from "@shared/schema";
import {
  getContent,
  getTextStyle,
  getSectionStyle,
  getSectionOverlay,
  hasCustomBackground,
} from "@/lib/contentHelpers";

export function Production() {
  const { t, language } = useLanguage();

  const { data: siteContent = [], isLoading } = useQuery<SiteContent[]>({
    queryKey: ["/api/site-content"],
  });

  const { data: settings } = useQuery<SiteSettings>({
    queryKey: ["/api/content/settings"],
  });

  if (isLoading) {
    return (
      <section className="py-16 md:py-24 lg:py-32 bg-card animate-pulse">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            <div className="h-96 bg-muted rounded-lg" />
            <div className="space-y-4">
              <div className="h-12 bg-muted rounded w-1/2" />
              <div className="h-24 bg-muted rounded" />
            </div>
          </div>
        </div>
      </section>
    );
  }

  const title = getContent(siteContent, "about.title", language);
  const content = getContent(siteContent, "about.content", language);

  // Stats
  const stat1Value = getContent(siteContent, "about.stat1.value", language);
  const stat1Label = getContent(siteContent, "about.stat1.label", language);
  const stat2Value = getContent(siteContent, "about.stat2.value", language);
  const stat2Label = getContent(siteContent, "about.stat2.label", language);
  const stat3Value = getContent(siteContent, "about.stat3.value", language);
  const stat3Label = getContent(siteContent, "about.stat3.label", language);

  return (
    <section
      id="about"
      className={`relative py-16 md:py-24 lg:py-32 ${
        !hasCustomBackground(siteContent, "about.title") ? "bg-card" : ""
      }`}
      style={getSectionStyle(siteContent, "about.title")}
    >
      {/* Overlay */}
      {getSectionOverlay(siteContent, "about.title")}

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Image */}
          <ScrollAnimation animation="fade-right">
            <div className="relative group order-2 lg:order-1">
              <div className="aspect-[4/3] rounded-lg overflow-hidden bg-muted">
                <img
                  src="https://i.ibb.co/C339MBVf/Gemini-Generated-Image-oejchmoejchmoejc.png"
                  alt={`${settings?.companyName || "Batyr"} Production`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-40 h-40 gradient-primary rounded-lg -z-10 blur-2xl opacity-30" />
            </div>
          </ScrollAnimation>

          {/* Content */}
          <ScrollAnimation animation="fade-left">
            <div className="space-y-6 order-1 lg:order-2">
              <h2
                className="text-4xl md:text-5xl font-heading font-bold"
                data-testid="heading-production"
                style={getTextStyle(siteContent, "about.title")}
              >
                {title || t("О нас", "About Us")}
              </h2>

              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p
                  className="text-lg"
                  style={getTextStyle(siteContent, "about.content")}
                >
                  {content ||
                    t(
                      `Швейная фабрика ${settings?.companyName || "Batyr"} оснащена современным оборудованием и укомплектована опытными специалистами. Мы специализируемся на пошиве премиальных блузок с безупречным качеством исполнения.`,
                      `${settings?.companyName || "Batyr"} sewing factory is equipped with modern equipment and staffed with experienced specialists. We specialize in sewing premium blouses with impeccable quality.`,
                    )}
                </p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 pt-6">
                <div className="text-center">
                  <div
                    className="text-3xl md:text-4xl font-heading font-bold gradient-text-primary"
                    style={getTextStyle(siteContent, "about.stat1.value")}
                  >
                    {stat1Value || "15+"}
                  </div>
                  <div
                    className="text-sm text-muted-foreground mt-2"
                    style={getTextStyle(siteContent, "about.stat1.label")}
                  >
                    {stat1Label || t("лет опыта", "years experience")}
                  </div>
                </div>
                <div className="text-center">
                  <div
                    className="text-3xl md:text-4xl font-heading font-bold gradient-text-primary"
                    style={getTextStyle(siteContent, "about.stat2.value")}
                  >
                    {stat2Value || "500+"}
                  </div>
                  <div
                    className="text-sm text-muted-foreground mt-2"
                    style={getTextStyle(siteContent, "about.stat2.label")}
                  >
                    {stat2Label || t("проектов", "projects")}
                  </div>
                </div>
                <div className="text-center">
                  <div
                    className="text-3xl md:text-4xl font-heading font-bold gradient-text-primary"
                    style={getTextStyle(siteContent, "about.stat3.value")}
                  >
                    {stat3Value || "50+"}
                  </div>
                  <div
                    className="text-sm text-muted-foreground mt-2"
                    style={getTextStyle(siteContent, "about.stat3.label")}
                  >
                    {stat3Label || t("сотрудников", "employees")}
                  </div>
                </div>
              </div>
            </div>
          </ScrollAnimation>
        </div>
      </div>
    </section>
  );
}
