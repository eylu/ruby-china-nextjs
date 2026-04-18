"use client";

import Image from "next/image";
import Link from "next/link";
import type { Reply } from "../lib/services/topic";

interface ReplyListProps {
  topicId: number;
  replies: Reply[];
}

export default function ReplyList({ topicId, replies }: ReplyListProps) {
  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("zh-CN", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    });
  };

  if (replies.length === 0) {
    return null;
  }

  return (
    <div className="reply-list">
      <div className="reply-list-header">
        <h3>共收到 {replies.length} 条回复</h3>
      </div>
      <div className="reply-list-inner">
        {replies.map((reply) => (
          <div key={reply.id} className="reply-item" id={`reply-${reply.id}`}>
            <div className="reply-author">
              <Link href={`/${reply.user.login}`}>
                <Image
                  src={reply.user.avatar_url}
                  alt={reply.user.name}
                  width={48}
                  height={48}
                  className="reply-avatar"
                />
              </Link>
              <Link href={`/${reply.user.login}`} className="reply-username">
                {reply.user.name}
              </Link>
            </div>
            <div className="reply-content">
              <div className="reply-meta">
                <Link
                  href={`/topics/${topicId}/replies/${reply.id}`}
                  className="reply-floor"
                >
                  #{reply.id % 1000}
                </Link>
                <span className="reply-time">{formatDate(reply.created_at)}</span>
              </div>
              <div
                className="reply-body"
                dangerouslySetInnerHTML={{ __html: reply.body_html }}
              />
              <div className="reply-actions">
                <button className="reply-action-btn" title="赞">
                  👍 <span className="like-count">{reply.likes_count}</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}