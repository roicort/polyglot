import { i18n } from 'astro:config/server';

const availableLanguages = [
	{ code: 'en', label: 'English' },
	{ code: 'es', label: 'Español' },
	{ code: 'pt', label: 'Português' },
	{ code: 'fr', label: 'Français' },
	{ code: 'ru', label: 'Русский' },
	{ code: 'zh', label: '中文' },
] as const;

export type Language = (typeof availableLanguages)[number]['code'];

export function resolveLanguages(locales: readonly (string | { path: string })[]) {
	return locales.map((locale) => {
		if (typeof locale !== 'string') throw new Error('Custom i18n locale paths are not supported.');
		const code = locale;
		const language = availableLanguages.find((entry) => entry.code === code);
		if (!language) throw new Error(`Missing i18n language configuration for locale: ${code}`);
		return language;
	});
}

if (!i18n) throw new Error('Astro i18n is not configured.');
const configuredI18n = i18n;
export const languages = resolveLanguages(configuredI18n.locales);

export function getLanguage(locale: string | undefined): Language {
	const selectedLocale = locale ?? configuredI18n.defaultLocale;
	if (!selectedLocale) throw new Error('Astro i18n.defaultLocale is not configured.');
	const language = languages.find(({ code }) => code === selectedLocale);
	if (language) return language.code;
	throw new Error(`Missing translations for locale: ${selectedLocale}`);
}

export const defaultLanguage = getLanguage(undefined);

export const ui = {
	en: {
		home: 'Home', blog: 'Blog', team: 'Team', about: 'About', projects: 'Projects',
		navigation: 'Navigation', toggleNavigation: 'Toggle navigation', search: 'Search',
		openSearch: 'Open search dialog', closeSearch: 'Close search dialog', clearSearch: 'Clear search',
		searchTitle: 'Find anything on the site',
		searchFootnote: 'Powered by Pagefind. Start typing to search posts, pages, and team members.',
		github: 'Visit the GitHub repository', debug: 'Toggle debug borders', theme: 'Toggle theme',
		resources: 'Resources', collections: 'Content collections', connect: 'Connect',
		rights: 'All rights reserved.', designedBy: 'Designed by', in: 'in',
		previous: 'Previous', next: 'Next', testimonial: 'Go to testimonial',
		thoughts: 'Some thoughts', blogDescription: 'Stories and more about development',
		viewPosts: 'View all posts', language: 'Language',
		inEnglish: 'In English',
	},
	es: {
		home: 'Inicio', blog: 'Blog', team: 'Equipo', about: 'Nosotros', projects: 'Proyectos',
		navigation: 'Navegación', toggleNavigation: 'Abrir o cerrar navegación', search: 'Buscar',
		openSearch: 'Abrir búsqueda', closeSearch: 'Cerrar búsqueda', clearSearch: 'Borrar búsqueda',
		searchTitle: 'Busca en todo el sitio',
		searchFootnote: 'Con Pagefind. Escribe para buscar artículos, páginas y miembros del equipo.',
		github: 'Visitar el repositorio en GitHub', debug: 'Mostrar u ocultar bordes de depuración', theme: 'Cambiar tema',
		resources: 'Recursos', collections: 'Colecciones de contenido', connect: 'Contacto',
		rights: 'Todos los derechos reservados.', designedBy: 'Diseñado por', in: 'en',
		previous: 'Anterior', next: 'Siguiente', testimonial: 'Ir al testimonio',
		thoughts: 'Algunas ideas', blogDescription: 'Historias y más sobre desarrollo',
		viewPosts: 'Ver todos los artículos', language: 'Idioma',
		inEnglish: 'En inglés',
	},
	pt: {
		home: 'Início', blog: 'Blog', team: 'Equipe', about: 'Sobre', projects: 'Projetos',
		navigation: 'Navegação', toggleNavigation: 'Abrir ou fechar navegação', search: 'Buscar',
		openSearch: 'Abrir busca', closeSearch: 'Fechar busca', clearSearch: 'Limpar busca',
		searchTitle: 'Busque em todo o site',
		searchFootnote: 'Com Pagefind. Digite para buscar artigos, páginas e membros da equipe.',
		github: 'Visitar o repositório no GitHub', debug: 'Mostrar ou ocultar bordas de depuração', theme: 'Alterar tema',
		resources: 'Recursos', collections: 'Coleções de conteúdo', connect: 'Contato',
		rights: 'Todos os direitos reservados.', designedBy: 'Criado por', in: 'em',
		previous: 'Anterior', next: 'Próximo', testimonial: 'Ir para o depoimento',
		thoughts: 'Algumas ideias', blogDescription: 'Histórias e mais sobre desenvolvimento',
		viewPosts: 'Ver todos os artigos', language: 'Idioma',
		inEnglish: 'Em inglês',
	},
	fr: {
		home: 'Accueil', blog: 'Blog', team: 'Équipe', about: 'À propos', projects: 'Projets',
		navigation: 'Navigation', toggleNavigation: 'Ouvrir ou fermer la navigation', search: 'Rechercher',
		openSearch: 'Ouvrir la recherche', closeSearch: 'Fermer la recherche', clearSearch: 'Effacer la recherche',
		searchTitle: 'Rechercher sur tout le site',
		searchFootnote: 'Avec Pagefind. Saisissez votre recherche parmi les articles, pages et membres de l’équipe.',
		github: 'Visiter le dépôt GitHub', debug: 'Afficher ou masquer les bordures de débogage', theme: 'Changer de thème',
		resources: 'Ressources', collections: 'Collections de contenu', connect: 'Contact',
		rights: 'Tous droits réservés.', designedBy: 'Conçu par', in: 'à',
		previous: 'Précédent', next: 'Suivant', testimonial: 'Aller au témoignage',
		thoughts: 'Quelques réflexions', blogDescription: 'Des histoires et des nouvelles du développement',
		viewPosts: 'Voir tous les articles', language: 'Langue',
		inEnglish: 'En anglais',
	},
	ru: {
		home: 'Главная', blog: 'Блог', team: 'Команда', about: 'О нас', projects: 'Проекты',
		navigation: 'Навигация', toggleNavigation: 'Открыть или закрыть меню', search: 'Поиск',
		openSearch: 'Открыть поиск', closeSearch: 'Закрыть поиск', clearSearch: 'Очистить поиск',
		searchTitle: 'Поиск по всему сайту',
		searchFootnote: 'Поиск с Pagefind. Введите запрос для поиска статей, страниц и участников команды.',
		github: 'Открыть репозиторий на GitHub', debug: 'Показать или скрыть границы отладки', theme: 'Сменить тему',
		resources: 'Ресурсы', collections: 'Коллекции контента', connect: 'Связаться',
		rights: 'Все права защищены.', designedBy: 'Дизайн:', in: 'из',
		previous: 'Назад', next: 'Вперёд', testimonial: 'Перейти к отзыву',
		thoughts: 'Наши мысли', blogDescription: 'Истории и материалы о разработке',
		viewPosts: 'Все статьи', language: 'Язык',
		inEnglish: 'На английском',
	},
	zh: {
		home: '首页', blog: '博客', team: '团队', about: '关于我们', projects: '项目',
		navigation: '导航', toggleNavigation: '打开或关闭导航', search: '搜索',
		openSearch: '打开搜索', closeSearch: '关闭搜索', clearSearch: '清除搜索',
		searchTitle: '搜索整个网站',
		searchFootnote: '由 Pagefind 提供支持。输入内容以搜索文章、页面和团队成员。',
		github: '访问 GitHub 仓库', debug: '显示或隐藏调试边框', theme: '切换主题',
		resources: '资源', collections: '内容集合', connect: '联系我们',
		rights: '版权所有。', designedBy: '设计：', in: '于',
		previous: '上一条', next: '下一条', testimonial: '前往客户评价',
		thoughts: '一些想法', blogDescription: '关于开发的故事与见解',
		viewPosts: '查看所有文章', language: '语言',
		inEnglish: '英文内容',
	},
} satisfies { en: Record<string, string> } & Partial<Record<Language, Record<string, string>>>;

for (const { code } of languages) {
	if (!Object.hasOwn(ui, code)) throw new Error(`Missing UI dictionary for locale: ${code}`);
}

