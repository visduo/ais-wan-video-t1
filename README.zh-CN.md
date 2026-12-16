---
locale: zh-CN
---
# EchoStack Wan 视频生成 T1

通过 New API 创建 HappyWan 异步视频生成任务。

## 渠道设置

渠道类型选任务插件（61），绑定 `EchoStack Wan Video Generations T1`。Base URL 和密钥从 EchoStack 网关控制台中获取。插件不内置默认地址，渠道 Base URL 为必填项。

如果上游是另一台 New API 网关，渠道类型选 New API（60），填写该网关的地址和令牌。该渠道下插件会在 Base URL 后追加 `/ali`，上游网关也需要安装本插件。

## 模型

| 模型 | 分辨率 | 时长 | 画面比例 |
| --- | --- | --- | --- |
| `happywan` | 480P、720P、1080P | 2 至 45 秒；省略或 `-1` 表示自动 | adaptive、21:9、16:9、4:3、1:1、3:4、9:16 |
| `happywan-prime` | 480P、720P、1080P | 2 至 45 秒；省略或 `-1` 表示自动 | adaptive、21:9、16:9、4:3、1:1、3:4、9:16 |
| `ais-happywan-video-test` | 480P、720P、1080P | 2 至 45 秒；省略或 `-1` 表示自动 | adaptive、21:9、16:9、4:3、1:1、3:4、9:16 |

## 接口

| 接口 | 用途 |
| --- | --- |
| `POST /api/v1/services/aigc/video-generation/video-synthesis` | 提交任务 |
| `GET /api/v1/tasks/{task_id}` | 查询任务状态 |

插件同时声明 `openai_responses` 协议（支持流式、同步和后台模式）以及 OpenAI 兼容的 `openai_video` 协议。

## 计费

`seconds` 是计费总时长，`input_seconds` 是参考视频输入时长，`output_seconds` 是生成视频输出时长。提交时插件预留 20 秒并记录所选 `resolution`；任务完成后以上游返回的实际输入和输出秒数替换预估值。

请为每个模型支持的每种分辨率和时长计费字段设置价格。

## 示例

    curl https://gateway.example.com/api/v1/services/aigc/video-generation/video-synthesis \
      -H "Authorization: Bearer sk-..." \
      -H "Content-Type: application/json" \
      -H "X-DashScope-Async: enable" \
      -d '{"model": "happywan", "input": {"prompt": "清晨窗台上的一只猫"}, "parameters": {"resolution": "720P", "duration": 5}}'

再用返回的任务 ID 轮询状态：

    curl https://gateway.example.com/api/v1/tasks/TASK_ID \
      -H "Authorization: Bearer sk-..."

## 参考素材

将参考素材放入 `input.media`。支持的类型有 `first_frame`、`last_frame`、`reference_image`、`reference_video` 和 `reference_audio`。首尾帧不能与参考素材同时使用。

    {"input": {"media": [{"type": "reference_image", "url": "https://example.com/cat.png"}]}}

使用 `reference_task_type` 选择 `auto`、`reference`、`edit` 或 `extend`。`edit` 需要参考视频、`ratio=adaptive` 和 `duration=-1`。`extend` 只接受参考视频，并且同样需要 `ratio=adaptive`。

## 限制

- `model` 必填，且必须是 `happywan`、`happywan-prime` 或 `ais-happywan-video-test`。
- 请求必须包含 `input.prompt` 或至少一个 `input.media` 项。
- 素材必须是 HTTP(S)、OSS 或 data URL，参考视频不支持 data URL。
- 素材总数最多 70 个：首帧 1 个、尾帧 1 个、参考图 50 个、参考视频 10 个、参考音频 10 个。
- 不支持 `callback_url`、`prompt_extend` 和 `seed`。
- 不接受 multipart 文件上传，请直接传入素材 URL。
