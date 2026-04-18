"use client";

import Image from "next/image";
import Link from "next/link";

interface ReplyFormProps {
  topicId: number;
}

export default function ReplyForm({ topicId }: ReplyFormProps) {
  return (
    <div className="reply-form">
      <div className="reply-form-header">
        <h3>参与回复</h3>
      </div>
      <div className="reply-form-login">
        <p>
          需要 <Link href="/account/sign_in">登录</Link> 后方可回复, 如果你还没有账号请{" "}
          <Link href="/account/sign_up">注册新账号</Link>
        </p>
      </div>
      <div className="reply-form-guest">
        <Link href="/account/sign_in">
          <Image
            src="https://ruby-china.org/system/letter_avatars/g.png"
            alt="Guest"
            width={48}
            height={48}
            className="guest-avatar"
          />
        </Link>
      </div>
    </div>
  );
}