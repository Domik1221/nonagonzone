document.addEventListener('DOMContentLoaded', () => {
    const translations = {
        en: {
            hero_description: 'Unique software with huge functionality and a responsive support team.',
            forum_button: 'ENTER FORUM',
            forum_sub_button: 'Join the community',
            game_server: 'Game Server',
            discord: 'Discord',
            telegram: 'Telegram',
            forum_tooltip: 'Forum',
            support: 'Support',
            about_title: 'ABOUT <span class="text-sky-500">NONAGON</span> PROJECT',
            feature_1_title: 'Extensive Functionality',
            feature_1_desc: 'The pleasure of the game will increase many times over thanks to the abundance of interesting visual features! Our products have a pleasant and convenient design. Ease of use for everyone.',
            feature_2_title: 'Customizable Appearance',
            feature_2_desc: 'You can easily customize the appearance of the game to any taste.',
            feature_3_title: 'Support and Community',
            feature_3_desc: 'Our support team is always ready to answer any question and help in any situation. Have an interesting idea? Found a bug? Write to us!',
            footer_rights: 'nonagon.zone &copy; 2023-2025. All rights reserved.'
        },
        ru: {
            hero_description: 'Уникальное ПО с огромным функционалом и отзывчивой командой техподдержки.',
            forum_button: 'ВХОД НА ФОРУМ',
            forum_sub_button: 'Присоединиться к сообществу',
            game_server: 'Игровой сервер',
            discord: 'Discord',
            telegram: 'Telegram',
            forum_tooltip: 'Форум',
            support: 'Поддержать',
            about_title: 'О ПРОЕКТЕ <span class="text-sky-500">NONAGON</span>',
            feature_1_title: 'Обширный функционал',
            feature_1_desc: 'Удовольствие от игры многократно возрастет благодаря обилию интересных визуальных функций! Наши продукты имеют приятный и удобный дизайн. Простота в использовании для каждого.',
            feature_2_title: 'Настраиваемый внешний вид',
            feature_2_desc: 'Вы можете легко настроить внешний вид игры на любой вкус.',
            feature_3_title: 'Поддержка и Сообщество',
            feature_3_desc: 'Наша команда поддержки всегда готова ответить на любой вопрос и помочь в любой ситуации. Интересная идея? Нашли баг? Напишите нам!',
            footer_rights: 'nonagon.zone &copy; 2023-2025. Все права защищены.'
        }
    };

    const langSwitcher = document.getElementById('lang-switcher');
    const langIndicator = document.getElementById('lang-indicator');
    const langOptions = document.querySelectorAll('.lang-option');

    let currentLang = localStorage.getItem('lang') || 'ru';

    const setLanguage = (lang) => {
        if (!['ru', 'en'].includes(lang)) {
            lang = 'ru';
        }
        currentLang = lang;
        localStorage.setItem('lang', lang);

        document.documentElement.lang = lang;

        document.querySelectorAll('[data-translate]').forEach(el => {
            const key = el.getAttribute('data-translate');
            if (translations[lang] && translations[lang][key]) {
                el.innerHTML = translations[lang][key];
            }
        });

        updateSwitcherUI(lang);
    };

    const updateSwitcherUI = (lang) => {
        if (lang === 'en') {
            langIndicator.style.transform = 'translateX(16px)';
        } else {
            langIndicator.style.transform = 'translateX(0px)';
        }

        langOptions.forEach(opt => {
            if (opt.dataset.lang === lang) {
                opt.classList.remove('text-gray-400');
                opt.classList.add('text-white', 'font-bold');
            } else {
                opt.classList.remove('text-white', 'font-bold');
                opt.classList.add('text-gray-400');
            }
        });
    }

    langSwitcher.addEventListener('click', () => {
        const newLang = currentLang === 'ru' ? 'en' : 'ru';
        setLanguage(newLang);
    });

    // Set initial language
    setLanguage(currentLang);
});
