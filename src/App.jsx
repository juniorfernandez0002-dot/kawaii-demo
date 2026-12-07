import React, { useState, useCallback, useEffect, useRef, lazy, Suspense } from 'react';
import { motion as Motion } from 'framer-motion';
import Navbar from './components/layout/Navbar';
import HeroBanner from './components/ui/HeroBanner';
import ProductGrid from './components/shop/ProductGrid';
import Notification from './components/ui/Notification';
import TransitionCurtain from './components/ui/TransitionCurtain';
import Footer from './components/layout/Footer';
import { playArigatoSound } from './utils/sound';

const CustomCursor = lazy(() => import('./components/ui/CustomCursor'));
const CartDrawer = lazy(() => import('./components/cart/CartDrawer'));
const TiendaPage = lazy(() => import('./components/ui/TiendaPage'));
const NosotrosPage = lazy(() => import('./components/ui/NosotrosPage'));
const ContactoPage = lazy(() => import('./components/ui/ContactoPage'));

const getHasFinePointer = () =>
  typeof window !== 'undefined'
    ? window.matchMedia('(pointer: fine)').matches
    : false;

function App() {
  const [view, setView] = useState('main'); // 'main' | 'popular'
  const [navActive, setNavActive] = useState('inicio'); // 'inicio' | 'tienda' | 'popular'
  const [activeCategory, setActiveCategory] = useState('TODO');
  const [vipOnly, setVipOnly] = useState(false);

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [showNotif, setShowNotif] = useState(false);
  const [notifMsg, setNotifMsg] = useState('PRODUCTO AÑADIDO A TU BOLSA');
  const [isDucking, setIsDucking] = useState(false);
  const [hasFinePointer, setHasFinePointer] = useState(getHasFinePointer);
  const [warpData, setWarpData] = useState(null);
  const [catalogHighlight, setCatalogHighlight] = useState(false);

  const inicioRef = useRef(null);
  const tiendaRef = useRef(null);
  const warpTimerRef = useRef(null);

  const triggerWarp = useCallback((data, onMidpoint) => {
    if (warpTimerRef.current) clearTimeout(warpTimerRef.current);
    setWarpData(data);

    setTimeout(() => {
      onMidpoint?.();
    }, 110);

    warpTimerRef.current = setTimeout(() => {
      setWarpData(null);
    }, 480);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view]);

  useEffect(() => {
    const media = window.matchMedia('(pointer: fine)');
    const onChange = (e) => setHasFinePointer(e.matches);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  const triggerNotification = useCallback((productName) => {
    // Dispara sonido sincronizado directamente con el clic del usuario
    playArigatoSound();
    const label = productName
      ? productName.toUpperCase()
      : 'PRODUCTO AÑADIDO A TU BOLSA';
    setNotifMsg(label);
    setShowNotif(false);
    setTimeout(() => setShowNotif(true), 15);
  }, []);

  const scrollToCatalog = useCallback(
    (category = 'TODO', onlyVip = false) => {
      const payload =
        category === 'K-POP'
          ? {
              lead: 'K-POP',
              accent: 'ZONE ★',
              subtitle: 'Filtrando drops K-Pop · Stock real en Perú',
            }
          : onlyVip
            ? {
                lead: 'DROPS',
                accent: 'VIP ★',
                subtitle: 'Cargando lanzamientos exclusivos en Perú',
              }
            : {
                lead: 'KAWAII',
                accent: 'DROP',
                subtitle: 'Cargando catálogo · Snacks y K-Pop en Perú',
              };

      triggerWarp(payload, () => {
        setView('main');
        setNavActive('tienda');
        setActiveCategory(category);
        setVipOnly(onlyVip);

        setTimeout(() => {
          tiendaRef.current?.scrollIntoView({ behavior: 'smooth' });
          setCatalogHighlight(true);
          setTimeout(() => setCatalogHighlight(false), 900);
        }, 60);
      });
    },
    [triggerWarp]
  );

  const navegarA = useCallback(
    (destino) => {
      if (destino === 'mejor') {
        triggerWarp(
          {
            lead: 'TOP',
            accent: 'SEMANAL',
            subtitle: 'Cargando favoritos y ofertas exclusivas',
          },
          () => {
            setView('popular');
            setNavActive('popular');
          }
        );
        return;
      }

      if (destino === 'tienda') {
        scrollToCatalog('TODO', false);
        return;
      }

      if (destino === 'nosotros') {
        setView('nosotros');
        setNavActive('nosotros');
        return;
      }

      if (destino === 'contacto') {
        setView('contacto');
        setNavActive('contacto');
        return;
      }

      setView('main');
      setNavActive('inicio');
      setTimeout(() => {
        inicioRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
    },
    [scrollToCatalog, triggerWarp]
  );

  return (
    <div className="relative min-h-screen w-full flex flex-col selection:bg-[#EA7362] selection:text-white overflow-x-clip kawaii-store-editorial">
      {hasFinePointer && (
        <Suspense fallback={null}>
          <CustomCursor />
        </Suspense>
      )}

      {/* CORTINA EDITORIAL EN TRANSICIÓN A TIENDA / TOP SEMANAL */}
      <TransitionCurtain warpData={warpData} />

      <Notification
        message={notifMsg}
        isVisible={showNotif}
        onClose={() => setShowNotif(false)}
        onPlaySound={(state) => setIsDucking(state)}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <Suspense fallback={null}>
        <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      </Suspense>

      <Navbar
        onOpenCart={() => setIsCartOpen(true)}
        isDucking={isDucking}
        onNavigate={navegarA}
        currentPage={navActive}
      />

      <div className="flex-grow w-full relative">
        {view === 'main' ? (
          <div key="main-page">
            <div ref={inicioRef} className="min-h-[calc(100svh-59px)] flex flex-col justify-between">
              <HeroBanner
                onBuyNow={() => scrollToCatalog('TODO', false)}
                onSelectKpop={() => scrollToCatalog('K-POP', false)}
                onQuickAdd={triggerNotification}
              />

              {/* CINTA DIVISORIA AMARILLA ANCLADA AL PIE DEL PRIMER PLANO */}
              <div className="w-full bg-[#FFD600] border-y border-[#FACC15]/80 py-2.5 overflow-hidden select-none shadow-sm shrink-0">
                <Motion.div
                  className="flex whitespace-nowrap gap-10 will-change-transform items-center"
                  animate={{ x: ['0%', '-50%'] }}
                  transition={{ repeat: Infinity, duration: 24, ease: 'linear' }}
                >
                  {[
                    '50% OFF RAMEN',
                    '東京・ソウル直送',
                    'ENVÍO GRATIS +S/120',
                    'K-POP NEW DROP',
                    '激安セール!!',
                    '50% OFF RAMEN',
                    '東京・ソウル直送',
                    'ENVÍO GRATIS +S/120',
                    'K-POP NEW DROP',
                    '激安セール!!',
                  ].map((label, i) => (
                    <span
                      key={i}
                      className="text-sm sm:text-base font-extrabold uppercase tracking-wide text-[#1E2235] flex items-center gap-6"
                    >
                      <span>{label}</span>
                      <span className="text-[#FF5733] text-base">★</span>
                    </span>
                  ))}
                </Motion.div>
              </div>
            </div>

            <main className="max-w-7xl mx-auto pb-16 px-3 sm:px-4">
              <div id="catalogo" ref={tiendaRef} className="scroll-mt-20 pt-10 md:pt-14">
                <ProductGrid
                  onAddToCart={triggerNotification}
                  activeCategory={activeCategory}
                  onSelectCategory={setActiveCategory}
                  vipOnly={vipOnly}
                  onToggleVip={() => setVipOnly((prev) => !prev)}
                  onClearVip={() => setVipOnly(false)}
                  isHighlighted={catalogHighlight}
                />
              </div>
            </main>
          </div>
        ) : (
          <Suspense fallback={null}>
            {view === 'popular' ? (
              <TiendaPage
                onNavigate={navegarA}
                triggerNotification={triggerNotification}
              />
            ) : view === 'nosotros' ? (
              <NosotrosPage onNavigate={navegarA} />
            ) : (
              <ContactoPage onNavigate={navegarA} />
            )}
          </Suspense>
        )}
      </div>

      <Footer />
    </div>
  );
}

export default App;
