"use client";

import dayjs from "dayjs";

export const DateTime = () => {
  return <time>{dayjs().format("ddd MMM D h:mm A")}</time>;
};
