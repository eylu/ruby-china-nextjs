"use client";

import Image from "next/image";
import Link from "next/link";
import {
  tips,
  rules,
  ads,
  friendSites,
  activeUsers,
  stats,
} from "../lib/home-data";

export default function Sidebar() {
  return (
    <aside className="sidebar">
      {/* 小帖士 */}
      <div className="sidebar-section">
        <h3 className="sidebar-title">小帖士</h3>
        <ul className="sidebar-list">
          {tips.map((tip, index) => (
            <li key={index}>
              <Link href={tip.href} className="sidebar-link">
                {tip.text}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* 社区规则 */}
      <div className="sidebar-section">
        <h3 className="sidebar-title">社区规则</h3>
        <ul className="sidebar-list">
          {rules.map((rule, index) => (
            <li key={index}>
              <Link href={rule.href} className="sidebar-link">
                {rule.text}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* 推荐 Ruby 资源 */}
      <div className="sidebar-section">
        <h3 className="sidebar-title">推荐 Ruby 资源</h3>
        <ul className="sidebar-list">
          <li>
            <Link href="/wiki/ruby-mirror" className="sidebar-link">
              Ruby 镜像
            </Link>
          </li>
          <li>
            <Link
              href="https://gems.ruby-china.com"
              className="sidebar-link"
            >
              RubyGems 镜像
            </Link>
          </li>
        </ul>
      </div>

      {/* 广告 */}
      <div className="sidebar-section">
        {ads.map((ad, index) => (
          <Link key={index} href={ad.href} className="sidebar-ad">
            <Image
              src={ad.src}
              alt={ad.alt}
              width={280}
              height={80}
              className="ad-image"
            />
          </Link>
        ))}
      </div>

      {/* 友情社区 */}
      <div className="sidebar-section">
        <h3 className="sidebar-title">友情社区</h3>
        <div className="friend-sites">
          {friendSites.map((site, index) => (
            <Link key={index} href={site.href} className="friend-site-link">
              <Image
                src={site.src}
                alt={site.name}
                width={88}
                height={31}
                className="friend-site-logo"
              />
            </Link>
          ))}
        </div>
      </div>

      {/* 活跃会员 */}
      <div className="sidebar-section">
        <h3 className="sidebar-title">
          活跃会员 <Link href="/users">更多</Link>
        </h3>
        <div className="active-users">
          {activeUsers.slice(0, 20).map((user) => (
            <Link
              key={user.login}
              href={`/${user.login}`}
              className="active-user"
            >
              <Image
                src={user.avatar}
                alt={user.name}
                width={24}
                height={24}
                className="user-avatar"
              />
              <span className="user-name">{user.name}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* 统计信息 */}
      <div className="sidebar-section">
        <h3 className="sidebar-title">统计信息</h3>
        <ul className="sidebar-stats">
          <li>会员数：{stats.members.toLocaleString()} 个</li>
          <li>话题数：{stats.topics.toLocaleString()} 篇</li>
          <li>回帖数：{stats.replies.toLocaleString()} 条</li>
        </ul>
      </div>
    </aside>
  );
}