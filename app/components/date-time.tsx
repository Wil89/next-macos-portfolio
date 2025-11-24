"use client";

import dayjs from "dayjs";

export const DateTime = () => {
  return (
    <time className="text-sm font-medium font-[georama] text-white/70">
      {dayjs().format("ddd MMM D h:mm A")}
    </time>
  );
};
