export interface User {
  login: string;
  name: string;
  avatar: string;
}

export interface Topic {
  id: number;
  title: string;
  user: User;
  nodeName: string;
  lastReplyUser?: User;
  repliedAt: string;
  createdAt: string;
  repliesCount: number;
}

export interface SidebarUser {
  login: string;
  name: string;
  avatar: string;
}

export const navItems = [
  { label: "社区", href: "/" },
  { label: "招聘", href: "/jobs" },
  { label: "Wiki", href: "/wiki" },
  { label: "酷站", href: "/sites" },
  { label: "Gems", href: "https://gems.ruby-china.com" },
];

export const userNavItems = [
  { label: "注册", href: "/account/sign_up" },
  { label: "登录", href: "/account/sign_in" },
];

export const topicFilters = [
  { label: "默认", href: "" },
  { label: "新帖", href: "" },
  { label: "精华帖", href: "" },
  { label: "优质讨论", href: "" },
  { label: "最新回复", href: "" },
];

export const stats = {
  members: 59264,
  topics: 39958,
  replies: 381011,
};

export const activeUsers: SidebarUser[] = [
  { login: "Rei", name: "Rei", avatar: "https://l.ruby-china.com/user/avatar/1.jpg!md" },
  { login: "Catherine", name: "Tafurs", avatar: "https://l.ruby-china.com/user/avatar/23196.jpg!md" },
  { login: "ericguo", name: "Eric-Guo", avatar: "https://l.ruby-china.com/user/avatar/1665/3f45c4.jpg!md" },
  { login: "xiaoronglv", name: "吕小荣", avatar: "https://l.ruby-china.com/user/avatar/1638.jpg!md" },
  { login: "jiting", name: "寂听", avatar: "https://l.ruby-china.com/user/avatar/85369/11bd08.png!md" },
  { login: "canonpd", name: "东哥-clwy.cn", avatar: "https://l.ruby-china.com/user/avatar/19089/c3be8b.jpg!md" },
  { login: "Bruceeat", name: "薛文", avatar: "https://ruby-china.org/system/letter_avatars/b.png" },
  { login: "jasl", name: "Jasl", avatar: "https://l.ruby-china.com/user/avatar/1107.jpg!md" },
  { login: "qiumaoyuan", name: "yuan", avatar: "https://l.ruby-china.com/user/avatar/27483/5d8618.jpg!md" },
  { login: "qinsicheng", name: "秦晨", avatar: "https://l.ruby-china.com/user/avatar/99750/d0217d.jpg!md" },
  { login: "jicheng1014", name: "哥有石头", avatar: "https://l.ruby-china.com/user/avatar/10547.jpg!md" },
  { login: "williamherry", name: "William", avatar: "https://l.ruby-china.com/user/avatar/3093.jpg!md" },
  { login: "mfb777", name: "mfb777", avatar: "https://ruby-china.org/system/letter_avatars/m.png" },
  { login: "RaySong", name: "Ray-D-Song", avatar: "https://l.ruby-china.com/user/avatar/100022/590964.png!md" },
  { login: "amonlei-github", name: "amonlei-github", avatar: "https://ruby-china.org/system/letter_avatars/a.png" },
  { login: "newerer", name: "新手", avatar: "https://ruby-china.org/system/letter_avatars/n.png" },
  { login: "tywhisky", name: "tensakai", avatar: "https://ruby-china.org/system/letter_avatars/t.png" },
  { login: "willx", name: "will", avatar: "https://l.ruby-china.com/user/avatar/96143/24d894.png!md" },
  { login: "xiaox", name: "小叉", avatar: "https://ruby-china.org/system/letter_avatars/x.png" },
  { login: "jinchanchan", name: "jinchanchanwaji", avatar: "https://ruby-china.org/system/letter_avatars/j.png" },
];

export const tips = [
  { text: "如果是你 Ruby、Rails 新手，请别在 Windows 上面折腾", href: "https://ruby-china.org/topics/1020" },
];

export const rules = [
  { text: "提问的智慧", href: "https://ruby-china.org/topics/24325" },
  { text: "Matz is Nice So We Are Nice", href: "http://blog.steveklabnik.com/posts/2011-08-19-matz-is-nice-so-we-are-nice" },
];

export const ads = [
  { src: "https://l.ruby-china.com/photo/Rei/1768ff65-247c-4464-bd69-a1fc2b350cdc.png!large", href: "https://www.ucloud.cn/site/active/kuaijiesale.html", alt: "UCloud" },
  { src: "https://l.ruby-china.com/photo/lgn21st/0f5ce078-f2a9-4b1f-b213-9e72c68fddc0.png!large", href: "https://www.upyun.com/cdnActivity", alt: "又拍云" },
];

export const friendSites = [
  { src: "https://l.ruby-china.com/photo/2016/d427ef3efd33b57721df152c2aa1735e.png", href: "http://cnodejs.org", name: "CNode 社区" },
  { src: "https://l.ruby-china.com/photo/2020/14b3d437-962b-4b73-9e72-03882abd5377.png", href: "https://laravel-china.org", name: "Laravel China" },
  { src: "https://l.ruby-china.com/photo/2016/5cd78b730062ab3c768bcc2592c5c7fa.png", href: "https://testerhome.com/", name: "TesterHome" },
  { src: "https://l.ruby-china.com/photo/huacnlee/5979242d-cc02-408d-9c51-c919161fff2e.png", href: "https://rustcc.cn", name: "Rust CC" },
];

export const footerLinks = [
  { text: "关于", href: "/wiki/about" },
  { text: "RubyConf", href: "http://rubyconfchina.org" },
  { text: "Ruby 镜像", href: "/wiki/ruby-mirror" },
  { text: "RubyGems 镜像", href: "https://gems.ruby-china.com" },
  { text: "活跃会员", href: "/users" },
  { text: "组织", href: "/teams" },
  { text: "API", href: "https://api.ruby-china.org" },
  { text: "贡献者", href: "/wiki/contributors" },
];

export const sponsors = [
  { text: "本站服务器由 UCloud 赞助", logo: "https://l.ruby-china.com/photo/2016/e1eb47a05578576bf134da65736cc5b4.png", href: "http://www.ucloud.cn/?utm_source=zanzhu&utm_campaign=rubychina&utm_medium=display&utm_content=yejiao&ytag=rubychina_logo" },
  { text: "CDN 由又拍云赞助", logo: "https://l.ruby-china.com/photo/2017/e094bd44-fd71-4ab7-9dcf-f4931f480705.png", href: "https://www.upyun.com/https.html?utm_source=ruby&utm_medium=Referral&utm_content=httpsad" },
];