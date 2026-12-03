import { type IVideo } from "@/models/Videos";
import { type IImage } from "@/models/Images";

export type VideoFormData = Omit<IVideo, "_id">;
export type ImageFormData = Omit<IImage, "_id">;

export type ContentType = "video" | "image";

export interface ContentStats {
    likeCount: number;
    likedByMe: boolean;
    commentCount: number;
}

export interface CommentDTO {
    id: string;
    text: string;
    email: string;
    createdAt: string;
    isMine: boolean;
}

export type VideoDTO = Omit<IVideo, "_id" | "likes" | "comments"> &
    ContentStats & {
        _id?: string;
        comments?: CommentDTO[];
    };

export type ImageDTO = Omit<IImage, "_id" | "likes" | "comments"> &
    ContentStats & {
        _id?: string;
        comments?: CommentDTO[];
    };

type FetchOptions = {
    method?: "GET" | "POST" | "PUT" | "DELETE";
    body?: unknown;
    headers?: Record<string, string>;
};

class ApiClient {
    private async fetch<T>(
        endpoint: string,
        options: FetchOptions = {}
    ): Promise<T> {
        const { method = "GET", body, headers = {} } = options;

        const defaultHeaders = {
            "Content-Type": "application/json",
            ...headers,
        };

        const response = await fetch(`/api${endpoint}`, {
            method,
            headers: defaultHeaders,
            body: body ? JSON.stringify(body) : undefined,
        });

        if (!response.ok) {
            let message = `Request failed with status ${response.status}`;

            try {
                const data = await response.json();
                if (data && typeof data.error === "string") {
                    message = data.error;
                }
            } catch {
                // the response body was not JSON, keep the default message
            }

            throw new Error(message);
        }

        return response.json();
    }

    async getVideos() {
        return this.fetch<VideoDTO[]>("/videos");
    }

    async getAVideo(id: string) {
        return this.fetch<VideoDTO>(`/videos/${id}`);
    }

    async createVideo(videoData: VideoFormData) {
        return this.fetch<IVideo>("/videos", {
            method: "POST",
            body: videoData,
        });
    }

    async getImages() {
        return this.fetch<ImageDTO[]>("/images");
    }

    async getAnImage(id: string) {
        return this.fetch<ImageDTO>(`/images/${id}`);
    }

    async createImage(imageData: ImageFormData) {
        return this.fetch<IImage>("/images", {
            method: "POST",
            body: imageData,
        });
    }

    async toggleLike(type: ContentType, id: string) {
        return this.fetch<{ liked: boolean; likeCount: number }>("/likes", {
            method: "POST",
            body: { type, id },
        });
    }

    async getComments(type: ContentType, id: string) {
        return this.fetch<CommentDTO[]>(`/comments?type=${type}&id=${id}`);
    }

    async addComment(type: ContentType, id: string, text: string) {
        return this.fetch<{ comment: CommentDTO; commentCount: number }>(
            "/comments",
            {
                method: "POST",
                body: { type, id, text },
            }
        );
    }
}

export const apiClient = new ApiClient();
