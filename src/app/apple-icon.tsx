import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#0F172A",
        borderRadius: 40,
      }}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="140"
        height="140"
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M27 14C27 12.8954 27.8954 12 29 12H35C36.1046 12 37 12.8954 37 14V27H50C51.1046 27 52 27.8954 52 29V35C52 36.1046 51.1046 37 50 37H37V50C37 51.1046 36.1046 52 35 52H29C27.8954 52 27 51.1046 27 50V37H14C12.8954 37 12 36.1046 12 35V29C12 27.8954 12.8954 27 14 27H27V14Z"
          fill="#FFFFFF"
        />
        <path
          d="M12 32H23L27.5 23L33.5 41L38.5 28L41.5 32H52"
          stroke="#0F766E"
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M12 32H23L27.5 23L33.5 41L38.5 28L41.5 32H52"
          stroke="#14B8A6"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>,
    {
      ...size,
    },
  );
}
