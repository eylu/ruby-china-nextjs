"use client";

import Link from "next/link";
import Image from "next/image";
import { footerLinks, sponsors } from "../lib/home-data";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-links">
          {footerLinks.map((link, index) => (
            <Link key={index} href={link.href} className="footer-link">
              {link.text}
            </Link>
          ))}
        </div>
        <div className="footer-info">
          <p>
            由众多爱好者共同维护的 Ruby 中文社区本站使用{" "}
            <Link href="https://homeland.ruby-china.org">Homeland</Link>{" "}
            构建，并采用 Docker 部署。
          </p>
        </div>
        <div className="footer-sponsors">
          {sponsors.map((sponsor, index) => (
            <span key={index} className="sponsor">
              {sponsor.text}
              <Link href={sponsor.href}>
                <Image
                  src={sponsor.logo}
                  alt=""
                  width={20}
                  height={20}
                  className="sponsor-logo"
                />
              </Link>
            </span>
          ))}
        </div>
        <div className="footer-social">
          <Link href="https://github.com/ruby-china" className="social-link">
            GitHub
          </Link>
          <Link
            href="https://twitter.com/ruby_china"
            className="social-link"
          >
            Twitter
          </Link>
          <Link
            href="http://weibo.com/u/3168836987"
            className="social-link"
          >
            Weibo
          </Link>
          <Link
            href="https://www.youtube.com/channel/UCOLKFS_uA7nX26_u8z9V9og/feed"
            className="social-link"
          >
            YouTube
          </Link>
          <Link href="/topics/feed" className="social-link">
            RSS
          </Link>
        </div>
        <div className="footer-apps">
          <Link
            href="https://itunes.apple.com/us/app/ruby-china/id1072028763"
            className="app-link"
          >
            iOS 客户端
          </Link>
          <Link
            href="https://play.google.com/store/apps/details?id=org.ruby_china.android"
            className="app-link"
          >
            Android 客户端
          </Link>
        </div>
        <div className="footer-locale">
          <Link href="?locale=zh-CN" className="locale-link">
            简体中文
          </Link>
          <span> / </span>
          <Link href="?locale=en" className="locale-link">
            English
          </Link>
        </div>
      </div>
    </footer>
  );
}