# 少女风个人博客 Spec

## Why
用户想要一个在GitHub上托管的静态个人博客，要求少女风格、创意十足、视觉效果出色。作为大三学生，需要一个能展示个人特色的可爱又独特的博客。

## What Changes
- 创建单页个人博客网站，使用纯HTML + CSS + JS实现
- 主题采用"樱花物语"概念，融合日式少女美学与现代简约设计
- 页面包含：开场动画、个人介绍、技能展示、兴趣爱好、作品展示、联系方式
- 创意交互：樱花飘落、星星闪烁、页面滚动视差效果
- 为大三学生编造丰富的校园经历和项目经验

## Impact
- Affected specs: 新功能开发
- Affected code: index.html（主页面）, style.css（样式）, script.js（交互逻辑）

## ADDED Requirements
### Requirement: 开场动画
页面加载时展示梦幻的樱花飘落动画，持续3秒后淡入主页面

#### Scenario: 页面加载
- **WHEN** 用户打开博客页面
- **THEN** 显示全屏樱花飘落动画，3秒后主内容淡入

### Requirement: 导航栏
固定顶部的梦幻风格导航栏，点击平滑滚动到对应区域

#### Scenario: 导航交互
- **WHEN** 用户点击导航项
- **THEN** 页面平滑滚动到对应区域，当前导航项高亮

### Requirement: 个人介绍区
展示头像、姓名、年级、座右铭，带有柔和的光晕效果

#### Scenario: 个人展示
- **WHEN** 用户查看个人介绍
- **THEN** 显示可爱的头像装饰框、姓名、年级、粉色主题的座右铭

### Requirement: 经历展示区
使用时间线形式展示编造的校园经历和项目经验

#### Scenario: 经历浏览
- **WHEN** 用户滚动查看经历
- **THEN** 时间线元素依次淡入，每条经历带有可爱的图标装饰

### Requirement: 技能展示区
以技能卡片形式展示各项能力，带有渐变背景和悬浮效果

#### Scenario: 技能浏览
- **WHEN** 用户查看技能区域
- **THEN** 技能卡片带有柔和的渐变背景，悬浮时微微上浮

### Requirement: 作品展示区
展示项目作品，带有图片预览和简单描述

#### Scenario: 作品浏览
- **WHEN** 用户查看作品集
- **THEN** 作品以网格形式排列，悬浮显示项目信息

### Requirement: 联系方式区
展示联系方式，带有可爱的交互按钮

#### Scenario: 联系交互
- **WHEN** 用户点击联系方式按钮
- **THEN** 弹出提示或复制联系方式

### Requirement: 页脚
带有装饰性元素和版权信息

## MODIFIED Requirements
无

## REMOVED Requirements
无

## Design Specification
### 色彩方案
- 主色调：#FFB7C5（樱花粉）
- 辅助色：#FFC0CB（浅粉）、#E6E6FA（淡紫）、#98FB98（薄荷绿）
- 强调色：#FF69B4（Hot Pink）、#FFD700（金色）
- 背景：#FFF5F7（淡粉白）到#F8F0FF（淡紫白）的渐变
- 文字：#4A4A4A（深灰）、#FF69B4（粉色用于标题）

### 字体
- 标题：'Comic Sans MS', ' cursive', sans-serif（可爱风格）
- 正文：'Microsoft YaHei', sans-serif

### 动画效果
- 樱花飘落：CSS动画，随机速度、旋转、透明度变化
- 星星闪烁：CSS关键帧动画
- 卡片悬浮：transform: translateY(-10px)
- 页面滚动：Intersection Observer触发的淡入效果
- 导航点击：scroll-behavior: smooth

### 布局
- 最大宽度：1200px，居中显示
- 响应式：移动端适配，单列布局
- 区块间距：80px
- 内边距：20px（移动端）、40px（桌面端）

### 创意元素
- 樱花花瓣飘落背景动画
- 导航栏带有蝴蝶结装饰
- 时间线使用樱花图标
- 技能卡片带有彩虹渐变边框
- 作品展示使用拍立得相框效果
- 页脚添加可爱的小兔子图标
