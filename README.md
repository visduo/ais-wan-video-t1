---
translations:
  zh-CN: README.zh-CN.md
---
# EchoStack Wan Video Generations T1

Creates asynchronous HappyWan video generation tasks through New API.

## Channel setup

Choose the Task Plugin (61) channel type and bind `EchoStack Wan Video Generations T1`. Enter the Base URL and key from the EchoStack gateway console. The plugin ships no default address, so the channel Base URL is required.

If the upstream is another New API gateway, choose the New API (60) channel type and enter that gateway's address and token. The plugin appends `/ali` to the channel Base URL for that channel type, and the upstream gateway also needs this plugin installed.

## Models

| Model | Resolutions | Duration | Aspect ratios |
| --- | --- | --- | --- |
| `happywan` | 480P, 720P, 1080P | 2 to 45 seconds; omitted or `-1` means automatic | adaptive, 21:9, 16:9, 4:3, 1:1, 3:4, 9:16 |
| `happywan-prime` | 480P, 720P, 1080P | 2 to 45 seconds; omitted or `-1` means automatic | adaptive, 21:9, 16:9, 4:3, 1:1, 3:4, 9:16 |
| `ais-happywan-video-test` | 480P, 720P, 1080P | 2 to 45 seconds; omitted or `-1` means automatic | adaptive, 21:9, 16:9, 4:3, 1:1, 3:4, 9:16 |

## Endpoints

| Endpoint | Purpose |
| --- | --- |
| `POST /api/v1/services/aigc/video-generation/video-synthesis` | Submit a task |
| `GET /api/v1/tasks/{task_id}` | Read the task status |

The plugin also declares the `openai_responses` protocol with streaming, synchronous and background modes, and the OpenAI-compatible `openai_video` protocol.

## Billing

`seconds` is the total billable duration. `input_seconds` is reference-video input duration, and `output_seconds` is generated-video duration. At submission, the plugin reserves 20 seconds and records the selected `resolution`. When the task completes, upstream usage replaces the reservation with actual input and output seconds.

Set a price per model for each resolution and duration quantity you bill.

## Example

    curl https://gateway.example.com/api/v1/services/aigc/video-generation/video-synthesis \
      -H "Authorization: Bearer sk-..." \
      -H "Content-Type: application/json" \
      -H "X-DashScope-Async: enable" \
      -d '{"model": "happywan", "input": {"prompt": "A cat on a windowsill at sunrise"}, "parameters": {"resolution": "720P", "duration": 5}}'

Then poll the returned task id:

    curl https://gateway.example.com/api/v1/tasks/TASK_ID \
      -H "Authorization: Bearer sk-..."

## Reference media

Put references in `input.media`. Supported types are `first_frame`, `last_frame`, `reference_image`, `reference_video`, and `reference_audio`. First and last frames cannot be combined with reference media.

    {"input": {"media": [{"type": "reference_image", "url": "https://example.com/cat.png"}]}}

Use `reference_task_type` to choose `auto`, `reference`, `edit`, or `extend`. `edit` requires a reference video, `ratio=adaptive`, and `duration=-1`. `extend` accepts only reference video and also requires `ratio=adaptive`.

## Limits

- `model` is required and must be `happywan`, `happywan-prime`, or `ais-happywan-video-test`.
- A request needs `input.prompt` or at least one `input.media` entry.
- Media must be HTTP(S), OSS, or data URLs. Reference videos do not support data URLs.
- At most 70 media items are accepted: 1 first frame, 1 last frame, 50 reference images, 10 reference videos, and 10 reference audio files.
- `callback_url`, `prompt_extend`, and `seed` are rejected.
- Multipart file uploads are rejected; pass media URLs instead.
