# 多客户端代理节点订阅汇聚中心

把已有节点和订阅放进同一个编辑框，保存一次，再按设备复制各自的订阅地址。上游内容变化后，客户端刷新原地址即可重新获取。转换在你自己的 Cloudflare Worker 中完成，二维码由管理页在浏览器本地生成。

**第一次部署请用 [dist/worker.js](dist/worker.js)**。这个文件已经打包好依赖。项目不包含可用节点、订阅服务或预设账号，也不会替你搭建代理服务器、注册 WARP 或测速选 IP。

[部署教程](#部署教程) · [第一次使用](#第一次使用) · [客户端选择](#客户端选择) · [维护与排错](#维护与排错) · [源码构建](#源码构建)

## 部署教程

准备一个 Cloudflare 账号、一台能打开控制台的设备，以及有权使用的节点或订阅。只做汇聚无需 VPS。第一次建议建全新 Worker 和独立 KV，避免覆盖其他服务。

### 1. 准备两把不同的密钥

用密码管理器分别生成两个独立的随机字符串，建议各用 32 字节随机数的十六进制表示。也可以在装有 Node.js 的可信电脑上运行下面的命令两次，每次保存一行结果。不要在共享终端、在线生成器或录屏时操作。

```sh
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

| 名称 | 类型 | 用途 |
| --- | --- | --- |
| TOKEN | Secret，必填 | 管理员访问、编辑和保存来源，仅自己持有 |
| GUESTTOKEN | Secret，必填 | 客户端读取订阅，有权下载节点凭据 |
| KV | KV Namespace 绑定 | 使用网页编辑、持久保存和故障回退时必需 |
| SUBNAME | 文本，可选 | 管理页标题和下载文件名，默认 多客户端代理节点订阅汇聚中心 |
| SUBUPTIME | 文本，可选 | 建议客户端刷新间隔，单位小时，默认 6，最小 1 |

两把密钥不可相同。只在 Cloudflare 后台填写真实值。不要把密钥、管理页面截图、订阅二维码、含参数的日志放进 GitHub 或 Issue。

### 2. 创建 Worker 并粘贴代码

1. 登录 [Cloudflare 控制台](https://dash.cloudflare.com/)，确认左上角选对账号。进入 **Workers & Pages**，创建一个 Worker，选择 Hello World 起步，填写未占用的服务名并部署。
2. 回到本仓库打开 [dist/worker.js](dist/worker.js)，点击 **Raw**，全选复制纯文本。如果 GitHub 页面折叠了大文件，下载原文件后用文本编辑器打开。不要复制网页框架、行号或 Markdown 围栏。
3. 回到刚创建的 Worker，打开 **Edit code / 编辑代码**，用复制的全部内容替换默认入口代码。保存并部署。此时未配置密钥，看到 HTTP 503 属于预期。
4. 在 Worker 的 **Settings → Variables and Secrets** 中添加两个 **Secret**，名称严格使用上表大写拼写。保存并部署。不要把密钥粘到代码中。参阅 [Cloudflare Secrets](https://developers.cloudflare.com/workers/configuration/secrets/)。

### 3. 绑定 KV

1. 在同一个账号的 **Storage & Databases → KV** 中创建命名空间，名称可以自定，例如 `subscription-hub-data`。
2. 回到该 Worker 的 **Bindings**，选择添加绑定，类型选择 **KV namespace**。变量名填 `KV`，下拉选择刚才的命名空间。保存并部署。参阅 [KV 绑定](https://developers.cloudflare.com/kv/concepts/kv-bindings/)。
3. 无需手工创建键。管理页首次保存会写入 `LINK.txt`。如果部署多个实例并希望数据隔离，请分别使用不同的空间和密钥。

### 4. 找到访问地址

在 Worker 的域名与路由设置中查看已启用的 HTTPS 地址。已有托管在 Cloudflare 的域名时，也可以按 [自定义域名指南](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/) 绑定一个未用于其他服务的子域。建议直接绑定到域名根路径。

以下示例使用保留域名，请将域名和大写占位符替换为你自己的值。不要保留多余斜杠。

| 谁使用 | 地址示意 |
| --- | --- |
| 管理员用浏览器打开 | `https://sub.example.com/ADMIN_TOKEN` |
| 客户端只读订阅 | `https://sub.example.com/?token=GUEST_TOKEN&target=base64` |

管理地址末尾不加斜杠或查询参数。只访问首页可能看到欢迎页。客户端只使用管理页生成的访客地址。URL 可能留在浏览器历史和访问日志里，请按密码管理。

## 第一次使用

### 先用虚构节点检查界面

把下面一行粘进编辑框，点击 **检测与预览**，展开节点名称。应看到 1 条普通 VLESS 节点。示例只验证解析，地址不可连接。确认后删除示例，换成自己的内容。

```text
vless://11111111-1111-4111-8111-111111111111@192.0.2.1:443?security=tls&type=ws&host=edge.example.com&sni=edge.example.com&path=%2Fws#Demo
```

### 多个来源怎么填

每行一个网址或分享链接，允许空行。以 # 开头的整行作为注释。可在远程网址末尾添加 #名称，给它返回的普通节点加前缀。下面仅展示结构。

```text
# 两个远程来源
https://one.example.com/sub?token=SOURCE_A#线路A
https://two.example.com/feed?key=SOURCE_B#线路B

# 一条独立节点
trojan://DEMO_PASSWORD@edge.example.com:443?sni=edge.example.com#Demo
```

- 只添加可信且获授权的上游，优先 HTTPS。不要把当前 Worker 的输出地址填回自身，也要避免两个实例相互订阅。
- 可以单独粘贴完整 Clash YAML 或 sing-box JSON。需要与其他链接混用时，把完整配置作为可信的远程订阅地址单独占一行。只含远程 provider 引用、没有实际节点的文件无法直接展开。
- 支持的普通节点包括 VLESS、VMess、Shadowsocks、Trojan、Hysteria 2 和 TUIC 的部分参数组合。配置转换仅提取受支持的节点，原文件的分流规则、脚本、监听端口不会原样迁移。
- 如需 WARP，另起一行填写本人已有的兼容 WARP YAML 订阅，例如 `https://warp.example.com/sub?token=SOURCE_TOKEN`。注意普通 VLESS 名称里带 WARP，并不代表它是含前置和落地的完整配置。

### 检测、保存与刷新

1. 点 **检测与预览**，查看来源序号、解析数量、失败提示和各卡片的兼容数量。预览读取草稿，不会保存。普通节点按连接参数去重，同名但参数不同的节点自动编号。
2. 点 **保存订阅**。重新打开管理页确认编辑内容已保存。每次保存都会替换整个编辑框的内容。
3. 找到设备对应卡片，点 **复制** 或 **扫码**。点击名称可下载文件。复制失败时可以从弹窗手动复制。
4. 在客户端新建远程订阅或配置，粘贴地址并更新。先保留旧配置，确认新配置可用后再切换。要取消某个来源，删除对应行、保存并刷新客户端。
5. 固定的订阅地址可以返回变化的节点。只有上游实际更新、客户端重新下载后才会体现变化。手填固定 IP 不会自动优选。

## 客户端选择

| 入口或 target | 得到的内容 | 导入方式 |
| --- | --- | --- |
| v2rayN、v2rayNG、Shadowrocket、Hiddify、Base64 | Base64 编码的分享链接列表 | 新建订阅分组，粘贴地址，保存后更新该分组 |
| Mihomo、Clash、FlClash | 完整 YAML，包含可用的 WARP 分组 | 新建远程配置，下载并启用，在代理组中选择 |
| singbox | 完整 JSON，含 TUN 和自动路由 | 在兼容客户端添加远程配置，启用前检查路由和权限 |
| Xray | 普通 VLESS TCP、WS、HTTPUpgrade 子集 | 下载为独立 JSON，检查本地 SOCKS 端口 10808 是否空闲，默认走第一条出站 |
| Surge、QuanX、Loon | 对应格式的完整配置 | 添加远程配置，留意客户端版本及支持协议 |
| Auto | 按请求的 User-Agent 识别，未知返回 Base64 | 自动识别错误时改用指定格式 |
| Raw | 明文分享链接 | 用于逐行核对和手动导入，注意保护凭据 |
| Provider | Clash 的 proxies 列表 | 在已有配置中作为节点提供者引用 |
| Outbounds | sing-box 的 outbounds 片段 | 合并进已有配置，检查标签冲突 |

**v2rayN 想逐条选节点**，使用 v2rayN 或 Base64 地址。完整 WARP 的前置和落地组请在兼容的 Mihomo 内核中选择，先在 PROXY 找到对应组，再展开前置或落地。Provider 与普通分享链接无法完整表达这些依赖。FlClash 的实际支持取决于内置内核。

同一份来源在不同入口数量可能不同。sing-box 会跳过 XHTTP 和无法表达的证书固定等选项。Surge 的 Salamander 需要 [支持该参数的版本](https://manual.nssurge.com/policies/hysteria2.html)，且不输出上行带宽提示。订阅可下载不代表节点可连接，请在实际设备上验证。

## 维护与排错

| 现象 | 检查步骤 |
| --- | --- |
| 503 | 确认两项 Secret 均已设置、值不同，并部署到正确环境 |
| 看到欢迎页、下载文件或找不到编辑框 | 用普通浏览器打开管理员路径，检查 KV 绑定名、域名、路径和末尾斜杠 |
| 保存返回 403 | 先在受信任的本地环境保留草稿，重新打开管理员页面。访客链接无法写入 |
| 返回 422 或节点为零 | 先预览一条示例，再逐个恢复来源，查看目标格式不支持的参数、来源响应和循环引用 |
| 数量突然减少 | 查看预览和响应头，区分重复、上游临时失败、返回空列表和格式过滤 |
| 配置已保存但客户端未变化 | 检查客户端实际使用的地址和分组，稍后手动更新。KV 跨地区同步可能有延迟 |
| 复制或扫码失败 | 使用 HTTPS 和允许脚本的浏览器，或复制卡片名称对应的链接地址 |

**读取限制**。远程来源最多 16 个，每批 4 路，每次请求超时 12 秒，单源 2 MiB，远程总计 16 MiB，节点上限 5000。平台资源限额可能使实际容量更低。已识别的 WARP 来源遇到网络错误、超时或 5xx 时重试一次。

**数据保留**。每次优先获取实时内容。普通远程源成功解析后，Worker 可能把含节点凭据的原文写入 KV 的 `fallback:` 键，约每 6 小时更新一次，24 小时过期。超时、请求失败、429 或 5xx 时才尝试回退。删除来源后不再使用其快照，旧数据仍可留到过期。已识别 WARP 源不使用此快照。响应头 `x-subscription-count` 表示生成条数，`x-subscription-failed` 和 `x-subscription-fallback` 标记失败与回退的来源序号。

**可选高级设置**。正常使用可全部留空。无已保存内容时可由 LINK 提供初始值。LINKSUB 和 WARP 会另行追加来源，删除编辑框内容不会删除这些变量。含凭据的值应使用 Secret。TGTOKEN 与 TGID 同时设置会向 Telegram 发送操作事件和访问 IP，默认不启用。URL 和 URL302 可改变未授权页面，建议保持未设置。

**泄露处理**。访客地址泄露就更换 GUESTTOKEN、重新部署并更新客户端。管理地址泄露时还要更换 TOKEN，检查来源是否被改动。已下载的节点凭据不会随访客令牌自动失效，必要时在上游撤销并重新签发。备份请离线加密保存。

**升级与回退**。先备份编辑框和当前脚本，记录绑定名称。用新版 dist/worker.js 替换代码，保留原 KV、域名、密钥。先复测管理页、预览及原访客链接，再更新客户端。需要回退时重新部署备份脚本，KV 数据需独立恢复。

## 源码构建

使用 Node.js 22 或更新版本和 npm。在仓库根目录执行以下命令。

```sh
npm ci
npm run build
npm test
```

构建先生成管理页脚本，再把 Worker 和依赖打包进 `dist/worker.js`。测试使用虚构数据和模拟请求。修改源码后重新构建，检查差异与敏感信息，确认无误后再提交。

第三方依赖声明见 [THIRD_PARTY.md](THIRD_PARTY.md)。仅处理有权使用的订阅，请遵守当地法律、平台条款和服务提供方的使用规则。
