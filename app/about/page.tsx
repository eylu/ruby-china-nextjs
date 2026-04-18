import { topicService } from '../lib/services/topic';

export default async function Page() {
  let topics: Awaited<ReturnType<typeof topicService.getTopics>> = [];
  let error: string | null = null;

  try {
    topics = await topicService.getTopics({ per_page: 20 });
  } catch (e) {
    error = e instanceof Error ? e.message : 'Failed to fetch topics';
  }

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Ruby China Topics</h1>
      
      {error && (
        <div className="text-red-500 p-4 bg-red-50 rounded">{error}</div>
      )}

      <div className="space-y-4">
        {topics.map((topic) => (
          <div key={topic.id} className="border p-4 rounded hover:bg-gray-50">
            <h2 className="text-lg font-semibold">{topic.title}</h2>
            <div className="text-sm text-gray-500 mt-1">
              <span>{topic.node_name}</span>
              <span className="mx-2">•</span>
              <span>{topic.user.login}</span>
              <span className="mx-2">•</span>
              <span>{new Date(topic.created_at).toLocaleDateString('zh-CN')}</span>
            </div>
            <div className="text-sm text-gray-400 mt-2">
              回复: {topic.replies_count} | 浏览: {topic.visits_count}
            </div>
          </div>
        ))}
      </div>

      {topics.length === 0 && !error && (
        <p className="text-gray-500">No topics found.</p>
      )}
    </div>
  );
}