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
    avatar_url: string;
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
};

export default topicService;