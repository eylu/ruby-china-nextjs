"use client";

import Image from "next/image";
import Link from "next/link";
import type { Topic } from "../lib/services/topic";

interface TopicContentProps {
  topic: Topic;
}

export default function TopicContent({ topic }: TopicContentProps) {
  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("zh-CN", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    });
  };

  const lastReplyUserLogin = (topic as unknown as { last_reply_user_login?: string }).last_reply_user_login;
  const lastRepliedAt = topic.replied_at;

  return (
    <article className="topic-content">
      <div className="topic-header">
        <h1 className="topic-title">{topic.title}</h1>
        <div className="topic-info">
          <Link href={`/topics/node${topic.node_id}`} className="topic-node">
            {topic.node_name}
          </Link>
          <span className="topic-author">
            <Link href={`/${topic.user.login}`}>{topic.user.name}</Link>
          </span>
          <span className="topic-time"> {formatDate(topic.created_at)}</span>
          {lastReplyUserLogin && lastRepliedAt && (
            <>
              <span className="topic-reply-info">
                {" "}
                • 最后由 <Link href={`/${lastReplyUserLogin}`}>{lastReplyUserLogin}</Link> 回复于{" "}
                {formatDate(lastRepliedAt)}
              </span>
            </>
          )}
          <span className="topic-views"> • {topic.hits} 次阅读</span>
        </div>
      </div>

      <div className="topic-author-section">
        <Link href={`/${topic.user.login}`}>
          <Image
            src={topic.user.avatar_url}
            alt={topic.user.name}
            width={64}
            height={64}
            className="author-avatar"
          />
        </Link>
        <Link href={`/${topic.user.login}`} className="author-name">
          {topic.user.name}
        </Link>
      </div>

      <div
        className="topic-body"
        dangerouslySetInnerHTML={{ __html: topic.body_html }}
      />

      <div className="topic-actions">
        <button className="action-btn like-btn" title="赞">
          <span className="icon">👍</span>
          <span className="count">{topic.likes_count}</span>
        </button>
      </div>

      <div className="topic-footer">
        <div className="topic-share">
          <span className="share-label">分享到：</span>
          <button className="share-btn" title="Twitter">
            Twitter
          </button>
          <button className="share-btn" title="新浪微博">
            新浪微博
          </button>
          <button className="share-btn" title="Facebook">
            Facebook
          </button>
          <button className="share-btn" title="微信">
            微信
          </button>
        </div>
      </div>
    </article>
  );
}