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
  { label: "默认", href: "/topics" },
  { label: "新帖", href: "/topics/last" },
  { label: "精华帖", href: "/topics/excellent" },
  { label: "优质讨论", href: "/topics/popular" },
  { label: "最新回复", href: "/topics/last_reply" },
];

export const topics: Topic[] = [
  {
    id: 44550,
    title: "Ruby 用 kamal 部署 rails 至阿里云主机总结",
    user: { login: "flchenhp", name: "chenhuaping", avatar: "https://ruby-china.org/system/letter_avatars/f.png" },
    nodeName: "Ruby",
    lastReplyUser: { login: "amonlei-github", name: "amonlei-github", avatar: "https://ruby-china.org/system/letter_avatars/a.png" },
    repliedAt: "2026年04月18日",
    createdAt: "2026年04月18日",
    repliesCount: 8,
  },
  {
    id: 44553,
    title: "Ruby 用 railway 这个服务器部署 ruby on rails, 发现很不错，但是有点贵，大家看看可以参考",
    user: { login: "shibin", name: "石斌", avatar: "https://ruby-china.org/system/letter_avatars/s.png" },
    nodeName: "Ruby",
    lastReplyUser: { login: "newerer", name: "newerer", avatar: "https://ruby-china.org/system/letter_avatars/n.png" },
    repliedAt: "2026年04月18日",
    createdAt: "2026年04月18日",
    repliesCount: 1,
  },
  {
    id: 44554,
    title: "运维 开发了一个自动化运维平台，现在内测中，免费，有命令行自动化需求的欢迎试用",
    user: { login: "zhb85", name: "zhangbin", avatar: "https://l.ruby-china.com/user/avatar/22729.jpg!md" },
    nodeName: "运维",
    lastReplyUser: undefined,
    repliedAt: "",
    createdAt: "2026年04月16日",
    repliesCount: 0,
  },
  {
    id: 44552,
    title: "分享 procodile, 一款类似 foreman 的工具，但可运行在前台或后台，也支持定时任务",
    user: { login: "zw963", name: "Billy.Zheng", avatar: "https://l.ruby-china.com/user/avatar/1031.png!md" },
    nodeName: "分享",
    lastReplyUser: { login: "zw963", name: "Billy.Zheng", avatar: "https://l.ruby-china.com/user/avatar/1031.png!md" },
    repliedAt: "2026年04月15日",
    createdAt: "2026年04月15日",
    repliesCount: 4,
  },
  {
    id: 44551,
    title: "招聘 南京全职，预招聘，Ruby on Rails 全栈开发工程师一名（discourse 插件方向）",
    user: { login: "chengr25", name: "cheng", avatar: "https://ruby-china.org/system/letter_avatars/c.png" },
    nodeName: "招聘",
    lastReplyUser: { login: "lidashuang", name: "lidashuang", avatar: "https://ruby-china.org/system/letter_avatars/l.png" },
    repliedAt: "2026年04月15日",
    createdAt: "2026年04月15日",
    repliesCount: 6,
  },
  {
    id: 44538,
    title: "招聘 坐班宁波，集中办公，提供食宿，聘 Java 开发工程师",
    user: { login: "Camellia", name: "方桥", avatar: "https://ruby-china.org/system/letter_avatars/c.png" },
    nodeName: "招聘",
    lastReplyUser: { login: "bill997603", name: "bill997603", avatar: "https://ruby-china.org/system/letter_avatars/b.png" },
    repliedAt: "2026年04月15日",
    createdAt: "2026年04月15日",
    repliesCount: 1,
  },
  {
    id: 44524,
    title: "Ruby 有没有山东省的 ruby on rails 爱好者？请加我，一起做事",
    user: { login: "shibin", name: "石斌", avatar: "https://ruby-china.org/system/letter_avatars/s.png" },
    nodeName: "Ruby",
    lastReplyUser: { login: "shibin", name: "石斌", avatar: "https://ruby-china.org/system/letter_avatars/s.png" },
    repliedAt: "2026年04月13日",
    createdAt: "2026年04月13日",
    repliesCount: 2,
  },
  {
    id: 44539,
    title: "Rails gems.ruby-china.com 缺少 bigdecimal 4.1.1 版本",
    user: { login: "shin", name: "Shin", avatar: "https://l.ruby-china.com/user/avatar/296.jpg!md" },
    nodeName: "Rails",
    lastReplyUser: { login: "nikroydating", name: "nikroydating", avatar: "https://ruby-china.org/system/letter_avatars/n.png" },
    repliedAt: "2026年04月08日",
    createdAt: "2026年04月08日",
    repliesCount: 2,
  },
  {
    id: 44512,
    title: "Rails AI 开发 Rails，如果遇到 bug 看不懂咋办？",
    user: { login: "ironboxer", name: "ltt", avatar: "https://ruby-china.org/system/letter_avatars/i.png" },
    nodeName: "Rails",
    lastReplyUser: { login: "funnyCoding", name: "funnyCoding", avatar: "https://ruby-china.org/system/letter_avatars/f.png" },
    repliedAt: "2026年04月11日",
    createdAt: "2026年04月11日",
    repliesCount: 11,
  },
  {
    id: 44537,
    title: "招聘 Base 深圳、自动驾驶 AI 应用公司 ruby 后端工程师 20-30K/月",
    user: { login: "jeffaima", name: "jeffaima", avatar: "https://ruby-china.org/system/letter_avatars/j.png" },
    nodeName: "招聘",
    lastReplyUser: { login: "ubuntulinux", name: "ubuntulinux", avatar: "https://ruby-china.org/system/letter_avatars/u.png" },
    repliedAt: "2026年04月03日",
    createdAt: "2026年04月03日",
    repliesCount: 4,
  },
  {
    id: 44534,
    title: "Ruby cloudfare vercel 部署后得到的链接国内用不了，求推荐域名服务～",
    user: { login: "zzz6519003", name: "Snowmanzzz", avatar: "https://l.ruby-china.com/user/avatar/6553.jpg!md" },
    nodeName: "Ruby",
    lastReplyUser: { login: "Miunr09", name: "Miunr09", avatar: "https://ruby-china.org/system/letter_avatars/m.png" },
    repliedAt: "2026年04月03日",
    createdAt: "2026年04月03日",
    repliesCount: 3,
  },
  {
    id: 44501,
    title: "Linux perl 编译快多了",
    user: { login: "crella95", name: "crella95", avatar: "https://ruby-china.org/system/letter_avatars/c.png" },
    nodeName: "Linux",
    lastReplyUser: { login: "asaka", name: "asaka", avatar: "https://ruby-china.org/system/letter_avatars/a.png" },
    repliedAt: "2026年04月05日",
    createdAt: "2026年04月05日",
    repliesCount: 8,
  },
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