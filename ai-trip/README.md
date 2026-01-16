没问题，已经在手册的开头部分新增了“常用工具与控制台入口”章节，并对核心操作和小白容易忽视的细节进行了重点标注。

这是一份为您整理的、从零开始的 **aitripai.com 开站与运维保姆级实操手册**：

---

# aitripai.com 零基础建站与运维实操手册

## 零、 常用工具与控制台入口（建议收藏）

* **域名管理 (Dynadot)**: [https://www.dynadot.com/](https://www.dynadot.com/) —— 用于修改 Name Servers（服务器名称）。
* **服务器管理 (阿里云控制台)**: [https://console.aliyun.com/](https://console.aliyun.com/) —— 用于查看 IP、管理防火墙端口。
* **安全与加密 (Cloudflare)**: [https://dash.cloudflare.com/](https://dash.cloudflare.com/) —— 用于 CDN 加速、开启 Flexible HTTPS。
* **代码托管 (GitHub)**: [https://github.com/](https://github.com/) —— 后续账单问题解决后，用于自动化部署。
* **你的网站**: [https://aitripai.com](https://www.google.com/search?q=https://aitripai.com) —— 检查运行结果。

---

## 一、 服务器环境“装修”（仅需执行一次）

**注意**：你的服务器物理内存仅有 1GB。如果不执行以下操作，后续安装或运行程序时服务器极易因“脑容量不足”而死机。

### 1. 开启虚拟内存 (Swap) —— **核心必做**

* **操作步骤**：
1. `ssh root@47.82.212.185` 登录服务器。
2. 依次复制并执行以下命令：


```bash
sudo dd if=/dev/zero of=/swapfile bs=1M count=2048 # 创建 2G 虚拟空间
sudo chmod 600 /swapfile
sudo mkswap /swapfile
sudo swapon /swapfile # 立即开启
echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab # 设置永久生效

```



### 2. 安装必要软件

* **操作步骤**：
```bash
# 安装运行环境 Node.js 20
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs nginx
# 安装后台管理器 PM2 (让网站关掉窗口也能跑)
sudo npm install pm2 -g

```



---

## 二、 部署与更新网站（日常核心操作）

由于目前 GitHub Actions 自动化受限，采用手动“搬运”代码的流程。路径锁定为：`/usr/share/nginx/html/aitripai/`。

### 1. 【本地电脑操作】代码打包与推送

* **第一步：本地编译**
在你的本地电脑项目根目录运行：`npm run build`。
* **第二步：同步文件**（确保在项目根目录下执行）：
```bash
# 这一行会将你本地打包好的内容“推”到服务器
rsync -avz --delete --exclude 'node_modules' --exclude '.git' ./ root@47.82.212.185:/usr/share/nginx/html/aitripai/

```



### 2. 【服务器操作】启动或让新代码生效

* **首次部署需启动**：
```bash
cd /usr/share/nginx/html/aitripai/
npm install --production # 安装运行所需的包
pm2 start npm --name "aitripai" -- start
pm2 save

```


* **后续更新页面后**：
```bash
# 重点：rsync 完之后，必须执行这一步，新页面才会显示
pm2 restart aitripai

```



---

## 三、 Nginx 访问配置（仅需执行一次）

这一步是让“门卫”（Nginx）知道如何把访客带到你的 Next.js 程序中。

1. **删除旧配置**：`rm -f /etc/nginx/sites-enabled/default`
2. **创建新配置**：`nano /etc/nginx/conf.d/aitripai.conf`
3. **粘贴以下内容**（已适配 Cloudflare）：
```nginx
server {
    listen 80;
    server_name aitripai.com www.aitripai.com hk.aitripai.com;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        # 适配 Cloudflare 的关键头部
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}

```


4. **重启生效**：`nginx -t && systemctl restart nginx`

---

## 四、 核心重点：为什么我更新了页面却没变？

**如果遇到页面没更新，请按顺序检查这三点：**

1. **PM2 没重启**：在服务器里执行了 `rsync` 后，必须执行 `pm2 restart aitripai`。
2. **Cloudflare 缓存**：登录 Cloudflare -> Caching -> Configuration -> 点击 **Purge Everything（清除所有内容）**。
3. **浏览器缓存**：使用“无痕模式”访问，或按 `Ctrl+F5` 强制刷新。

---

## 五、 HTTPS 开启 (Cloudflare 方案)

在不操作服务器证书的情况下，最快实现 HTTPS 的方案：

1. **Dynadot**：将 Name Servers（名称服务器）修改为 Cloudflare 提供的地址。
2. **Cloudflare**：
* **SSL/TLS 模式**：必须选 **Flexible (灵活)**。
* **Edge Certificates**：开启 **Always Use HTTPS**。



---

*文档版本：2026-01-16 V1.2*