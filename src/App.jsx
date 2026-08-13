import { useState, useEffect } from "react";
import logoPixea from "./assets/logo-pixea.png";
import heroPixea from "./assets/auto.jpg";
import viniloCorte1 from "./assets/vinilocorte1.jpg";
import viniloCorte2 from "./assets/vinilocorte2.jpg"
import viniloCorte3 from "./assets/vinilocorte3.jpg"




export default function App() {
  const [selectedImages, setSelectedImages] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [carouselIndexes, setCarouselIndexes] = useState({});
  const [hoveredItem, setHoveredItem] = useState(null);

  const sections = [
    {
      title: "Vinilos",
      description:
        "Soluciones en vinilo para vidrieras, vehículos y cartelería comercial.",

      items: [
        {
          title: "Vinilo de corte – Ideal para logos y textos",
          
          images: [
          
            viniloCorte1,
            viniloCorte2,
            viniloCorte3,

            
          ]
        },
        {
          title: "Vinilo impreso – Diseños personalizados",
          images: [
            "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=1200&q=80",
            "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1200&q=80"
          ]
        },
        {
          title: "Microperforado – Para vidrios sin perder visibilidad",
          images: [
            "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80",
            "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200&q=80"
          ]
        },
        {
          title: "Esmerilado – Privacidad con estilo",
          images: [
            "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1200&q=80",
            "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80"
          ]
        },
        {
          title: "Reflectivo – Máxima visibilidad",
          images: [
            "https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=1200&q=80",
            "https://images.unsplash.com/photo-1516321497487-e288fb19713f?w=1200&q=80"
          ]
        }
      ]
    },

    {
      title: "Cartelería Comercial",
      description:
        "Carteles y frentes comerciales para potenciar tu negocio.",

      items: [
        {
          title: "Carteles luminosos",
          images: [
            "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1200&q=80",
            "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?w=1200&q=80"
          ]
        },
        {
          title: "Letras corpóreas",
          images: [
            "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80",
            "https://images.unsplash.com/photo-1497366858526-0766cadbe8fa?w=1200&q=80"
          ]
        },
        {
          title: "Backlight y Frontlight",
          images: [
            "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1200&q=80",
            "https://images.unsplash.com/photo-1497366412874-3415097a27e7?w=1200&q=80"
          ]
        },
        {
          title: "Frentes comerciales",
          images: [
            "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1200&q=80",
            "https://images.unsplash.com/photo-1517502884422-41eaead166d4?w=1200&q=80"
          ]
        }
      ]
    },

    {
      title: "Ploteo Vehicular",
      description:
        "Convertimos tu vehículo en publicidad móvil profesional.",

      items: [
        {
          title: "Ploteo parcial o completo",
          images: [
            "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200&q=80",
            "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1200&q=80"
          ]
        },
        {
          title: "Autos y camionetas",
          images: [
            "https://images.unsplash.com/photo-1542365887-1149961dccc7?w=1200&q=80",
            "https://images.unsplash.com/photo-1502877338535-766e1452684a?w=1200&q=80"
          ]
        },
        {
          title: "Furgones comerciales",
          images: [
            "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=1200&q=80",
            "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200&q=80"
          ]
        },
        {
          title: "Diseños personalizados",
          images: [
            "https://images.unsplash.com/photo-1502877338535-766e1452684a?w=1200&q=80",
            "https://images.unsplash.com/photo-1542365887-1149961dccc7?w=1200&q=80"
          ]
        }
      ]
    }
  ];

  const openGallery = (imgs, startIndex = 0) => {
    setSelectedImages(imgs);
    setCurrentIndex(startIndex);
  };

  const closeGallery = () => {
    setSelectedImages(null);
    setCurrentIndex(0);
  };

  const nextImage = (e) => {
    e.stopPropagation();

    setCurrentIndex((prev) =>
      prev === selectedImages.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = (e) => {
    e.stopPropagation();

    setCurrentIndex((prev) =>
      prev === 0 ? selectedImages.length - 1 : prev - 1
    );
  };

  const nextCarousel = (sectionIndex, totalImages) => {
    setCarouselIndexes((prev) => ({
      ...prev,
      [sectionIndex]:
        prev[sectionIndex] === totalImages - 1
          ? 0
          : (prev[sectionIndex] || 0) + 1
    }));
  };

  const prevCarousel = (sectionIndex, totalImages) => {
    setCarouselIndexes((prev) => ({
      ...prev,
      [sectionIndex]:
        (prev[sectionIndex] || 0) === 0
          ? totalImages - 1
          : prev[sectionIndex] - 1
    }));
  };

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") closeGallery();
    };

    window.addEventListener("keydown", handleKey);

    return () => {
      window.removeEventListener("keydown", handleKey);
    };
  }, []);

  return (
    <div
      style={{
        background: "#0f0f0f",
        color: "white",
        minHeight: "100vh",
        fontFamily: "Arial, sans-serif"
      }}
    >







<section
  style={{
    position: "relative",
    height: "100vh",
    overflow: "hidden",
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
  }}
>
  {/* Imagen única */}
  <div
    style={{
      position: "absolute",
      inset: 0,
      backgroundImage: `url(${heroPixea})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      filter: "grayscale(70%) brightness(0.45)",
      animation:
        "heroZoom 10s ease-in-out infinite alternate"
    }}
  />

{/* Color dinámico premium */}
<div
  style={{
    position: "absolute",
    inset: 0,
    background:
      "linear-gradient(135deg, rgba(139,92,246,.25), rgba(6,182,212,.18), rgba(132,204,22,.18))",
    mixBlendMode: "color",
    animation:
      "heroGradient 18s ease-in-out infinite alternate"
  }}

  />

  {/* Overlay oscuro */}
  <div
    style={{
      position: "absolute",
      inset: 0,
      background:
        "linear-gradient(to bottom, rgba(0,0,0,.20), rgba(0,0,0,.60))"
    }}
  />

<div
  style={{
    position: "relative",
    zIndex: 2,
    textAlign: "center",
    padding: "40px 30px",
    width: "100%",
    maxWidth: "820px",
    animation: "fadeHero 1.2s ease"
  }}
>
  <h1
    style={{
      fontSize: "clamp(48px, 6vw, 82px)",
      fontWeight: "800",
      color: "white",
      letterSpacing: "3px",
      margin: "0 0 8px 0",
      lineHeight: "1",
      textShadow: "0 3px 20px rgba(0,0,0,.45)"
    }}
  >
    PIXEA
  </h1>

  <h2
    style={{
      fontSize: "clamp(18px, 2vw, 30px)",
      fontWeight: "500",
      color: "#f3f4f6",
      margin: "0 0 18px 0",
      letterSpacing: "0.5px"
    }}
  >
    Cartelería Comercial & Diseño
  </h2>

  <div
    style={{
      width: "160px",
      height: "3px",
      margin: "0 auto 24px",
      borderRadius: "999px",
      background:
        "linear-gradient(90deg,#8b5cf6,#06b6d4,#84cc16)"
    }}
  />

  <p
    style={{
      fontSize: "clamp(16px,1.2vw,20px)",
      color: "#e5e7eb",
      maxWidth: "640px",
      margin: "0 auto 30px",
      lineHeight: "1.7",
      fontWeight: "300"
    }}
  >
    Vinilos, cartelería, ploteos e impresión
    para hacer destacar tu negocio.
  </p>

  <div
    style={{
      display: "flex",
      justifyContent: "center",
      gap: "16px",
      flexWrap: "wrap"
    }}
  >
    <a
      href="https://wa.me/5493510000000"
      style={{
        padding: "14px 28px",
        borderRadius: "14px",
        textDecoration: "none",
        background: "#25D366",
        color: "white",
        fontWeight: "600",
        fontSize: "16px",
        boxShadow:
          "0 4px 18px rgba(37,211,102,.25)",
        transition: "0.25s ease"
      }}
    >
      WhatsApp
    </a>

    <a
      href="mailto:contacto@pixea.com"
      style={{
        padding: "14px 28px",
        borderRadius: "14px",
        textDecoration: "none",
        background: "#2563eb",
        color: "white",
        fontWeight: "600",
        fontSize: "16px",
        boxShadow:
          "0 4px 18px rgba(37,99,235,.25)",
        transition: "0.25s ease"
      }}
    >
      Email
    </a>
  </div>
</div>

  <style>
    {`
      @keyframes heroZoom {
        from {
          transform: scale(1);
        }
        to {
          transform: scale(1.08);
        }
      }

      @keyframes heroGradient {
        0% {
          filter: hue-rotate(0deg) saturate(1);
          opacity: .12;
        }
      
        20% {
          filter: hue-rotate(45deg) saturate(1.4);
          opacity: .28;
        }
      
        40% {
          filter: hue-rotate(95deg) saturate(1.8);
          opacity: .32;
        }
      
        60% {
          filter: hue-rotate(160deg) saturate(1.5);
          opacity: .28;
        }
      
        80% {
          filter: hue-rotate(220deg) saturate(1.8);
          opacity: .30;
        }
      
        100% {
          filter: hue-rotate(300deg) saturate(1.2);
          opacity: .14;
        }
      }
      @keyframes fadeHero {
        from {
          opacity: 0;
          transform: translateY(20px);
        }

        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
    `}
  </style>
</section>






      <section style={{ padding: "70px 20px" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <h2 style={{ fontSize: "45px", textAlign: "center" }}>
            Nuestros Servicios
          </h2>


          

          {sections.map((section, sectionIndex) => {
            const allImages = section.items.flatMap(
              (item) => item.images
            );

            const currentCarouselIndex =
              carouselIndexes[sectionIndex] || 0;

            return (
              <div
                key={sectionIndex}
                style={{
                  background: "#1a1a1a",
                  marginBottom: "40px",
                  borderRadius: "20px",
                  overflow: "hidden",
                  transition: "0.3s ease",
                  boxShadow:
                    "0 8px 25px rgba(0,0,0,0.25)"
                }}
              >
                <div style={{ position: "relative" }}>
                  <img
                    src={allImages[currentCarouselIndex]}
                    alt={section.title}
                    onClick={() =>
                      openGallery(
                        allImages,
                        currentCarouselIndex
                      )
                    }
                    style={{
                      width: "100%",
                      height: "350px",
                      objectFit: "cover",
                      cursor: "pointer"
                    }}
                  />

                  <button
                    onClick={() =>
                      prevCarousel(
                        sectionIndex,
                        allImages.length
                      )
                    }
                    style={{
                      position: "absolute",
                      left: "15px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      fontSize: "30px",
                      background: "rgba(0,0,0,0.45)",
                      color: "white",
                      border: "none",
                      borderRadius: "50%",
                      width: "50px",
                      height: "50px",
                      cursor: "pointer",
                      backdropFilter: "blur(6px)"
                    }}
                  >
                    ‹
                  </button>

                  <button
                    onClick={() =>
                      nextCarousel(
                        sectionIndex,
                        allImages.length
                      )
                    }
                    style={{
                      position: "absolute",
                      right: "15px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      fontSize: "30px",
                      background: "rgba(0,0,0,0.45)",
                      color: "white",
                      border: "none",
                      borderRadius: "50%",
                      width: "50px",
                      height: "50px",
                      cursor: "pointer",
                      backdropFilter: "blur(6px)"
                    }}
                  >
                    ›
                  </button>
                </div>

                <div style={{ padding: "30px" }}>
                  <h3
                    style={{
                      fontSize: "35px",
                      color: "#06b6d4",
                      textAlign: "center"
                    }}
                  >
                    {section.title}
                  </h3>

                  <p
                    style={{
                      color: "#9adcf5",
                      marginBottom: "28px",
                      textAlign: "center",
                      fontSize: "22px",
                      fontWeight: "500",
                      lineHeight: "1.6"
                    }}
                  >
                    {section.description}
                  </p>

                  <ul
                    style={{
                      listStyle: "none",
                      padding: 0
                    }}
                  >
                    {section.items.map((item, i) => {
                      const isHovered =
                        hoveredItem === `${sectionIndex}-${i}`;

                      return (
                        <li
                          key={i}
                          onClick={() =>
                            openGallery(item.images)
                          }
                          onMouseEnter={() =>
                            setHoveredItem(
                              `${sectionIndex}-${i}`
                            )
                          }
                          onMouseLeave={() =>
                            setHoveredItem(null)
                          }
                          style={{
                            marginBottom: "14px",
                            cursor: "pointer",
                            color: isHovered
                              ? "#fff"
                              : "#ddd",
                            textAlign: "center",
                            padding: "16px",
                            borderRadius: "14px",
                            transition:
                              "all 0.25s ease",
                            background: isHovered
                              ? "rgba(6,182,212,0.12)"
                              : "rgba(255,255,255,0.03)",
                            border:
                              "1px solid rgba(255,255,255,0.06)",
                            fontSize: "18px",
                            fontWeight: "500",
                            transform: isHovered
                              ? "scale(1.06)"
                              : "scale(1)",
                            boxShadow: isHovered
                              ? "0 0 18px rgba(6,182,212,0.35)"
                              : "none",
                            textShadow: isHovered
                              ? "0 0 12px rgba(255,255,255,0.35)"
                              : "none"
                          }}
                        >
                          {item.title}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </section>
      <footer
  style={{
    marginTop: "80px",
    padding: "70px 20px 40px",
    background: "#0b0b0b",
    borderTop: "1px solid rgba(255,255,255,0.08)",
    textAlign: "center"
  }}
>

    
  <h2
    style={{
      fontSize: "34px",
      color: "#06b6d4",
      marginBottom: "20px",
      letterSpacing: "2px"
    }}    
  >
    
    <img
  src={logoPixea}
  alt="PIXEA"
  style={{
    width: "400px",
    height: "auto"
  }}
/>
  
  </h2>

  <p
    style={{
      color: "#9ca3af",
      marginBottom: "30px",
      fontSize: "16px"
    }}
  >
    Cartelería Comercial & Diseño
  </p>

  <div
  
    style={{
      display: "flex",
      justifyContent: "center",
      gap: "18px"
    }}
  >


    {/* footer */}

    <a
  href="https://wa.me/5493510000000"
  
  
  style={iconStyle("#25D366")}
  onMouseEnter={(e) => {
    e.currentTarget.style.transform = "scale(1.2)";
    e.currentTarget.style.background = "rgba(37,211,102,0.15)";
    e.currentTarget.style.color = "#25D366";
  }}
  onMouseLeave={(e) => {
    e.currentTarget.style.transform = "scale(1)";
    e.currentTarget.style.background = "rgba(255,255,255,0.04)";
    e.currentTarget.style.color = "white";
  }}
>
  <IconWhatsApp />
</a>

<a
  href="mailto:contacto@pixea.com"
  style={iconStyle("#EA4335")}
  onMouseEnter={(e) => {
    e.currentTarget.style.transform = "scale(1.2)";
    e.currentTarget.style.background = "rgba(234,67,53,0.15)";
    e.currentTarget.style.color = "#EA4335";
  }}
  onMouseLeave={(e) => {
    e.currentTarget.style.transform = "scale(1)";
    e.currentTarget.style.background = "rgba(255,255,255,0.04)";
    e.currentTarget.style.color = "white";
  }}
>
  <IconMail />
</a>

<a
  href="https://instagram.com"
  style={iconStyle("#E1306C")}
  onMouseEnter={(e) => {
    e.currentTarget.style.transform = "scale(1.2)";
    e.currentTarget.style.background = "rgba(225,48,108,0.15)";
    e.currentTarget.style.color = "#E1306C";
  }}
  onMouseLeave={(e) => {
    e.currentTarget.style.transform = "scale(1)";
    e.currentTarget.style.background = "rgba(255,255,255,0.04)";
    e.currentTarget.style.color = "white";
  }}
>
  <IconInstagram />
</a>

<a
  href="https://facebook.com"
  style={iconStyle("#1877F2")}
  onMouseEnter={(e) => {
    e.currentTarget.style.transform = "scale(1.2)";
    e.currentTarget.style.background = "rgba(24,119,242,0.15)";
    e.currentTarget.style.color = "#1877F2";
  }}
  onMouseLeave={(e) => {
    e.currentTarget.style.transform = "scale(1)";
    e.currentTarget.style.background = "rgba(255,255,255,0.04)";
    e.currentTarget.style.color = "white";
  }}
>
  <IconFacebook />
</a>



    
  </div>

  <p
  style={{
    marginTop: "25px",
    fontSize: "13px",
    color: "rgba(255,255,255,0.4)",
    letterSpacing: "0.5px"
  }}
>
  © {new Date().getFullYear()} PIXEA. Todos los derechos reservados.
</p>
</footer>
      {selectedImages && (
        <div
          onClick={closeGallery}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "rgba(0,0,0,0.85)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 999
          }}
        >
          <button
            onClick={prevImage}
            style={{
              position: "absolute",
              left: "20px",
              fontSize: "30px",
              background: "none",
              color: "white",
              border: "none",
              cursor: "pointer"
            }}
          >
            ‹
          </button>

          <img
            src={selectedImages[currentIndex]}
            alt="trabajo"
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: "90%",
              maxHeight: "90%",
              borderRadius: "10px"
            }}
          />

          <button
            onClick={nextImage}
            style={{
              position: "absolute",
              right: "20px",
              fontSize: "30px",
              background: "none",
              color: "white",
              border: "none",
              cursor: "pointer"
            }}
          >
            ›
          </button>


          
        </div>
      )}
    </div>

  );
  
}

const iconStyle = (color) => ({
  width: "58px",
  height: "58px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  borderRadius: "16px",
  background: "rgba(255,255,255,0.04)",
  border: "1px solid rgba(255,255,255,0.08)",
  cursor: "pointer",
  transition: "all 0.25s ease",
  color: "white"
});


const IconWhatsApp = () => (
  <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20.5 11.5a8.5 8.5 0 01-14.9 5.6L4 20l2.9-.9a8.5 8.5 0 1113.6-7.6z" />
    <path d="M9 10c.5 2 2.5 4 4.5 4.5" />
  </svg>
);

const IconMail = () => (
  <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="M3 7l9 6 9-6" />
  </svg>
);

const IconInstagram = () => (
  <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="6" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1.2" />
  </svg>
);

const IconFacebook = () => (
  <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 3h-2a4 4 0 00-4 4v3H6v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
  </svg>
);
























