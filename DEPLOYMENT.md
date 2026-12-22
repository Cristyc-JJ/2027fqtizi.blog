# 2027fqtizi.blog 部署与 Algolia DocSearch 配置指南

## 1. 本地开发与构建

```bash
npm install
npm run dev      # 本地预览
npm run build    # 生成静态站点至 docs/.vitepress/dist
npm run audit    # 运行内容、字数、Logo 与外链合规审计
```

## 2. Algolia DocSearch 配置说明

站点已在 `docs/.vitepress/config.ts` 中预留标准 **Algolia DocSearch** 环境变量接口。

当前**未提供** Algolia 凭据时，站点自动启用 VitePress 内置本地全文检索，避免出现搜索弹窗不可用的假上线状态。

申请并通过 DocSearch（或自建 Algolia 应用）后，在构建环境中传入以下三个环境变量即可无缝切换：

```bash
ALGOLIA_APP_ID=你的AppID
ALGOLIA_API_KEY=你的只读Search_Only_API_Key
ALGOLIA_INDEX_NAME=你的Index名称
npm run build
```

> 安全提醒：切勿在前端代码或仓库中提交 Admin API Key。

## 3. Apache 静态部署步骤

1. 执行 `npm run build`，将 `docs/.vitepress/dist/` 目录下的**全部文件（含隐藏文件 `.htaccess`）**上传至 Apache 站点根目录（如 `/var/www/2027fqtizi.blog/public_html/`）。
2. 确保 Apache 已启用以下模块：`mod_rewrite`、`mod_headers`、`mod_deflate`、`mod_expires`。
3. 虚拟主机配置需允许 `.htaccess` 覆盖：
   ```apache
   <Directory /var/www/2027fqtizi.blog/public_html>
       AllowOverride All
       Require all granted
   </Directory>
   ```
4. 配置 HTTPS 证书后，取消 `.htaccess` 中 `RewriteCond %{HTTPS} off` 两行注释即可启用全站强制 HTTPS。
5. 部署完成后检查：
   - `/sitemap.xml` 是否可正常访问并返回 `200 OK`
   - `/robots.txt` 是否指向 `https://2027fqtizi.blog/sitemap.xml`
   - 任意不存在路径是否返回 `404` 并展示自定义 `404.html`
