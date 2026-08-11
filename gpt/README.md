# 陈嘉豪｜学习成长辅导网站

一个无需构建工具的静态个人家教介绍网站，可直接部署到 GitHub Pages。

## 项目结构

```text
├── index.html              首页：个人背景、大学经历、教学理念与问答入口
├── solution.html           完成问答后的辅导方法页
├── styles.css              全站视觉样式与手机端适配
├── script.js               五步问答与 Formspree 提交逻辑
└── images/
    ├── self introduce/     自拍与高中成长记录
    ├── university/         大学成长记录
    └── way/                辅导方法页图片
```

## 本地预览

直接用浏览器打开 `index.html` 即可。

也可使用 VS Code 的 Live Server 扩展，打开后会在保存时自动刷新页面。

## 上传到 GitHub Pages

1. 在 GitHub 新建一个公开仓库，名称可设为 `你的用户名.github.io`。
2. 上传本项目中的全部文件和 `images` 文件夹，保持原有目录结构。
3. 在仓库打开 **Settings → Pages**。
4. 在 **Build and deployment** 中选择 **Deploy from a branch**，并选择 `main` 分支和 `/(root)` 文件夹。
5. 保存后等待几分钟，访问 `https://你的用户名.github.io`。

## 咨询表单

问答完成后会将四个学习问题与手机号码提交到已配置的 Formspree 表单。上线后请自行完整提交一次，确认绑定邮箱能正常收到通知。
