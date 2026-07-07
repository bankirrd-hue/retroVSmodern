import React, { useState, useEffect, useRef, MouseEvent } from 'react';

// --- ТИПЛАР ВА ИНТЕРФЕЙСЛАР ---
type MenuType = 'home' | 'news' | 'music' | 'clips' | 'ai-videos' | 'gallery' | 'about' | 'contact';
type NewsType = 'text' | 'audio' | 'video';
type MusicCategory = 'uzb-mix' | 'foreign' | 'wedding';
type GalleryCategory = 'nature' | 'travel' | 'family';

interface Language { 
  code: string; 
  name: string; 
  phoneCode: string; 
  placeholder: string;
}

export default function App() {
  // --- СТЕЙТЛАР ---
  const [currentMenu, setCurrentMenu] = useState<MenuType>('home');
  const [newsTab, setNewsTab] = useState<NewsType>('text');
  const [musicTab, setMusicTab] = useState<MusicCategory>('uzb-mix');
  const [galleryTab, setGalleryTab] = useState<GalleryCategory>('nature');

  // 18 та тил ва уларга мос телефон кодлари (Мамлакатга қараб автомат ўзгаради)
  const languages: Language[] = [
    { code: 'uz', name: 'Oʻzbekча', phoneCode: '+998', placeholder: ' (XX) XXX-XX-XX' },
    { code: 'en', name: 'English', phoneCode: '+1', placeholder: ' (XXX) XXX-XXXX' },
    { code: 'ru', name: 'Русский', phoneCode: '+7', placeholder: ' (XXX) XXX-XX-XX' },
    { code: 'tr', name: 'Türkçe', phoneCode: '+90', placeholder: ' (XXX) XXX-XXXX' },
    { code: 'de', name: 'Deutsch', phoneCode: '+49', placeholder: ' XXX XXXXXXX' },
    { code: 'fr', name: 'Français', phoneCode: '+33', placeholder: ' X XX XX XX XX' },
    { code: 'es', name: 'Español', phoneCode: '+34', placeholder: ' XXX XXX XXX' },
    { code: 'it', name: 'Italiano', phoneCode: '+39', placeholder: ' XXX XXXXXXX' },
    { code: 'ar', name: 'العربية', phoneCode: '+966', placeholder: ' X XXXX XXXX' },
    { code: 'zh', name: '中文', phoneCode: '+86', placeholder: ' XXX XXXX XXXX' },
    { code: 'ja', name: '日本語', phoneCode: '+81', placeholder: ' XX XXXX XXXX' },
    { code: 'ko', name: '한국어', phoneCode: '+82', placeholder: ' XX XXXX XXXX' },
    { code: 'fa', name: 'فارسی', phoneCode: '+98', placeholder: ' XXX XXX XXXX' },
    { code: 'pl', name: 'Polski', phoneCode: '+48', placeholder: ' XXX XXX XXX' },
    { code: 'nl', name: 'Nederlands', phoneCode: '+31', placeholder: ' X XXXXXXXX' },
    { code: 'pt', name: 'Português', phoneCode: '+351', placeholder: ' XXX XXX XXX' },
    { code: 'hi', name: 'हिन्दी', phoneCode: '+91', placeholder: ' XXXXX XXXXX' },
    { code: 'uk', name: 'Українська', phoneCode: '+380', placeholder: ' (XX) XXX XX XX' }
  ];

  // Тилни LocalStorage'дан ўқиш
  const [currentLang, setCurrentLang] = useState<string>(() => {
    return localStorage.getItem('site_lang') || 'uz';
  });

  // Танланган тил объектини аниқлаш
  const activeLangObj = languages.find(l => l.code === currentLang) || languages[0];

  // Алоқа формаси стейтлари
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactMessage, setContactMessage] = useState('');

  // Драг Сплит-скрин ва Курсор стейтлари
  const [sliderPos, setSliderPos] = useState<number>(50); 
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [isHoveringModern, setIsHoveringModern] = useState<boolean>(false);
  const [isDragging, setIsDragging] = useState<boolean>(false);

  // Скелетон лоадер ва Параллакс стейтлари
  const [isLoadingContent, setIsLoadingContent] = useState<boolean>(false);
  const [scrollY, setScrollY] = useState<number>(0);

  const containerRef = useRef<HTMLDivElement>(null);

  // Тилни сақлаш
  const handleLangChange = (langCode: string) => {
    setCurrentLang(langCode);
    localStorage.setItem('site_lang', langCode);
    setContactPhone(''); // Тил алмашганда телефон майдонини тозалаш
  };

  // Сичқонча ва Скролл кузатувчиси
  useEffect(() => {
    const handleMouseMove = (e: globalThis.MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const xInContainer = e.clientX - rect.left;
        setIsHoveringModern(xInContainer > (rect.width * sliderPos) / 100);
      }
    };
    const handleScroll = () => setScrollY(window.scrollY);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [sliderPos]);

  // Драг ҳаракати
  const handleContainerMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!isDragging || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPos(percentage);
  };

  const handleMenuChange = (menu: MenuType) => {
    setIsLoadingContent(true);
    setCurrentMenu(menu);
    setTimeout(() => setIsLoadingContent(false), 600);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    const fullPhoneNumber = `${activeLangObj.phoneCode} ${contactPhone}`;
    console.log("Юборилди:", { name: contactName, phone: fullPhoneNumber, message: contactMessage });
    alert("Хабарингиз сайт яратувчисига тўғридан-тўғри юборилди!");
    setContactName(''); setContactPhone(''); setContactMessage('');
  };

  return (
    <div 
      ref={containerRef}
      onMouseMove={handleContainerMouseMove}
      onMouseUp={() => setIsDragging(false)}
      onMouseLeave={() => setIsDragging(false)}
      style={{...styles.appContainer, cursor: 'none'}}
    >
      {/* ================= 1. ИККИ ХИЛ СИЧҚОНЧА КУРСОР ЭФФЕКТИ ================= */}
      <div style={{
        ...styles.customCursor,
        left: `${cursorPos.x}px`,
        top: `${cursorPos.y}px`,
        backgroundColor: isHoveringModern ? '#00fff2' : '#ffaa00',
        boxShadow: isHoveringModern ? '0 0 15px #00fff2, 0 0 30px #00fff2' : 'none',
        borderRadius: isHoveringModern ? '50%' : '0px', 
        border: isHoveringModern ? 'none' : '2px solid #553300',
        width: isHoveringModern ? '12px' : '10px',
        height: isHoveringModern ? '12px' : '10px',
        transform: 'translate(-50%, -50%)',
      }} />

      {/* ================= 2. ЮҚОРИ АСОСИЙ ПАНЕЛ ================= */}
      <header style={styles.header}>
        <div style={styles.logo}>RETRO & MODERN</div>
        
        {/* Ижтимоий тармоқлар интеграцияси */}
        <div style={styles.socialIcons}>
          <a href="https://youtube.com" target="_blank" rel="noreferrer" style={{...styles.socialBtn, backgroundColor: '#FF0000'}}>YouTube</a>
          <a href="https://t.me" target="_blank" rel="noreferrer" style={{...styles.socialBtn, backgroundColor: '#229ED9'}}>Telegram</a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer" style={{...styles.socialBtn, backgroundColor: '#E1306C'}}>Instagram</a>
          <a href="https://facebook.com" target="_blank" rel="noreferrer" style={{...styles.socialBtn, backgroundColor: '#1877F2'}}>Facebook</a>
          <a href="https://likee.video" target="_blank" rel="noreferrer" style={{...styles.socialBtn, backgroundColor: '#FF5A5F'}}>Likee</a>
          <a href="https://t.me" target="_blank" rel="noreferrer" style={{...styles.socialBtn, backgroundColor: '#0088cc', border: '1px solid #00fff2'}} title="Сув белгиси орқали юклаш">🤖 TG Бот</a>
        </div>

        {/* Навбатдаги Тил тугмаси ва PWA */}
        <div style={{display: 'flex', alignItems: 'center', gap: '15px'}}>
          <button onClick={() => alert("PWA: Илова компьютерга ёки телефонга ўрнатилмоқда...")} style={styles.pwaBtn}>📥 Юклаб олиш</button>
          <select value={currentLang} onChange={(e) => handleLangChange(e.target.value)} style={styles.langSelect}>
            {languages.map((lang) => (
              <option key={lang.code} value={lang.code}>{lang.name}</option>
            ))}
          </select>
        </div>
      </header>

      {/* ================= 3. МЕНЮ БЛОГЛАРИ ================= */}
      <nav style={styles.mainNav}>
        {(['home', 'news', 'music', 'clips', 'ai-videos', 'gallery', 'about', 'contact'] as MenuType[]).map((menu) => (
          <button 
            key={menu} 
            onClick={() => handleMenuChange(menu)}
            style={{
              ...styles.navItem, 
              borderBottom: currentMenu === menu ? '3px solid #00fff2' : '3px solid transparent',
              color: currentMenu === menu ? '#00fff2' : '#fff'
            }}
          >
            {menu === 'home' && 'Бош саҳифа'}
            {menu === 'news' && 'Янгиликлар'}
            {menu === 'music' && 'Мусиқалар олами'}
            {menu === 'clips' && 'Клиплар олами'}
            {menu === 'ai-videos' && 'AI ёрдамида яратилган роликлар'}
            {menu === 'gallery' && 'Фотогалерея'}
            {menu === 'about' && 'Сайт ҳақида'}
            {menu === 'contact' && 'Биз билан алоқа'}
          </button>
        ))}
      </nav>

      {/* ================= 4. SPLIT-SCREEN ЭКРАН ВА ЁРҚИН МАНЗАРАЛАР ================= */}
      <main style={styles.splitMain}>
        
        {/* ЧАП ЯРМИ: РЕТРО УСЛУБ (Тоғлар, Гуллаган адир, жуфтлик ва болалар олами) */}
        <div style={{
          ...styles.retroHalf, 
          width: `${sliderPos}%`,
          backgroundPositionY: `${scrollY * 0.3}px` // Параллакс
        }}>
          <div style={styles.retroOverlay}>
            <div style={{...styles.badgeContainer, right: '20px', textAlign: 'right'}}>
              <span style={styles.retroText}>RETRO ERA</span>
            </div>
          </div>
        </div>

        {/* ЎНГ ЯРМИ: МОДЕРН УСЛУБ (Автомобиллар, одамлар, баланд бинолар, гавжум шаҳар) */}
        <div style={{
          ...styles.modernHalf, 
          width: `${100 - sliderPos}%`,
          backgroundPositionY: `${scrollY * 0.3}px` // Параллакс
        }}>
          <div style={styles.modernOverlay}>
            <div style={{...styles.badgeContainer, left: '20px', textAlign: 'left'}}>
              <span style={styles.modernText}>MODERN ERA</span>
            </div>
          </div>
        </div>

        {/* ДРАГ СЛАЙДЕР ЧИЗИҒИ */}
        <div 
          onMouseDown={() => setIsDragging(true)}
          style={{...styles.sliderDivider, left: `${sliderPos}%`}}
        >
          <div style={styles.sliderCenterButton}>↔</div>
        </div>

        {/* ================= 5. ИЧКИ ДИНАМИК КОНТЕНТ (ГЛАССМОРФИЗМ) ================= */}
        <div style={styles.contentLayer}>
          
          {isLoadingContent ? (
            /* Скелетон Лоадер Анимацияси */
            <div style={styles.skeletonCard}>
              <div style={styles.skeletonLineShort} />
              <div style={styles.skeletonGrid}><div style={styles.skeletonBlock} /><div style={styles.skeletonBlock} /></div>
              <div style={styles.skeletonLineLong} />
            </div>
          ) : (
            <>
              {/* БОШ САҲИФА */}
              {currentMenu === 'home' && (
                <div style={styles.glassCard}>
                  <h2 style={{color: '#00fff2'}}>Обуначилар ва Клиплар Статистикаси</h2>
                  <div style={styles.statsGrid}>
                    <div style={styles.statBox}>
                      <h4>Обуначилар сони (Рақам ва График)</h4>
                      <p style={styles.statNumber}>2,480,915 та</p>
                      <div style={styles.miniGraph}><div style={{width: '85%', height: '100%', background: 'linear-gradient(90deg, #ff0055, #00fff2)'}} /></div>
                    </div>
                    <div style={styles.statBox}>
                      <h4>Энг тренд клиплар кўрилиш сони</h4>
                      <p style={styles.statNumber}>18,240,500 марта</p>
                      <div style={styles.miniGraph}><div style={{width: '92%', height: '100%', background: 'linear-gradient(90deg, #7000ff, #00fff2)'}} /></div>
                    </div>
                  </div>
                  <div style={{marginTop: '20px', fontSize: '14px', color: '#ccc', lineHeight: '1.6'}}>
                    <p>📌 <strong>Энг охирги қўйилган клип:</strong> Замонавий Неон Йўналишлар (5 соат аввал)</p>
                    <p>📌 <strong>Энг аввал қўйилган клип:</strong> Ретро Классика 1980 (Архив)</p>
                  </div>
                </div>
              )}

              {/* ЯНГИЛИКЛАР */}
              {currentMenu === 'news' && (
                <div style={styles.glassCard}>
                  <h2>Янгиликлар Саҳифаси</h2>
                  <div style={styles.subMenuTabs}>
                    <button onClick={() => setNewsTab('text')} style={newsTab === 'text' ? styles.activeSubTab : styles.subTab}>Матнли Янгиликлар</button>
                    <button onClick={() => setNewsTab('audio')} style={newsTab === 'audio' ? styles.activeSubTab : styles.subTab}>Овозли Янгиликлар</button>
                    <button onClick={() => setNewsTab('video')} style={newsTab === 'video' ? styles.activeSubTab : styles.subTab}>Видео Янгиликлар</button>
                  </div>
                  <p style={{marginTop: '20px'}}>Танланган рукндаги энг сўнгги дунё ва ретро хабарлар муваффақиятли юкланди.</p>
                </div>
              )}

              {/* МУСИҚАЛАР ОЛАМИ */}
              {currentMenu === 'music' && (
                <div style={styles.glassCard}>
                  <h2>Мусиқалар олами (MP3 ва Клиплар)</h2>
                  <div style={styles.subMenuTabs}>
                    <button onClick={() => setMusicTab('uzb-mix')} style={musicTab === 'uzb-mix' ? styles.activeSubTab : styles.subTab}>Ўзбекча микс тароналар</button>
                    <button onClick={() => setMusicTab('foreign')} style={musicTab === 'foreign' ? styles.activeSubTab : styles.subTab}>Хориж қўшиқлари</button>
                    <button onClick={() => setMusicTab('wedding')} style={musicTab === 'wedding' ? styles.activeSubTab : styles.subTab}>Тўйбоб қўшиқлар</button>
                  </div>
                  <div style={{marginTop: '20px', background: 'rgba(255,255,255,0.05)', padding: '15px', borderRadius: '10px'}}>
                    <p>🎵 Ҳозирда тингланмоқда: <strong>{musicTab === 'uzb-mix' ? 'Энг сара ўзбекча тўплам 2026' : musicTab === 'foreign' ? 'Retro & Modern Foreign Synth' : 'Шўх Тўйбоб хитлари'}</strong></p>
                  </div>
                </div>
              )}

              {/* ФОТОГАЛЕРЕЯ */}
              {currentMenu === 'gallery' && (
                <div style={styles.glassCard}>
                  <h2>Фотогалерея рукни</h2>
                  <div style={styles.subMenuTabs}>
                    <button onClick={() => setGalleryTab('nature')} style={galleryTab === 'nature' ? styles.activeSubTab : styles.subTab}>Табиат</button>
                    <button onClick={() => setGalleryTab('travel')} style={galleryTab === 'travel' ? styles.activeSubTab : styles.subTab}>Саёҳат</button>
                    <button onClick={() => setGalleryTab('family')} style={galleryTab === 'family' ? styles.activeSubTab : styles.subTab}>Оила</button>
                  </div>
                  <p style={{marginTop: '20px'}}>Юқори тиниқликдаги (HD) ёрқин {galleryTab} фотосуратлар тўплами.</p>
                </div>
              )}

              {/* БИЗ БИЛАН АЛОҚА (Электрон почта ва манзилсиз, автомат кодли) */}
              {currentMenu === 'contact' && (
                <div style={styles.glassCard}>
                  <h2>Биз билан алоқа</h2>
                  <form onSubmit={handleSendMessage} style={styles.contactForm}>
                    <div style={styles.formGroup}>
                      <label style={styles.label}>Исмонгиз:</label>
                      <input type="text" value={contactName} onChange={(e) => setContactName(e.target.value)} required placeholder="Исмонгизни киритинг" style={styles.input} />
                    </div>
                    
                    <div style={styles.formGroup}>
                      <label style={styles.label}>Телефон рақамингиз:</label>
                      <div style={{display: 'flex', gap: '10px'}}>
                        <span style={styles.phoneCodeBadge}>{activeLangObj.phoneCode}</span>
                        <input 
                          type="tel" 
                          value={contactPhone} 
                          onChange={(e) => setContactPhone(e.target.value)} 
                          required 
                          placeholder={activeLangObj.placeholder} 
                          style={{...styles.input, flex: 1}} 
                        />
                      </div>
                    </div>

                    <div style={styles.formGroup}>
                      <label style={styles.label}>Мурожаатингиз (Максимум 250 белги):</label>
                      <textarea value={contactMessage} onChange={(e) => setContactMessage(e.target.value)} maxLength={250} rows={3} required placeholder="Хабарингизни бу ерга ёзинг..." style={styles.textarea} />
                      <div style={{textAlign: 'right', fontSize: '11px', color: contactMessage.length === 250 ? '#ff0055' : '#aaa'}}>
                        {contactMessage.length} / 250 белги
                      </div>
                    </div>

                    <button type="submit" style={styles.submitBtn}>Алоқага Чиқиш</button>
                  </form>
                </div>
              )}

              {/* ҚОЛГАН БЎЛИМЛАР УЧУН СТАНДАРТ ТАҚДИМОТ */}
              {(currentMenu === 'clips' || currentMenu === 'ai-videos' || currentMenu === 'about') && (
                <div style={styles.glassCard}>
                  <h2>{currentMenu === 'clips' ? 'Клиплар олами' : currentMenu === 'ai-videos' ? 'AI ёрдамида яратилган роликлар' : 'Сайт ҳақида маълумот'}</h2>
                  <p>Барча медиа материаллар ва видео роликлар тизимга муваффақиятли интеграция қилинган.</p>
                </div>
              )}
            </>
          )}

        </div>
      </main>

      {/* ================= 6. МУСИҚА УЧУН ШАФФОФ ПЛЕЕР ================= */}
      <div style={styles.floatingPlayer}>
        <div style={styles.playerEqualizer}>
          <div style={{...styles.eqBar, animation: 'eq 0.5s infinite alternate'}} />
          <div style={{...styles.eqBar, animation: 'eq 0.3s infinite alternate 0.1s'}} />
          <div style={{...styles.eqBar, animation: 'eq 0.7s infinite alternate 0.2s'}} />
        </div>
        <div style={{fontSize: '11px', color: '#fff'}}>
          <strong>RETRO & MODERN Мусиқа</strong><br/><span style={{color: '#00fff2'}}>Ижро этилмоқда</span>
        </div>
      </div>

      <style>{`
        @keyframes eq { 0% { height: 3px; } 100% { height: 18px; } }
        @keyframes pulseNeon { 0% { opacity: 0.4; } 100% { opacity: 0.9; } }
      `}</style>
    </div>
  );
}

// --- ИДЕАЛ ДИЗАЙН ВА ВИЗУАЛ СТИЛЛАР ---
const styles: { [key: string]: React.CSSProperties } = {
  appContainer: { display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: '#050505', color: '#fff', overflowX: 'hidden', position: 'relative', fontFamily: 'sans-serif' },
  customCursor: { position: 'fixed', pointerEvents: 'none', zIndex: 9999, transition: 'width 0.1s, height 0.1s, background-color 0.1s, border-radius 0.1s' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '15px 30px', background: 'rgba(10, 10, 10, 0.95)', backdropFilter: 'blur(15px)', borderBottom: '1px solid rgba(255, 255, 255, 0.1)', zIndex: 100 },
  logo: { fontSize: '22px', fontWeight: '900', letterSpacing: '1.5px', background: 'linear-gradient(45deg, #ff0055, #00fff2)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' },
  socialIcons: { display: 'flex', gap: '8px', flexWrap: 'wrap' },
  socialBtn: { padding: '5px 12px', borderRadius: '15px', color: '#fff', textDecoration: 'none', fontSize: '11px', fontWeight: 'bold', transition: 'transform 0.2s' },
  pwaBtn: { padding: '6px 14px', borderRadius: '6px', backgroundColor: '#00fff2', color: '#000', border: 'none', fontSize: '12px', fontWeight: 'bold', cursor: 'pointer' },
  langSelect: { backgroundColor: '#151515', color: '#fff', border: '1px solid rgba(255,255,255,0.2)', padding: '6px 12px', borderRadius: '6px', cursor: 'pointer', fontSize: '12px' },
  mainNav: { display: 'flex', justifyContent: 'center', gap: '15px', background: 'rgba(0,0,0,0.9)', padding: '10px 0', zIndex: 90, flexWrap: 'wrap', borderBottom: '1px solid rgba(255,255,255,0.05)' },
  navItem: { background: 'none', border: 'none', color: '#ccc', padding: '6px 12px', fontSize: '13px', fontWeight: '600', cursor: 'pointer', transition: 'color 0.2s' },
  splitMain: { position: 'relative', flex: 1, display: 'flex', minHeight: 'calc(100vh - 120px)', overflow: 'hidden' },
  
  // Расмлар идеал ва тиниқ кўриниши учун Unsplash ёрқин пейзажлари жойланди
  retroHalf: {
    height: '100%',
    backgroundImage: 'url("https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1400")', // Гуллаган адир ва тоғлар манзараси
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    position: 'relative'
  },
  retroOverlay: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'linear-gradient(to bottom, rgba(0,0,0,0.3), transparent)', width: '100%', height: '100%' },
  retroText: { fontSize: '26px', fontWeight: '900', color: '#fff', textShadow: '0 4px 10px rgba(0,0,0,0.8)', letterSpacing: '3px', background: 'rgba(139,69,19,0.7)', padding: '6px 20px', borderRadius: '4px' },
  
  modernHalf: {
    height: '100%',
    backgroundImage: 'url("https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?q=80&w=1400")', // Машиналар ва осмонўпар гавжум шаҳар
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    position: 'relative'
  },
  modernOverlay: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'linear-gradient(to bottom, rgba(0,0,0,0.4), transparent)', width: '100%', height: '100%' },
  modernText: { fontSize: '26px', fontWeight: '900', color: '#00fff2', textShadow: '0 0 15px #00fff2', letterSpacing: '3px', background: 'rgba(0,0,0,0.8)', padding: '6px 20px', borderRadius: '4px', border: '1px solid #00fff2' },
  
  badgeContainer: { position: 'absolute', top: '20px', width: 'auto', zIndex: 20 },
  sliderDivider: { position: 'absolute', top: 0, bottom: 0, width: '4px', backgroundColor: '#fff', zIndex: 30, cursor: 'col-resize', transform: 'translateX(-50%)', boxShadow: '0 0 15px rgba(255,255,255,0.8)' },
  sliderCenterButton: { width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#fff', color: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', fontWeight: 'bold', position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', boxShadow: '0 0 10px rgba(0,0,0,0.5)' },
  
  contentLayer: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 10, display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '20px', overflowY: 'auto' },
  glassCard: { background: 'rgba(10, 10, 10, 0.88)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)', border: '1px solid rgba(255, 255, 255, 0.15)', borderRadius: '16px', padding: '30px', width: '100%', maxWidth: '800px', boxShadow: '0 25px 60px rgba(0,0,0,0.7)', textAlign: 'center' },
  
  skeletonCard: { background: 'rgba(15,15,15,0.9)', padding: '30px', borderRadius: '16px', width: '100%', maxWidth: '800px', display: 'flex', flexDirection: 'column', gap: '20px' },
  skeletonLineShort: { width: '25%', height: '20px', backgroundColor: '#333', borderRadius: '4px', animation: 'pulseNeon 0.5s infinite alternate' },
  skeletonLineLong: { width: '100%', height: '14px', backgroundColor: '#222', borderRadius: '4px', animation: 'pulseNeon 0.5s infinite alternate' },
  skeletonGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' },
  skeletonBlock: { height: '100px', backgroundColor: '#222', borderRadius: '8px', animation: 'pulseNeon 0.5s infinite alternate' },
  
  contactForm: { display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '15px' },
  formGroup: { display: 'flex', flexDirection: 'column', gap: '5px', textAlign: 'left' },
  label: { fontSize: '13px', fontWeight: 'bold', color: '#00fff2' },
  input: { padding: '10px 12px', borderRadius: '6px', border: '1px solid rgba(255,255,255,0.15)', backgroundColor: 'rgba(0,0,0,0.7)', color: '#fff', fontSize: '14px', outline: 'none' },
  phoneCodeBadge: { display: 'flex', alignItems: 'center', background: 'rgba(255,255,255,0.1)', padding: '0 15px', borderRadius: '6px', fontSize: '14px', fontWeight: 'bold', border: '1px solid rgba(255,255,255,0.15)' },
  textarea: { padding: '10px 12px', borderRadius: '6px', border: '1px solid rgba(255,255,255,0.15)', backgroundColor: 'rgba(0,0,0,0.7)', color: '#fff', fontSize: '14px', outline: 'none', resize: 'none' },
  submitBtn: { padding: '12px', background: 'linear-gradient(45deg, #ff0055, #7000ff)', color: '#fff', border: 'none', borderRadius: '6px', fontWeight: 'bold', fontSize: '15px', cursor: 'pointer', marginTop: '5px' },
  
  statsGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginTop: '15px' },
  statBox: { background: 'rgba(0,0,0,0.4)', padding: '15px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.05)', textAlign: 'left' },
  statNumber: { fontSize: '28px', fontWeight: 'bold', color: '#00fff2', margin: '4px 0' },
  miniGraph: { width: '100%', height: '5px', backgroundColor: '#222', borderRadius: '2px', overflow: 'hidden' },
  subMenuTabs: { display: 'flex', gap: '10px', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '8px' },
  subTab: { background: 'none', border: 'none', color: '#aaa', cursor: 'pointer', padding: '6px 12px', fontSize: '12px' },
  activeSubTab: { background: 'rgba(0,255,242,0.15)', border: 'none', color: '#00fff2', borderRadius: '4px', padding: '6px 12px', fontWeight: 'bold', fontSize: '12px' },
  
  floatingPlayer: { position: 'fixed', bottom: '15px', left: '15px', background: 'rgba(10,10,10,0.9)', border: '1px solid rgba(255,255,255,0.1)', padding: '10px 20px', borderRadius: '25px', display: 'flex', alignItems: 'center', gap: '12px', zIndex: 200, boxShadow: '0 8px 25px rgba(0,0,0,0.5)' },
  playerEqualizer: { display: 'flex', alignItems: 'flex-end', gap: '2px', width: '16px', height: '16px' },
  eqBar: { width: '2.5px', backgroundColor: '#00fff2', borderRadius: '1px' }
};
