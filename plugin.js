const WAN_MODELS = {
    happywan: {
        resolutions: ["480P", "720P", "1080P"],
        defaultResolution: "1080P",
        maxDuration: 45,
        defaultDuration: -1,
        ratios: ["adaptive", "21:9", "16:9", "4:3", "1:1", "3:4", "9:16"],
        referenceTaskTypes: ["auto", "reference", "edit", "extend"],
    },
    "happywan-prime": {
        resolutions: ["480P", "720P", "1080P"],
        defaultResolution: "1080P",
        maxDuration: 45,
        defaultDuration: -1,
        ratios: ["adaptive", "21:9", "16:9", "4:3", "1:1", "3:4", "9:16"],
        referenceTaskTypes: ["auto", "reference", "edit", "extend"],
    },
    "ais-happywan-video-test": {
        resolutions: ["480P", "720P", "1080P"],
        defaultResolution: "1080P",
        maxDuration: 45,
        defaultDuration: -1,
        ratios: ["adaptive", "21:9", "16:9", "4:3", "1:1", "3:4", "9:16"],
        referenceTaskTypes: ["auto", "reference", "edit", "extend"],
    },
};

const WAN_DURATION_MIN = 2;
const WAN_DURATION_MAX = 45;
const WAN_RESERVED_SECONDS = 20;
const WAN_PROMPT_MAX_LENGTH = 25000;
const WAN_MEDIA_MAX_COUNT = 70;
const WAN_MEDIA_LIMITS = {
    first_frame: 1,
    last_frame: 1,
    reference_image: 50,
    reference_video: 10,
    reference_audio: 10,
};
const WAN_PARAMETER_KEYS = [
    "reference_task_type",
    "resolution",
    "ratio",
    "duration",
    "audio",
    "return_last_frame",
    "output_format",
    "watermark",
];
const ERROR_CODES = {
    400: "InvalidParameter",
    401: "InvalidApiKey",
    403: "AccessDenied",
    404: "NotFound",
    409: "Conflict",
    413: "BadRequest.TooLarge",
    429: "Throttling",
    503: "ServiceUnavailable",
};

export const meta = {
    apiVersion: 1,
    key: "visduo_ais-wan-video-t1",
    name: "EchoStack Wan Video Generations T1",
    description: {
        en: "EchoStack HappyWan video generation T1",
        zh: "EchoStack HappyWan 视频生成 T1",
    },
    version: "1.0.1",
    author: {
        name: "多栈科技",
    },
    website: "https://www.echostack.net/",
    models: [
        "happywan",
        "happywan-prime",
        "ais-happywan-video-test",
    ],
    fetchMode: "per_task",
    upstreams: [
        "vendor",
        "new_api",
    ],
    requiredCapabilities: [
        "duration-auto@1",
    ],
    usageSchema: {
        seconds: {
            type: "number",
            unit: "second",
            description: {
                en: "Total billable video duration in seconds",
                zh: "计费视频总时长（秒）",
            },
        },
        input_seconds: {
            type: "number",
            unit: "second",
            description: {
                en: "Reference video input duration in seconds",
                zh: "参考视频输入时长（秒）",
            },
        },
        output_seconds: {
            type: "number",
            unit: "second",
            description: {
                en: "Generated video output duration in seconds",
                zh: "生成视频输出时长（秒）",
            },
        },
        resolution: {
            enum: [
                "480P",
                "720P",
                "1080P",
            ],
            enumLabels: {
                "480P": {
                    en: "480P",
                    zh: "480P",
                },
                "720P": {
                    en: "720P",
                    zh: "720P",
                },
                "1080P": {
                    en: "1080P",
                    zh: "1080P",
                },
            },
            description: {
                en: "Output video resolution",
                zh: "输出视频分辨率",
            },
        },
    },
    usageExamples: [
        {
            label: "720P · 5s",
            facts: {
                seconds: 5,
                input_seconds: 0,
                output_seconds: 5,
                resolution: "720P",
            },
        },
        {
            label: "1080P · 5s input + 6s output",
            facts: {
                seconds: 11,
                input_seconds: 5,
                output_seconds: 6,
                resolution: "1080P",
            },
        },
    ],
    usageProfiles: [
        {
            models: [
                "happywan",
                "happywan-prime",
                "ais-happywan-video-test",
            ],
            schema: {
                seconds: {
                    type: "number",
                    unit: "second",
                    description: {
                        en: "Total billable video duration in seconds",
                        zh: "计费视频总时长（秒）",
                    },
                },
                input_seconds: {
                    type: "number",
                    unit: "second",
                    description: {
                        en: "Reference video input duration in seconds",
                        zh: "参考视频输入时长（秒）",
                    },
                },
                output_seconds: {
                    type: "number",
                    unit: "second",
                    description: {
                        en: "Generated video output duration in seconds",
                        zh: "生成视频输出时长（秒）",
                    },
                },
                resolution: {
                    enum: [
                        "480P",
                        "720P",
                        "1080P",
                    ],
                    enumLabels: {
                        "480P": {
                            en: "480P",
                            zh: "480P",
                        },
                        "720P": {
                            en: "720P",
                            zh: "720P",
                        },
                        "1080P": {
                            en: "1080P",
                            zh: "1080P",
                        },
                    },
                    description: {
                        en: "Output video resolution",
                        zh: "输出视频分辨率",
                    },
                },
            },
            examples: [
                {
                    label: "720P · 5s",
                    facts: {
                        seconds: 5,
                        input_seconds: 0,
                        output_seconds: 5,
                        resolution: "720P",
                    },
                },
                {
                    label: "1080P · 5s input + 6s output",
                    facts: {
                        seconds: 11,
                        input_seconds: 5,
                        output_seconds: 6,
                        resolution: "1080P",
                    },
                },
            ],
        },
    ],
    routes: [
        {
            method: "POST",
            path: "/api/v1/services/aigc/video-generation/video-synthesis",
            type: "submit",
            decode: "createTask",
            render: "taskCreated",
            models: [
                "happywan",
                "happywan-prime",
                "ais-happywan-video-test",
            ],
        },
        {
            method: "GET",
            path: "/api/v1/tasks/:task_id",
            type: "query",
            render: "taskStatus",
        },
    ],
    protocols: [
        {
            name: "openai_responses",
            supports: [
                "stream",
                "sync",
                "background",
            ],
            models: [
                "happywan",
                "happywan-prime",
                "ais-happywan-video-test",
            ],
        },
        {
            name: "openai_video",
            models: [
                "happywan",
                "happywan-prime",
                "ais-happywan-video-test",
            ],
        },
    ],
};

function trimmed(value) {
    return String(value === undefined || value === null ? "" : value).trim();
}

function objectValue(value, name) {
    if (value === undefined || value === null) return {};
    if (typeof value !== "object" || Array.isArray(value)) {
        throw new Error(name + " must be an object");
    }
    return value;
}

function apiRoot(ctx) {
    const base = trimmed(ctx.baseUrl).replace(/\/+$/, "");
    return base + (ctx.upstream && ctx.upstream.kind === "new_api" ? "/ali" : "");
}

function authorization(ctx) {
    const key = trimmed(ctx.apiKey);
    if (key) {
        const token = key.replace(/^Bearer\s+/i, "");
        if (!token || /\s/.test(token)) throw new Error("invalid upstream channel key");
        return "Bearer " + token;
    }
    const header = trimmed(ctx.authHeader);
    if (/^Bearer\s+\S+$/i.test(header)) return header;
    throw new Error("upstream channel key is missing");
}

function modelName(ctx) {
    return trimmed(
        ctx.upstreamModel ||
        ctx.model ||
        (ctx.requestBody && ctx.requestBody.model)
    );
}

function modelProfile(ctx) {
    const model = modelName(ctx);
    if (!Object.prototype.hasOwnProperty.call(WAN_MODELS, model)) {
        throw new Error("unsupported Wan model: " + model);
    }
    return WAN_MODELS[model];
}

function normalizeResolution(value) {
    let resolution = trimmed(value).toUpperCase();
    if (!resolution) return "";
    if (!resolution.endsWith("P")) resolution += "P";
    return resolution;
}

function truncatePrompt(value) {
    const chars = Array.from(String(value || ""));
    return chars.length > WAN_PROMPT_MAX_LENGTH
        ? chars.slice(0, WAN_PROMPT_MAX_LENGTH).join("")
        : chars.join("");
}

function resolveResolution(ctx, req) {
    const profile = modelProfile(ctx);
    const metadata = objectValue(req.metadata, "metadata");
    const parameters = objectValue(metadata.parameters, "metadata.parameters");
    const raw = parameters.resolution ?? req.resolution ?? profile.defaultResolution;
    const resolution = normalizeResolution(raw);
    if (!profile.resolutions.includes(resolution)) {
        throw new Error(modelName(ctx) + " resolution must be one of " + profile.resolutions.join(", "));
    }
    return resolution;
}

function resolveDuration(ctx, req) {
    const profile = modelProfile(ctx);
    const metadata = objectValue(req.metadata, "metadata");
    const parameters = objectValue(metadata.parameters, "metadata.parameters");
    const raw = parameters.duration ?? req.duration ?? req.seconds;
    if (raw === undefined || raw === null || raw === "") return profile.defaultDuration;
    const duration = Number(raw);
    if (duration === -1) return -1;
    if (!Number.isInteger(duration) || duration < WAN_DURATION_MIN || duration > WAN_DURATION_MAX) {
        throw new Error(
            modelName(ctx) +
            " duration must be -1 or an integer between " +
            WAN_DURATION_MIN +
            " and " +
            WAN_DURATION_MAX
        );
    }
    return duration;
}

function mediaFromRequest(req) {
    const metadata = objectValue(req.metadata, "metadata");
    const input = objectValue(metadata.input, "metadata.input");
    if (input.media !== undefined) {
        if (!Array.isArray(input.media)) throw new Error("input.media must be an array");
        return input.media.map(function (item) {
            if (!item || typeof item !== "object" || Array.isArray(item)) {
                throw new Error("input.media entries must be objects");
            }
            const type = trimmed(item.type);
            const url = trimmed(item.url);
            if (!Object.prototype.hasOwnProperty.call(WAN_MEDIA_LIMITS, type)) {
                throw new Error("invalid input.media type: " + type);
            }
            if (!url) throw new Error("input.media url is required");
            if (!/^(https?:\/\/|oss:\/\/|data:)/i.test(url)) {
                throw new Error("input.media url must be an HTTP(S), OSS, or data URL");
            }
            if (type === "reference_video" && /^data:/i.test(url)) {
                throw new Error("reference_video does not support Base64 data URLs");
            }
            return { type: type, url: url };
        });
    }
    const media = [];
    const firstFrame = trimmed(
        input.first_frame_url ||
        input.img_url ||
        req.first_frame_url ||
        req.img_url ||
        req.image
    );
    const lastFrame = trimmed(input.last_frame_url || req.last_frame_url);
    if (firstFrame) media.push({ type: "first_frame", url: firstFrame });
    if (lastFrame) media.push({ type: "last_frame", url: lastFrame });
    if (Array.isArray(req.images)) {
        for (const image of req.images) {
            const url = trimmed(image);
            if (url) media.push({ type: "reference_image", url: url });
        }
    }
    if (Array.isArray(req.videos)) {
        for (const video of req.videos) {
            const url = trimmed(video);
            if (url) media.push({ type: "reference_video", url: url });
        }
    }
    if (Array.isArray(req.audios)) {
        for (const audio of req.audios) {
            const url = trimmed(audio);
            if (url) media.push({ type: "reference_audio", url: url });
        }
    }
    return media;
}

function hasMediaType(media, type) {
    return media.some(function (item) {
        return item.type === type;
    });
}

function hasReferenceMedia(media) {
    return media.some(function (item) {
        return ["reference_image", "reference_video", "reference_audio"].includes(item.type);
    });
}

function hasFrameMedia(media) {
    return media.some(function (item) {
        return item.type === "first_frame" || item.type === "last_frame";
    });
}

function convert(ctx) {
    const req = ctx.requestBody || {};
    const profile = modelProfile(ctx);
    const metadata = objectValue(req.metadata, "metadata");
    const nativeInput = objectValue(metadata.input, "metadata.input");
    const nativeParameters = objectValue(metadata.parameters, "metadata.parameters");
    const input = {};
    const prompt = truncatePrompt(trimmed(nativeInput.prompt ?? req.prompt));
    if (prompt) input.prompt = prompt;
    const media = mediaFromRequest(req);
    if (media.length) {
        if (media.length > WAN_MEDIA_MAX_COUNT) {
            throw new Error("input.media must not contain more than " + WAN_MEDIA_MAX_COUNT + " entries");
        }
        const counts = {};
        for (const item of media) {
            counts[item.type] = (counts[item.type] || 0) + 1;
            if (counts[item.type] > WAN_MEDIA_LIMITS[item.type]) {
                throw new Error("too many input.media entries for " + item.type);
            }
        }
        if (hasFrameMedia(media) && hasReferenceMedia(media)) {
            throw new Error("first_frame/last_frame cannot be combined with reference media");
        }
        input.media = media;
    }
    if (!trimmed(input.prompt) && !(input.media && input.media.length)) {
        throw new Error("input.prompt or input.media is required");
    }

    const parameters = {};
    for (const key of WAN_PARAMETER_KEYS) {
        if (Object.prototype.hasOwnProperty.call(nativeParameters, key)) {
            parameters[key] = nativeParameters[key];
        } else if (Object.prototype.hasOwnProperty.call(req, key)) {
            parameters[key] = req[key];
        }
    }
    parameters.resolution = resolveResolution(ctx, req);
    parameters.duration = resolveDuration(ctx, req);
    const ratio = trimmed(parameters.ratio ?? req.ratio ?? "adaptive");
    if (!profile.ratios.includes(ratio)) {
        throw new Error(modelName(ctx) + " ratio must be one of " + profile.ratios.join(", "));
    }
    parameters.ratio = ratio;
    const referenceTaskType = trimmed(
        parameters.reference_task_type ?? req.reference_task_type ?? "auto"
    );
    if (!profile.referenceTaskTypes.includes(referenceTaskType)) {
        throw new Error(
            modelName(ctx) +
            " reference_task_type must be one of " +
            profile.referenceTaskTypes.join(", ")
        );
    }
    parameters.reference_task_type = referenceTaskType;
    if (parameters.audio === undefined && req.audio !== undefined) parameters.audio = req.audio;
    if (parameters.audio === undefined) parameters.audio = true;
    if (typeof parameters.audio !== "boolean") throw new Error("audio must be a boolean");
    for (const key of ["return_last_frame", "watermark"]) {
        if (parameters[key] !== undefined && typeof parameters[key] !== "boolean") {
            throw new Error(key + " must be a boolean");
        }
    }
    if (
        parameters.output_format !== undefined &&
        !["mp4", "mov"].includes(parameters.output_format)
    ) {
        throw new Error("output_format must be mp4 or mov");
    }

    if (referenceTaskType !== "auto" && !hasReferenceMedia(media)) {
        throw new Error(referenceTaskType + " requires reference media");
    }
    if (referenceTaskType === "edit") {
        if (!hasMediaType(media, "reference_video")) {
            throw new Error("edit requires a reference_video");
        }
        if (ratio !== "adaptive") throw new Error("edit requires ratio=adaptive");
        if (parameters.duration !== -1) throw new Error("edit requires duration=-1");
    }
    if (referenceTaskType === "extend") {
        if (!hasMediaType(media, "reference_video")) {
            throw new Error("extend requires a reference_video");
        }
        if (
            hasMediaType(media, "reference_image") ||
            hasMediaType(media, "reference_audio")
        ) {
            throw new Error("extend only accepts reference_video");
        }
        if (ratio !== "adaptive") throw new Error("extend requires ratio=adaptive");
    }

    return {
        model: modelName(ctx),
        input: input,
        parameters: parameters,
    };
}

function videoURL(body) {
    const output = (body && body.output) || {};
    return trimmed(output.video_url || (output.results || {}).video_url);
}

function lastFrameURL(body) {
    const output = (body && body.output) || {};
    return trimmed(output.last_frame_url || (output.results || {}).last_frame_url);
}

function artifactData(ctx) {
    const data = (ctx && ctx.data) || {};
    if (
        data.data &&
        typeof data.data === "object" &&
        data.data.task_id &&
        Object.prototype.hasOwnProperty.call(data.data, "data")
    ) {
        return data.data.data || {};
    }
    return data;
}

function responsesInput(req) {
    const texts = [];
    const images = [];
    const videos = [];
    const audios = [];
    const input = req.input;
    if (typeof input === "string") {
        texts.push(input);
    } else if (Array.isArray(input)) {
        for (const item of input) {
            if (typeof item === "string") {
                texts.push(item);
                continue;
            }
            if (!item || typeof item !== "object" || Array.isArray(item)) continue;
            const content =
                item.content === undefined
                    ? [item]
                    : Array.isArray(item.content)
                        ? item.content
                        : [item.content];
            for (const part of content) {
                if (typeof part === "string") {
                    texts.push(part);
                    continue;
                }
                if (!part || typeof part !== "object" || Array.isArray(part)) continue;
                if (
                    ["input_text", "text"].includes(part.type) &&
                    typeof part.text === "string"
                ) {
                    texts.push(part.text);
                }
                if (["input_image", "image_url"].includes(part.type)) {
                    let image = part.image_url;
                    if (image && typeof image === "object") image = image.url;
                    if (trimmed(image)) images.push(trimmed(image));
                }
                if (part.type === "video_url") {
                    let video = part.video_url;
                    if (video && typeof video === "object") video = video.url;
                    if (trimmed(video)) videos.push(trimmed(video));
                }
                if (part.type === "input_audio") {
                    const audio = part.audio_url || part.audio || part.input_audio;
                    const url = audio && typeof audio === "object" ? audio.url : audio;
                    if (trimmed(url)) audios.push(trimmed(url));
                }
            }
        }
    }
    return {
        prompt: texts
            .filter(function (text) {
                return trimmed(text);
            })
            .join("\n"),
        images: images,
        videos: videos,
        audios: audios,
    };
}

function responsesVideoText(ctx) {
    const artifact = ctx && ctx.artifacts && ctx.artifacts.video;
    const url = trimmed(artifact && artifact.url);
    if (!url) throw new Error("video artifact is unavailable");
    const escaped = url
        .replace(/&/g, "&amp;")
        .replace(/"/g, "&quot;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
    return '<video controls src="' + escaped + '"></video>';
}

function actionFor(converted) {
    return converted.input.media && converted.input.media.length
        ? "image_to_video"
        : "text_to_video";
}

function requestModel(req) {
    const model = trimmed(req.model);
    if (!model) throw new Error("model is required");
    return model;
}

export const native = {
    createTask: function (ctx) {
        if (!ctx.body || ctx.body.kind !== "json") throw new Error("JSON body required");
        const body = ctx.body.value;
        if (!body || typeof body !== "object" || Array.isArray(body)) {
            throw new Error("request body must be an object");
        }
        const model = requestModel(body);
        if (body.callback_url !== undefined) throw new Error("callback_url is not supported");
        if (
            body.parameters &&
            typeof body.parameters === "object" &&
            !Array.isArray(body.parameters)
        ) {
            for (const key of ["prompt_extend", "seed"]) {
                if (Object.prototype.hasOwnProperty.call(body.parameters, key)) {
                    throw new Error(key + " is not supported by HappyWan");
                }
            }
        }
        const input = objectValue(body.input, "input");
        const parameters = objectValue(body.parameters, "parameters");
        const requestBody = {
            model: model,
            metadata: { input: input, parameters: parameters },
        };
        if (input.prompt !== undefined) requestBody.prompt = input.prompt;
        const media = mediaFromRequest(requestBody);
        return {
            kind: "submit",
            model: model,
            action: media.length ? "image_to_video" : "text_to_video",
            requestBody: requestBody,
        };
    },
    taskCreated: function (ctx, task) {
        return task.data || {};
    },
    taskStatus: function (ctx, task) {
        const data = task.data || {};
        const output = Object.assign({}, data.output || {}, { task_id: task.task_id });
        if (
            task.status === "FAILURE" &&
            ["PENDING", "RUNNING", undefined].includes(output.task_status)
        ) {
            output.task_status = "FAILED";
            output.code = "InternalError";
            output.message = task.fail_reason || "task failed";
        }
        return Object.assign({}, data, { output: output });
    },
    error: function (ctx, error) {
        if (error.httpStatus === 404 && ctx.params && ctx.params.task_id) {
            return {
                __status: 200,
                __body: {
                    request_id: error.requestId || "",
                    output: {
                        task_id: ctx.params.task_id,
                        task_status: "UNKNOWN",
                    },
                },
            };
        }
        return {
            code: ERROR_CODES[error.httpStatus] || "InternalError",
            message: error.message,
            request_id: error.requestId || "",
        };
    },
};

export function buildSubmitRequest(ctx) {
    const body = convert(ctx);
    body.model = trimmed(ctx.upstreamModel) || body.model;
    return {
        url: apiRoot(ctx) + "/api/v1/services/aigc/video-generation/video-synthesis",
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            Authorization: authorization(ctx),
            "X-DashScope-Async": "enable",
        },
        body: body,
        action: actionFor(body),
        rewriteModel: body.model,
    };
}

export function parseSubmitResponse(ctx, resp) {
    const body = (resp && resp.body) || {};
    if (body.code) {
        throw new Error(body.code + ": " + (body.message || "task creation failed"));
    }
    if (!body.output || !body.output.task_id) throw new Error("task_id is empty");
    return { taskId: body.output.task_id, taskData: body };
}

export function extractUsage(ctx) {
    const body = convert(ctx);
    if (ctx.usagePurpose === "billing_ratios") return null;
    return {
        seconds: WAN_RESERVED_SECONDS,
        input_seconds: 0,
        output_seconds: WAN_RESERVED_SECONDS,
        resolution: body.parameters.resolution,
    };
}

export function extractUsageOnComplete(task, taskResult, body) {
    if (!body) return {};
    const usage = body.usage || {};
    const facts = {};
    const inputSeconds = usage.input_video_duration;
    const outputSeconds = usage.output_video_duration;
    const validInput =
        typeof inputSeconds === "number" &&
        Number.isFinite(inputSeconds) &&
        inputSeconds >= 0;
    const validOutput =
        typeof outputSeconds === "number" &&
        Number.isFinite(outputSeconds) &&
        outputSeconds >= 0;
    if (validInput) facts.input_seconds = inputSeconds;
    if (validOutput) facts.output_seconds = outputSeconds;
    if (validInput && validOutput) facts.seconds = inputSeconds + outputSeconds;
    else if (validOutput) facts.seconds = outputSeconds;
    else if (validInput) facts.seconds = inputSeconds;
    else {
        const fallback = usage.duration ?? (body.output || {}).duration;
        if (
            typeof fallback === "number" &&
            Number.isFinite(fallback) &&
            fallback >= 0
        ) {
            facts.seconds = fallback;
            facts.output_seconds = fallback;
        }
    }
    const resolution = usage.SR ?? (body.output || {}).resolution;
    if (resolution !== undefined && resolution !== null && resolution !== "") {
        facts.resolution = normalizeResolution(resolution);
    }
    return facts;
}

export function buildQueryRequest(ctx) {
    return {
        url: apiRoot(ctx) + "/api/v1/tasks/" + encodeURIComponent(ctx.taskId),
        method: "GET",
        headers: {
            Accept: "application/json",
            Authorization: authorization(ctx),
        },
    };
}

export function parseTaskResult(ctx, body) {
    const output = (body && body.output) || {};
    const status = trimmed(output.task_status).toUpperCase();
    if (status === "PENDING") return { status: "QUEUED", progress: "10%" };
    if (status === "RUNNING") return { status: "IN_PROGRESS", progress: "50%" };
    if (status === "SUCCEEDED") {
        return {
            status: "SUCCESS",
            progress: "100%",
            url: videoURL(body),
        };
    }
    if (["FAILED", "CANCELED", "UNKNOWN"].includes(status)) {
        let reason = trimmed(body.message);
        if (!reason && output.message) {
            reason =
                "task failed, code: " +
                (output.code || "") +
                " , message: " +
                output.message;
        }
        if (!reason) reason = trimmed(output.code) || "task failed";
        return { status: "FAILURE", progress: "100%", reason: reason };
    }
    return {
        status: "UNKNOWN",
        reason: "unrecognized status: " + String(output.task_status || ""),
    };
}

export function listArtifacts(task) {
    if (task.status !== "SUCCESS") return [];
    const data = artifactData(task);
    const artifacts = [];
    if (videoURL(data)) artifacts.push({ key: "video", type: "video" });
    if (lastFrameURL(data)) {
        artifacts.push({
            key: "last_frame",
            type: "image",
            mimeType: "image/jpeg",
        });
    }
    return artifacts;
}

export function buildContentRequest(ctx) {
    const data = artifactData(ctx);
    const urls = {
        video: videoURL(data),
        last_frame: lastFrameURL(data),
    };
    const url = urls[ctx.artifactKey] || "";
    if (!url) throw new Error("artifact_not_found");
    return {
        url: url,
        method: ctx.clientRequest.method,
        credentialless: true,
    };
}

export const protocols = {
    openai_responses: {
        decodeRequest: function (ctx) {
            if (!ctx.body || ctx.body.kind !== "json") {
                throw new Error("JSON body required");
            }
            const req = ctx.body.value;
            if (!req || typeof req !== "object" || Array.isArray(req)) {
                throw new Error("request body must be an object");
            }
            const model = trimmed(ctx.model || req.model);
            if (!model) throw new Error("model is required");
            if (
                req.input !== undefined &&
                typeof req.input !== "string" &&
                !Array.isArray(req.input)
            ) {
                throw new Error("input must be a string or array");
            }
            if (req.images !== undefined && !Array.isArray(req.images)) {
                throw new Error("images must be an array");
            }
            if (req.videos !== undefined && !Array.isArray(req.videos)) {
                throw new Error("videos must be an array");
            }
            if (req.audios !== undefined && !Array.isArray(req.audios)) {
                throw new Error("audios must be an array");
            }
            const input = responsesInput(req);
            const prompt = input.prompt || trimmed(req.prompt);
            const images = [];
            for (const image of [req.image, req.input_reference]
                .concat(req.images || [], input.images)) {
                if (trimmed(image) && !images.includes(trimmed(image))) {
                    images.push(trimmed(image));
                }
            }
            const videos = [];
            for (const video of [].concat(req.video || [], req.videos || [], input.videos)) {
                if (trimmed(video) && !videos.includes(trimmed(video))) {
                    videos.push(trimmed(video));
                }
            }
            const audios = [];
            for (const audio of [].concat(
                req.audio_url || [],
                req.audios || [],
                input.audios
            )) {
                if (trimmed(audio) && !audios.includes(trimmed(audio))) {
                    audios.push(trimmed(audio));
                }
            }
            if (!prompt && !images.length && !videos.length && !audios.length) {
                throw new Error("input is required");
            }
            const metadata = Object.assign({}, objectValue(req.metadata, "metadata"));
            const nativeInput = Object.assign(
                {},
                objectValue(metadata.input, "metadata.input")
            );
            if (prompt) nativeInput.prompt = prompt;
            const responseMedia = [];
            if (trimmed(req.first_frame_url)) {
                responseMedia.push({ type: "first_frame", url: trimmed(req.first_frame_url) });
            }
            if (trimmed(req.last_frame_url)) {
                responseMedia.push({ type: "last_frame", url: trimmed(req.last_frame_url) });
            }
            for (const image of images) {
                responseMedia.push({ type: "reference_image", url: image });
            }
            for (const video of videos) {
                responseMedia.push({ type: "reference_video", url: video });
            }
            for (const audio of audios) {
                responseMedia.push({ type: "reference_audio", url: audio });
            }
            if (responseMedia.length) nativeInput.media = responseMedia;
            metadata.input = nativeInput;
            const parameters = Object.assign(
                {},
                objectValue(metadata.parameters, "metadata.parameters")
            );
            for (const key of WAN_PARAMETER_KEYS) {
                if (Object.prototype.hasOwnProperty.call(req, key)) {
                    parameters[key] = req[key];
                }
            }
            if (req.seconds !== undefined && parameters.duration === undefined) {
                parameters.duration = req.seconds;
            }
            metadata.parameters = parameters;
            const requestBody = { model: model, prompt: prompt, metadata: metadata };
            if (images.length) requestBody.images = images;
            const media = mediaFromRequest(requestBody);
            return {
                kind: "submit",
                model: model,
                action: media.length ? "image_to_video" : "text_to_video",
                requestBody: requestBody,
            };
        },
        renderEvents: function (ctx, task, previousState) {
            const status = String(task.status || "UNKNOWN").toUpperCase();
            const value = Number(String(task.progress || "").replace("%", ""));
            const progress =
                Number.isFinite(value) && value >= 0 && value <= 100 ? value : null;
            const state = { status: status, progress: progress };
            if (status === "SUCCESS") {
                const text = responsesVideoText(ctx);
                const events =
                    previousState && previousState.status === status
                        ? []
                        : [{ type: "output", data: text }];
                return { events: events, state: state, done: true };
            }
            if (status === "FAILURE") {
                return {
                    events: [
                        {
                            type: "error",
                            code: "task_failed",
                            message: task.fail_reason || "task failed",
                        },
                    ],
                    state: state,
                    done: true,
                };
            }
            if (
                previousState &&
                previousState.status === status &&
                previousState.progress === progress
            ) {
                return { events: [], state: state, done: false };
            }
            const event = { type: "progress", message: status.toLowerCase() };
            if (progress !== null) event.progress = progress;
            return { events: [event], state: state, done: false };
        },
        renderFinal: function (ctx, task) {
            return {
                output: [
                    {
                        type: "message",
                        status: "completed",
                        role: "assistant",
                        content: [
                            {
                                type: "output_text",
                                text: responsesVideoText(ctx),
                                annotations: [],
                                logprobs: [],
                            },
                        ],
                    },
                ],
                metadata: { vendor: "happywan" },
            };
        },
    },
    openai_video: {
        decodeRequest: function (ctx) {
            if (
                !ctx.body ||
                (ctx.body.kind !== "json" && ctx.body.kind !== "multipart")
            ) {
                throw new Error("JSON or multipart body required");
            }
            let req;
            if (ctx.body.kind === "json") {
                if (!ctx.body.value || Array.isArray(ctx.body.value)) {
                    throw new Error("JSON object required");
                }
                req = ctx.body.value;
            } else {
                if ((ctx.body.files || []).length) {
                    throw new Error(
                        "HappyWan requires image, video and audio references to be URLs"
                    );
                }
                const first = function (name) {
                    const values = (ctx.body.fields || {})[name] || [];
                    if (values.length > 1) {
                        throw new Error(name + " must be provided once");
                    }
                    return values[0];
                };
                req = {};
                const fields = ctx.body.fields || {};
                for (const name of Object.keys(fields)) {
                    if (name === "images") req.images = fields[name] || [];
                    else if (name === "videos") req.videos = fields[name] || [];
                    else if (name === "audios") req.audios = fields[name] || [];
                    else req[name] = first(name);
                }
                if (req.metadata !== undefined) {
                    let parsed;
                    try {
                        parsed = JSON.parse(req.metadata);
                    } catch (e) {
                        throw new Error("metadata must be a JSON object string");
                    }
                    if (
                        !parsed ||
                        typeof parsed !== "object" ||
                        Array.isArray(parsed)
                    ) {
                        throw new Error("metadata must be a JSON object string");
                    }
                    req.metadata = parsed;
                }
                if (req.seconds !== undefined) req.seconds = Number(req.seconds);
                else if (req.duration !== undefined) req.seconds = Number(req.duration);
                if (req.duration !== undefined) req.duration = Number(req.duration);
                for (const key of ["audio", "watermark", "return_last_frame"]) {
                    if (req[key] === undefined) continue;
                    if (req[key] !== "true" && req[key] !== "false") {
                        throw new Error(key + " must be true or false");
                    }
                    req[key] = req[key] === "true";
                }
            }
            if (!req || typeof req !== "object" || Array.isArray(req)) {
                throw new Error("request body must be an object");
            }
            if (req.images !== undefined && !Array.isArray(req.images)) {
                throw new Error("images must be an array");
            }
            if (req.videos !== undefined && !Array.isArray(req.videos)) {
                throw new Error("videos must be an array");
            }
            if (req.audios !== undefined && !Array.isArray(req.audios)) {
                throw new Error("audios must be an array");
            }
            const model = trimmed(ctx.model || req.model);
            if (!model) throw new Error("model is required");
            const requestBody = Object.assign({}, req, { model: model });
            delete requestBody.native;
            const metadata = Object.assign({}, objectValue(req.metadata, "metadata"));
            const nativeInput = Object.assign(
                {},
                objectValue(metadata.input, "metadata.input")
            );
            if (trimmed(req.prompt)) nativeInput.prompt = trimmed(req.prompt);
            const media = [];
            if (trimmed(req.first_frame_url)) {
                media.push({ type: "first_frame", url: trimmed(req.first_frame_url) });
            }
            if (trimmed(req.last_frame_url)) {
                media.push({ type: "last_frame", url: trimmed(req.last_frame_url) });
            }
            for (const image of req.images || []) {
                if (trimmed(image)) {
                    media.push({ type: "reference_image", url: trimmed(image) });
                }
            }
            for (const video of req.videos || []) {
                if (trimmed(video)) {
                    media.push({ type: "reference_video", url: trimmed(video) });
                }
            }
            for (const audio of req.audios || []) {
                if (trimmed(audio)) {
                    media.push({ type: "reference_audio", url: trimmed(audio) });
                }
            }
            if (media.length) nativeInput.media = media;
            if (Object.keys(nativeInput).length) metadata.input = nativeInput;
            const parameters = Object.assign(
                {},
                objectValue(metadata.parameters, "metadata.parameters")
            );
            for (const key of WAN_PARAMETER_KEYS) {
                if (Object.prototype.hasOwnProperty.call(req, key)) {
                    parameters[key] = req[key];
                }
            }
            if (req.seconds !== undefined && parameters.duration === undefined) {
                parameters.duration = req.seconds;
            }
            if (Object.keys(parameters).length) metadata.parameters = parameters;
            if (Object.keys(metadata).length) requestBody.metadata = metadata;
            const videoMedia = mediaFromRequest(requestBody);
            return {
                kind: "submit",
                model: model,
                action: videoMedia.length ? "image_to_video" : "text_to_video",
                requestBody: requestBody,
            };
        },
        render: function (ctx, task) {
            const data = task.data || {};
            const outputData = data.output || {};
            const statuses = {
                PENDING: "queued",
                RUNNING: "in_progress",
                SUCCEEDED: "completed",
                FAILED: "failed",
                CANCELED: "failed",
                UNKNOWN: "failed",
            };
            const output = {
                id: task.task_id,
                object: "video",
                model: task.properties
                    ? task.properties.origin_model_name || ""
                    : "",
                status: statuses[outputData.task_status] || "unknown",
                progress: Number(String(task.progress || "0").replace("%", "")),
                created_at: task.created_at,
                completed_at: task.updated_at,
            };
            if (data.code) {
                output.error = { code: data.code, message: data.message || "" };
            } else if (outputData.code) {
                output.error = {
                    code: outputData.code,
                    message: outputData.message || "",
                };
            }
            return output;
        },
    },
};
