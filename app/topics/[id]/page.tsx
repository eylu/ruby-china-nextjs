import { notFound } from "next/navigation";
import Header from "../../ui/Header";
import Navbar from "../../ui/Navbar";
import TopicContent from "../../ui/TopicContent";
import ReplyList from "../../ui/ReplyList";
import ReplyForm from "../../ui/ReplyForm";
import Sidebar from "../../ui/Sidebar";
import Footer from "../../ui/Footer";
import { topicService } from "../../lib/services/topic";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function TopicDetailPage({ params }: PageProps) {
  const { id } = await params;
  const topicId = parseInt(id);

  if (isNaN(topicId)) {
    notFound();
  }

  const { topic, replies } = await topicService.getTopicDetail(topicId);

  return (
    <div className="container">
      <Header />
      <Navbar />
      <main className="main">
        <div className="main-inner">
          <div className="topic-detail">
            <TopicContent topic={topic} />
            <ReplyList topicId={topic.id} replies={replies} />
            <ReplyForm topicId={topic.id} />
          </div>
          <Sidebar />
        </div>
      </main>
      <Footer />
    </div>
  );
}