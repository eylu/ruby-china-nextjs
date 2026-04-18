"use client";

import Link from "next/link";
import TopicItem from "./TopicItem";
import type { Topic } from "../lib/services/topic";

interface TopicListProps {
  topics: Topic[];
}

export default function TopicList({ topics }: TopicListProps) {
  return (
    <div className="topic-list">
      <div className="topic-list-header">
        <Link href="/topics/new" className="new-topic-btn">
          发布新话题
        </Link>
      </div>
      <div className="topic-list-inner">
        {topics.map((topic) => (
          <TopicItem key={topic.id} topic={topic} />
        ))}
      </div>
    </div>
  );
}