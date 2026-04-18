import Header from "./ui/Header";
import Navbar from "./ui/Navbar";
import TopicList from "./ui/TopicList";
import Sidebar from "./ui/Sidebar";
import Footer from "./ui/Footer";
import { topicService } from "./lib/services/topic";

export default async function Home() {
  const topics = await topicService.getTopics({ per_page: 20 });

  return (
    <div className="container">
      <Header />
      <Navbar />
      <main className="main">
        <div className="main-inner">
          <TopicList topics={topics} />
          <Sidebar />
        </div>
      </main>
      <Footer />
    </div>
  );
}