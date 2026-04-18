export interface Topic {
  id: number;
  title: string;
  user: {
    login: string;
    avatar_url: string;
  };
  node_name: string;
  created_at: string;
  replies_count: number;
  likes_count: number;
  last_reply_user?: string;
}

export const mockTopics: Topic[] = [
  {
    id: 44550,
    title: "Ruby 用 kamal 部署 rails 至阿里云主机总结",
    user: { login: "flchenhp", avatar_url: "https://ruby-china.org/system/letter_avatars/f.png" },
    node_name: "Ruby",
    created_at: "2026年04月18日",
    replies_count: 8,
    likes_count: 0,
    last_reply_user: "amonlei-github",
  },
  {
    id: 44553,
    title: "Ruby 用 railway 这个服务器部署 ruby on rails, 发现很不错，但是有点贵，大家看看可以参考",
    user: { login: "shibin", avatar_url: "https://ruby-china.org/system/letter_avatars/s.png" },
    node_name: "Ruby",
    created_at: "2026年04月18日",
    replies_count: 1,
    likes_count: 0,
    last_reply_user: "newerer",
  },
  {
    id: 44554,
    title: "运维 开发了一个自动化运维平台，现在内测中，免费，有命令行自动化需求的欢迎试用",
    user: { login: "zhb85", avatar_url: "https://l.ruby-china.com/user/avatar/22729.jpg!md" },
    node_name: "运维",
    created_at: "2026年04月16日",
    replies_count: 0,
    likes_count: 0,
  },
  {
    id: 44552,
    title: "分享 procodile, 一款类似 foreman 的工具，但可运行在前台或后台，也支持定时任务",
    user: { login: "zw963", avatar_url: "https://l.ruby-china.com/user/avatar/1031.png!md" },
    node_name: "分享",
    created_at: "2026年04月15日",
    replies_count: 4,
    likes_count: 0,
    last_reply_user: "zw963",
  },
  {
    id: 44551,
    title: "招聘 南京全职，预招聘，Ruby on Rails 全栈开发工程师一名（discourse 插件方向）",
    user: { login: "chengr25", avatar_url: "https://ruby-china.org/system/letter_avatars/c.png" },
    node_name: "招聘",
    created_at: "2026年04月15日",
    replies_count: 6,
    likes_count: 0,
    last_reply_user: "lidashuang",
  },
  {
    id: 44538,
    title: "招聘 坐班宁波，集中办公，提供食宿，聘 Java 开发工程师",
    user: { login: "Camellia", avatar_url: "https://ruby-china.org/system/letter_avatars/c.png" },
    node_name: "招聘",
    created_at: "2026年04月15日",
    replies_count: 1,
    likes_count: 0,
    last_reply_user: "bill997603",
  },
  {
    id: 44524,
    title: "Ruby 有没有山东省的 ruby on rails 爱好者？请加我，一起做事",
    user: { login: "shibin", avatar_url: "https://ruby-china.org/system/letter_avatars/s.png" },
    node_name: "Ruby",
    created_at: "2026年04月13日",
    replies_count: 2,
    likes_count: 0,
    last_reply_user: "shibin",
  },
  {
    id: 44539,
    title: "Rails gems.ruby-china.com 缺少 bigdecimal 4.1.1 版本",
    user: { login: "shin", avatar_url: "https://l.ruby-china.com/user/avatar/296.jpg!md" },
    node_name: "Rails",
    created_at: "2026年04月08日",
    replies_count: 2,
    likes_count: 0,
    last_reply_user: "nikroydating",
  },
  {
    id: 44512,
    title: "Rails AI 开发 Rails，如果遇到 bug 看不懂咋办？",
    user: { login: "ironboxer", avatar_url: "https://ruby-china.org/system/letter_avatars/i.png" },
    node_name: "Rails",
    created_at: "2026年04月11日",
    replies_count: 11,
    likes_count: 0,
    last_reply_user: "funnyCoding",
  },
  {
    id: 44537,
    title: "招聘 Base 深圳、自动驾驶 AI 应用公司 ruby 后端工程师 20-30K/月",
    user: { login: "jeffaima", avatar_url: "https://ruby-china.org/system/letter_avatars/j.png" },
    node_name: "招聘",
    created_at: "2026年04月03日",
    replies_count: 4,
    likes_count: 0,
    last_reply_user: "ubuntulinux",
  },
];

export interface User {
  id: number;
  login: string;
  avatar_url: string;
}

export const mockActiveUsers: User[] = [
  { id: 1, login: "Rei", avatar_url: "https://l.ruby-china.com/user/avatar/1.jpg!md" },
  { id: 23196, login: "Catherine", avatar_url: "https://l.ruby-china.com/user/avatar/23196.jpg!md" },
  { id: 1665, login: "ericguo", avatar_url: "https://l.ruby-china.com/user/avatar/1665/3f45c4.jpg!md" },
  { id: 1638, login: "xiaoronglv", avatar_url: "https://l.ruby-china.com/user/avatar/1638.jpg!md" },
  { id: 85369, login: "jiting", avatar_url: "https://l.ruby-china.com/user/avatar/85369/11bd08.png!md" },
  { id: 19089, login: "canonpd", avatar_url: "https://l.ruby-china.com/user/avatar/19089/c3be8b.jpg!md" },
];

export const mockStats = {
  members: 59264,
  topics: 39958,
  replies: 381011,
};