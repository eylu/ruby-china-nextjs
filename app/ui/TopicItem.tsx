"use client";

import Image from "next/image";
import Link from "next/link";
import type { Topic as TopicType } from "../lib/services/topic";

interface TopicItemProps {
  topic: TopicType;
}

export default function TopicItem({ topic }: TopicItemProps) {
  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    
    if (days === 0) return "今天";
    if (days === 1) return "昨天";
    if (days < 7) return `${days}天前`;
    if (days < 30) return `${Math.floor(days / 7)}周前`;
    if (days < 365) return `${Math.floor(days / 30)}个月前`;
    return `${Math.floor(days / 365)}年前`;
  };

  return (
    <div className="topic-item">
      <div className="topic-avatar">
        <Link href={`/${topic.user.login}`}>
          <Image
            src={topic.user.avatar_url}
            alt={topic.user.login}
            width={48}
            height={48}
            className="avatar"
          />
        </Link>
      </div>
      <div className="topic-content">
        <h3 className="topic-title">
          <Link href={`/topics/${topic.id}`}>{topic.title}</Link>
        </h3>
        <div className="topic-meta">
          <Link href={`/${topic.user.login}`} className="topic-username">
            {topic.user.login}
          </Link>
          {topic.replied_at && topic.replied_at !== topic.created_at && (
            <>
              <span className="topic-reply-label">• 最后由 </span>
              <span className="topic-username">-</span>
            </>
          )}
          <span className="topic-time">
            {topic.replied_at && topic.replied_at !== topic.created_at
              ? ` 回复于 ${formatDate(topic.replied_at)}`
              : ` 发布于 ${formatDate(topic.created_at)}`}
          </span>
        </div>
      </div>
      <div className="topic-replies">
        <Link href={`/topics/${topic.id}#reply-${topic.replies_count}`}>
          <span className="replies-count">{topic.replies_count}</span>
        </Link>
      </div>
    </div>
  );
}