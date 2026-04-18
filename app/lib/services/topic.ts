import { api } from "../config/api";

export interface Topic {
  id: number;
  title: string;
  content: string;
  created_at: string;
  updated_at: string;
  replied_at: string;
  replies_count: number;
  visits_count: number;
  likes_count: number;
  last_reply_user_id: number;
  user_id: number;
  node_id: number;
  node_name: string;
  user: {
    id: number;
    login: string;
    name: string;
    avatar_url: string;
  };
  body_html: string;
  hits: number;
  grade: string;
  excellent: number;
  abilities: {
    update: boolean;
    destroy: boolean;
    ban: boolean;
    normal: boolean;
    excellent: boolean;
    unexcellent: boolean;
    close: boolean;
    open: boolean;
  };
}

export interface Reply {
  id: number;
  topic_id: number;
  user_id: number;
  created_at: string;
  updated_at: string;
  body: string;
  body_html: string;
  likes_count: number;
  user: {
    id: number;
    login: string;
    name: string;
    avatar_url: string;
  };
  abilities: {
    update: boolean;
    destroy: boolean;
  };
}

interface TopicDetailResponse {
  topic: Topic;
  replies: Reply[];
  meta: {
    followed: boolean;
    liked: boolean;
    favorited: boolean;
  };
}

interface TopicsResponse {
  topics: Topic[];
  total: number;
  page: number;
  per_page: number;
}

export const topicService = {
  async getTopics(params?: { node_id?: number; page?: number; per_page?: number }): Promise<Topic[]> {
    const query = new URLSearchParams();
    if (params?.node_id) query.set('node_id', String(params.node_id));
    if (params?.page) query.set('page', String(params.page));
    if (params?.per_page) query.set('per_page', String(params.per_page));

    const endpoint = `/topics.json${query.toString() ? '?' + query.toString() : ''}`;
    const response = await api.get<TopicsResponse>(endpoint);

    if (response.error) {
      throw new Error(response.error);
    }

    return response.data?.topics || [];
  },

  async getTopicDetail(id: number): Promise<{ topic: Topic; replies: Reply[] }> {
    const endpoint = `/topics/${id}.json`;
    const response = await api.get<TopicDetailResponse>(endpoint);

    if (response.error) {
      throw new Error(response.error);
    }

    return {
      topic: response.data!.topic,
      replies: response.data?.replies || [],
    };
  },
};

export default topicService;