# 柜台多语电子纸与可读发布

合成柜台两面电子纸由独立控制器驱动。样本提供可校对短写和自制小尺寸字模。

[设备资料](protocol.md) 说明输入格式和台架约定，合成记录见 `data/inputs.json`。

使用 Node.js 22.14.0，运行依赖来自 Node.js 标准库。

- `npm ci --offline --ignore-scripts --no-audit` 核对锁文件。
- `npm run build` 检查资料浏览脚本的语法。
- `npm run inspect` 列出本地来件类型及条数。可用 `npm run inspect -- <本地JSON路径>` 读取另一份同格式资料。
- `npm test` 核对合成资料的关键事实并检查本机 TCP 资料传输。

可用 `docker build -t service-sign-displays .` 构建固定版本环境，再运行 `docker run --rm --network none service-sign-displays`。
