// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightGiscus from 'starlight-giscus'
import starlightSiteGraph from 'starlight-site-graph'
import starlightImageZoom from 'starlight-image-zoom'
import sitemap from '@astrojs/sitemap';
// https://astro.build/config
export default defineConfig({
	site:'https://astral.fan',
	redirects: {
		'/preview/download': 'https://github.com/AstralNext/AstralGame/releases',
		'/tutorials/raft-multiplayer': '/advanced/game-multiplayer/',
		'/tutorials/minecraft-multiplayer': '/advanced/game-multiplayer/',
		'/server-config/server-list': '/user-guide/server-management/',
		'/public-servers/list': '/user-guide/server-management/',
		// 合并旧版教程后的跳转
		'/getting-started/usage': '/quick-start/basic-settings/',
		'/quick-start/what-is-astral': '/getting-started/introduction/',
		'/quick-start/download-install': '/getting-started/download/',
		'/faq/nat': '/troubleshooting/nat-types/',
		'/faq/common-issues/nat-types': '/troubleshooting/nat-types/',
		'/faq/ping-issues': '/troubleshooting/ping-issues/',
	},
	integrations: [starlight({
		plugins: [
			starlightImageZoom(),
			starlightSiteGraph({
				// 站点图配置选项
				graph: true,
				backlinks: true,
			}),
			starlightGiscus({
				repo: 'ldoubil/astral.github.io',
				repoId: 'R_kgDOOsZWXQ',
				category: 'Announcements',
				categoryId: 'DIC_kwDOOsZWXc4Cr1fo',
				mapping: "pathname",
				reactions: true,
				inputPosition: "top",
			})
		],

		title: 'Astral Game',
		description:
			'Astral Game 官方文档：基于 EasyTier 的跨平台 P2P 联机工具，无需公网 IP，创建房间即可和朋友在同一个虚拟局域网里联机。',
		tagline: '开源免费的跨平台联机工具',
		locales: {
			root: { label: '简体中文', lang: 'zh-CN' },
		},
		titleDelimiter: '·',
		logo: {
			light: './src/assets/logo-light.svg',
			dark: './src/assets/logo-dark.svg',
			alt: 'Astral Game',
			replacesTitle: false,
		},
		components: {
			Header: './src/components/Header.astro',
			SocialIcons: './src/components/EmailLink.astro',
			PageSidebar: './src/components/PageSidebar.astro',
			Hero: './src/components/Hero.astro',
			Head: './src/components/Head.astro',
			Footer: './src/components/Footer.astro',
		},
		customCss: ['./src/styles/site.css'],
		head: [
			{
				tag: 'meta',
				attrs: {
					name: 'theme-color',
					content: '#f4f7f5',
					media: '(prefers-color-scheme: light)',
				},
			},
			{
				tag: 'meta',
				attrs: {
					name: 'theme-color',
					content: '#0c1210',
					media: '(prefers-color-scheme: dark)',
				},
			},
			{
				tag: 'meta',
				attrs: {
					property: 'og:image',
					content: 'https://astral.fan/og.png',
				},
			},
			{
				tag: 'meta',
				attrs: {
					property: 'og:image:width',
					content: '1200',
				},
			},
			{
				tag: 'meta',
				attrs: {
					property: 'og:image:height',
					content: '630',
				},
			},
			{
				tag: 'meta',
				attrs: {
					property: 'og:image:alt',
					content: 'Astral Game · 开源免费的跨平台联机工具',
				},
			},
			{
				tag: 'meta',
				attrs: {
					name: 'twitter:image',
					content: 'https://astral.fan/og.png',
				},
			},
		],
		social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/AstralNext' }],
		editLink: {
			baseUrl: 'https://github.com/ldoubil/astral.github.io/tree/main/',
		},
		lastUpdated: true,
		// 文档导航：按「开始使用 → 快速上手 → 客户端指南 → 联机与服务器 → 问题排查」组织
		sidebar: [
			{
				label: '开始使用',
				items: [
					{ label: '简介', link: '/getting-started/introduction/' },
					{ label: '界面预览', link: '/preview/' },
					{ label: '下载', link: '/getting-started/download/' },
					{ label: '安装', link: '/getting-started/installation/' },
				],
			},
			{
				label: '快速上手',
				items: [
					{ label: '基础设置', link: '/quick-start/basic-settings/' },
					{ label: '创建房间', link: '/quick-start/create-room/' },
					{ label: '加入房间', link: '/quick-start/join-room/' },
				],
			},
			{
				label: '客户端指南',
				items: [
					{ label: '服务器管理', link: '/user-guide/server-management/' },
					{ label: '房间管理', link: '/user-guide/room-management/' },
					{ label: '网络设置', link: '/user-guide/network-settings/' },
				],
			},
			{
				label: '联机与服务器',
				items: [
					{ label: '游戏联机指南', link: '/advanced/game-multiplayer/' },
					{ label: 'CS:GO 2 联机教程', link: '/tutorials/csgo2-guide/' },
					{ label: '服务器部署教程（仅Linux）', link: '/server-config/server-deployment/' },
				],
			},
			{
				label: '问题排查',
				items: [
					{ label: '安装问题', link: '/troubleshooting/installation-issues/' },
					{ label: '连接问题', link: '/troubleshooting/connection-issues/' },
					{ label: 'Linux 虚拟网卡与权限', link: '/troubleshooting/linux-permissions/' },
					{ label: 'NAT 类型说明', link: '/troubleshooting/nat-types/' },
					{ label: '解决 wintun "Creating adapter timedout" 错误', link: '/troubleshooting/vm-shi/' },
					{ label: 'Ping 不通', link: '/troubleshooting/ping-issues/' },
				],
			},
		],
	}), sitemap()],
});
