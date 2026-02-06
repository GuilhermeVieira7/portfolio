/* ============================================================
   ARMAZÉM DIGITAL — DEVELOPER PORTFOLIO ENGINE
   ============================================================ */

(function () {
    'use strict';

    // ─── Data: Perspective Content Variations ─────────────────
    const perspectives = {
        impacto: {
            description: 'Como cada projeto transformou código em resultado real.',
            order: [0, 1, 2, 3],
            chapters: [
                {
                    title: 'Um lugar para sentir e saborear',
                    micro: 'Landing page editorial para o Jaboticaba Café & Bistrô — gastronomia amazônica, coquetelaria autoral e uma atmosfera natural traduzida em navegação sensorial.',
                    tag: 'Gastronomia & Experiência'
                },
                {
                    title: 'Sinta a adrenalina sobre duas rodas',
                    micro: 'Landing page para a Vieira Motos — catálogo com filtros por categoria, fichas técnicas, galeria imersiva e CTA para WhatsApp. Mais que uma loja: atitude em código.',
                    tag: 'Motos & Adrenalina'
                },
                {
                    title: 'Escuta ativa traduzida em interface',
                    micro: 'Site profissional para assistente social — serviços de orientação, laudos, mediação familiar e acolhimento. Cada seção pensada para transmitir confiança e cuidado humano.',
                    tag: 'Assistência Social'
                },
                {
                    title: 'Arquitetura que escala sob pressão',
                    micro: 'Landing page para empresa de infra digital — cloud, cibersegurança, DevOps e data engineering. Cases com métricas reais: 99.99% uptime, zero-downtime migration, 10TB/dia.',
                    tag: 'Infraestrutura & Cloud'
                }
            ]
        },
        inovacao: {
            description: 'O que cada stack trouxe de novo ao projeto.',
            order: [0, 2, 3, 1],
            chapters: [
                {
                    title: 'Gastronomia codificada em atmosfera',
                    micro: 'Animações de scroll e paleta orgânica que traduzem o aroma do café em pixels — uma landing page onde cada seção muda o humor do visitante.',
                    tag: 'Gastronomia & Experiência'
                },
                {
                    title: 'Da estrada para a tela, sem perder frame',
                    micro: 'Animações a 60fps que capturaram a essência da velocidade — galeria interativa e filtros por categoria que fazem o catálogo pulsar.',
                    tag: 'Motos & Adrenalina'
                },
                {
                    title: 'Acessibilidade como arquitetura, não patch',
                    micro: 'Interface que provou que assistência social pode ser digital sem perder calor humano — cada componente pensado para incluir e acolher.',
                    tag: 'Assistência Social'
                },
                {
                    title: 'Métricas que viram narrativa visual',
                    micro: 'Dashboard de cases com contadores animados, 99.99% uptime renderizado em tempo real e gradientes que comunicam confiabilidade.',
                    tag: 'Infraestrutura & Cloud'
                }
            ]
        },
        identidade: {
            description: 'A personalidade técnica e criativa por trás de cada build.',
            order: [3, 1, 0, 2],
            chapters: [
                {
                    title: 'Natureza, sabor e código em harmonia',
                    micro: 'Identidade visual que une tons terrosos, tipografia editorial e fotografia full-bleed — o Jaboticaba respira em cada pixel.',
                    tag: 'Gastronomia & Experiência'
                },
                {
                    title: 'Cromo, couro e JavaScript',
                    micro: 'Identidade que transmite liberdade e potência — dark mode, tipografia bold e contrastes que aceleram o coração antes do motor.',
                    tag: 'Motos & Adrenalina'
                },
                {
                    title: 'O rosto digital da solidariedade',
                    micro: 'Uma interface que abraça. Design system que comunica "você pertence aqui" antes mesmo da primeira interação do usuário.',
                    tag: 'Assistência Social'
                },
                {
                    title: 'Infraestrutura com estética de comando',
                    micro: 'Dark UI com gradientes cibernéticos, ícones de rede e terminais estilizados — quando DevOps encontra design system.',
                    tag: 'Infraestrutura & Cloud'
                }
            ]
        },
        experiencia: {
            description: 'O que o usuário sente ao navegar cada projeto.',
            order: [2, 3, 1, 0],
            chapters: [
                {
                    title: 'Café, brunch e jantar em um scroll',
                    micro: 'Seções divididas por momento do dia — manhã, tarde e noite — guiam o visitante numa jornada sensorial que desperta fome e curiosidade.',
                    tag: 'Gastronomia & Experiência'
                },
                {
                    title: 'Sentir a estrada sem sair da tela',
                    micro: 'Scrolls com parallax, galeria 360° e micro-interações que fazem você querer pegar a chave. UX com adrenalina.',
                    tag: 'Motos & Adrenalina'
                },
                {
                    title: 'Navegar sem medo, encontrar com esperança',
                    micro: 'Para quem já carrega tanto peso, a experiência digital deveria ser leve. Cada seção pensada para acolher, com linguagem que acalma.',
                    tag: 'Assistência Social'
                },
                {
                    title: 'Zero-downtime na experiência do usuário',
                    micro: 'Navegação fluida entre cases, métricas animadas e seções que carregam tão rápido quanto a infraestrutura que vendem.',
                    tag: 'Infraestrutura & Cloud'
                }
            ]
        }
    };

    let currentPerspective = 'impacto';


    // ─── Typing Animation Phrases ─────────────────────────────
    const typingPhrases = [
        'npm run build:portfolio --with-passion',
        'git commit -m "4 projetos, 4 universos"',
        'deploying jaboticaba.vercel.app...',
        'deploying vieira-motos.vercel.app...',
        'deploying social-worker.vercel.app...',
        'deploying nexus-infra.vercel.app...',
        'testing... ✓ café ✓ motos ✓ social ✓ cloud',
    ];


    // ─── DOM References ──────────────────────────────────────
    const $scrollProgress = document.getElementById('scrollProgress');
    const $perspectiveOptions = document.getElementById('perspectiveOptions');
    const $perspectiveSlider = document.getElementById('perspectiveSlider');
    const $perspectiveDesc = document.getElementById('perspectiveDesc');
    const $chapters = document.querySelectorAll('.chapter');
    const $typingText = document.getElementById('typingText');


    // ─── Scroll Progress ─────────────────────────────────────
    function updateScrollProgress() {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = (scrollTop / docHeight) * 100;
        $scrollProgress.style.width = progress + '%';
    }


    // ─── Typing Effect ───────────────────────────────────────
    function initTypingEffect() {
        if (!$typingText) return;

        let phraseIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let isPaused = false;

        function type() {
            const currentPhrase = typingPhrases[phraseIndex];

            if (isPaused) {
                isPaused = false;
                isDeleting = true;
                setTimeout(type, 1500);
                return;
            }

            if (isDeleting) {
                $typingText.textContent = currentPhrase.substring(0, charIndex - 1);
                charIndex--;

                if (charIndex === 0) {
                    isDeleting = false;
                    phraseIndex = (phraseIndex + 1) % typingPhrases.length;
                    setTimeout(type, 400);
                    return;
                }

                setTimeout(type, 30);
            } else {
                $typingText.textContent = currentPhrase.substring(0, charIndex + 1);
                charIndex++;

                if (charIndex === currentPhrase.length) {
                    isPaused = true;
                    setTimeout(type, 100);
                    return;
                }

                // Variable speed for realism
                const speed = Math.random() * 60 + 40;
                setTimeout(type, speed);
            }
        }

        // Start after hero animations
        setTimeout(type, 3000);
    }


    // ─── Scroll Reveal ───────────────────────────────────────
    function initScrollReveal() {
        const revealElements = document.querySelectorAll(
            '.perspective__eyebrow, .perspective__heading, .perspective__selector, .perspective__description, .chapter, .closing__container'
        );

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('revealed');
                    }
                });
            },
            {
                threshold: 0.15,
                rootMargin: '0px 0px -60px 0px'
            }
        );

        revealElements.forEach((el) => observer.observe(el));
    }


    // ─── Perspective Slider Position ─────────────────────────
    function updateSlider(btn) {
        if (window.innerWidth <= 640) return;
        const rect = btn.getBoundingClientRect();
        const parentRect = $perspectiveOptions.getBoundingClientRect();
        $perspectiveSlider.style.left = (rect.left - parentRect.left) + 'px';
        $perspectiveSlider.style.width = rect.width + 'px';
    }


    // ─── Perspective Switching ───────────────────────────────
    function switchPerspective(perspective) {
        if (perspective === currentPerspective) return;
        currentPerspective = perspective;

        const data = perspectives[perspective];

        // Update description with fade
        $perspectiveDesc.classList.add('switching');
        setTimeout(() => {
            $perspectiveDesc.textContent = data.description;
            $perspectiveDesc.classList.remove('switching');
        }, 300);

        // Update chapter contents with stagger
        $chapters.forEach((chapter, i) => {
            chapter.classList.add('transitioning');

            const dataIndex = data.order[i];
            const chapterData = data.chapters[dataIndex];

            setTimeout(() => {
                const titleEl = chapter.querySelector('.chapter__title');
                const microEl = chapter.querySelector('.chapter__micro');
                const tagEl = chapter.querySelector('.chapter__tag');

                if (titleEl) titleEl.textContent = chapterData.title;
                if (microEl) microEl.textContent = chapterData.micro;
                if (tagEl) tagEl.textContent = chapterData.tag;

                chapter.classList.remove('transitioning');
            }, 400 + (i * 100));
        });

        // Subtle background hue shift
        document.body.style.transition = 'background-color 1s ease';
        const hueShifts = {
            impacto: '#FBF7F4',
            inovacao: '#FBF5F8',
            identidade: '#F8F5FB',
            experiencia: '#F5F8FB'
        };
        document.body.style.backgroundColor = hueShifts[perspective] || '#FBF7F4';
    }


    // ─── Perspective Button Events ───────────────────────────
    function initPerspectiveSelector() {
        const buttons = $perspectiveOptions.querySelectorAll('.perspective__btn');

        buttons.forEach((btn) => {
            btn.addEventListener('click', () => {
                buttons.forEach((b) => b.classList.remove('active'));
                btn.classList.add('active');
                updateSlider(btn);
                switchPerspective(btn.dataset.perspective);
            });
        });

        const activeBtn = $perspectiveOptions.querySelector('.perspective__btn.active');
        if (activeBtn) {
            setTimeout(() => updateSlider(activeBtn), 100);
        }

        window.addEventListener('resize', () => {
            const active = $perspectiveOptions.querySelector('.perspective__btn.active');
            if (active) updateSlider(active);
        });
    }


    // ─── Parallax on Mouse Move (Hero) ───────────────────────
    function initHeroParallax() {
        const hero = document.getElementById('hero');
        const shapes = hero.querySelectorAll('.hero__bg-shape');
        const codeFloats = hero.querySelectorAll('.hero__code-float');

        hero.addEventListener('mousemove', (e) => {
            const x = (e.clientX / window.innerWidth - 0.5) * 2;
            const y = (e.clientY / window.innerHeight - 0.5) * 2;

            shapes.forEach((shape, i) => {
                const speed = (i + 1) * 8;
                shape.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
            });

            codeFloats.forEach((el, i) => {
                const speed = (i + 1) * 3;
                el.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
            });
        });
    }


    // ─── Magnetic CTA Hover ──────────────────────────────────
    function initMagneticCTA() {
        const ctas = document.querySelectorAll('.chapter__cta');

        ctas.forEach((cta) => {
            cta.addEventListener('mousemove', (e) => {
                const rect = cta.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                cta.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
            });

            cta.addEventListener('mouseleave', () => {
                cta.style.transform = 'translate(0, 0)';
                cta.style.transition = 'transform 0.5s var(--ease-out-expo)';
                setTimeout(() => { cta.style.transition = ''; }, 500);
            });
        });
    }


    // ─── Project Preview Reveal on Scroll ──────────────────
    function initProjectPreviewEffects() {
        const previews = document.querySelectorAll('.project-preview');

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = entry.target.closest('.chapter--layout-b')
                            ? 'perspective(800px) rotateY(2deg) rotateX(1deg)'
                            : 'perspective(800px) rotateY(-2deg) rotateX(1deg)';
                    }
                });
            },
            { threshold: 0.3 }
        );

        previews.forEach((preview) => {
            preview.style.opacity = '0';
            preview.style.transition = 'opacity 0.8s ease, transform 0.8s var(--ease-out-expo)';
            observer.observe(preview);
        });
    }


    // ─── Chapter Number Reveal ───────────────────────────────
    function initNumberReveal() {
        const numbers = document.querySelectorAll('.chapter__number');
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }
                });
            },
            { threshold: 0.5 }
        );

        numbers.forEach((num) => {
            num.style.opacity = '0';
            num.style.transform = 'translateY(10px)';
            num.style.transition = 'all 0.6s var(--ease-out-expo)';
            observer.observe(num);
        });
    }


    // ─── Initialize Everything ───────────────────────────────
    function init() {
        window.addEventListener('scroll', updateScrollProgress, { passive: true });
        initTypingEffect();
        initScrollReveal();
        initPerspectiveSelector();
        initHeroParallax();
        initMagneticCTA();
        initProjectPreviewEffects();
        initNumberReveal();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
