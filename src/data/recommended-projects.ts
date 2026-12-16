// 推荐项目数据配置文件
// 用于"项目推荐"页面，展示推荐的项目与工具
// 复用 ProjectCard 组件，数据结构与 projects.ts 的 Project 一致

import type { Project } from "./projects";

export const recommendedProjectsData: Project[] = [
	{
		id: "mizuki",
		title: "Mizuki",
		description:
			"A next-gen Material Design 3 blog theme built with Astro, featuring i18n, dark mode, and responsive design.",
		image: "/assets/projects/mizuki.webp",
		category: "web",
		techStack: ["Astro", "TypeScript", "Tailwind CSS", "Svelte"],
		status: "in-progress",
		sourceCode: "https://github.com/matsuzaka-yuki/Mizuki",
		visitUrl: "https://docs.mizuki.mysqil.com/",
		liveDemo: "https://mizuki.mysqil.com/",
		startDate: "2025-08-12",
		featured: true,
		tags: ["Blog"],
	},
	{
		id: "picgo",
		title: "PicGo",
		description: "The Ultimate Image Uploader for Efficient Creators.",
		image: "/assets/projects/picgo.webp",
		category: "desktop",
		techStack: ["TypeScript"],
		status: "in-progress",
		sourceCode: "https://github.com/Molunerfinn/PicGo",
		visitUrl: "https://docs.picgo.app/zh/gui/guide/config",
		startDate: "2017-12-12",
		featured: false,
		tags: ["ImageHosting"],
	},
	{
		id: "fushi",
		title: "Fushi",
		description:
			"Fushi 是免费开源的沉浸式语言学习应用：看动漫、日剧时点字幕里的词即查，读轻小说、漫画 OCR、听有声书和日语歌、玩游戏...",
		image: "/assets/projects/fushi.jpg",
		category: "desktop",
		techStack: ["Dart"],
		status: "in-progress",
		sourceCode: "https://github.com/hajisensai/Fushi",
		visitUrl: "https://fushi.moe/zh-cn/",
		startDate: "unknown",
		featured: false,
		tags: ["Manager"],
	},
];
