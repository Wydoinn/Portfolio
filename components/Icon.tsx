const paths = {
  arrow: "M5 19 19 5M6 5h13v13",
  down: "M12 3v18m-7-7 7 7 7-7",
  menu: "M3 8h18M3 16h18",
  close: "M5 5l14 14M5 19 19 5",
  github:
    "M9 22v-3.5c-4 .9-4-2-5-2.5m11 6v-3.6c0-1-.3-1.6-.8-2 3.2-.4 6.5-1.6 6.5-7a5.4 5.4 0 0 0-1.5-3.8c.2-.9.2-2.1-.2-3.5-1.7 0-3.2 1-4 1.5a14 14 0 0 0-6 0C8.2 3 6.7 2.1 5 2.1c-.4 1.4-.4 2.6-.2 3.5a5.4 5.4 0 0 0-1.5 3.8c0 5.4 3.3 6.6 6.5 7-.5.4-.8 1-.8 2",
};
export default function Icon({
  name,
  size = 17,
}: {
  name: keyof typeof paths;
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d={paths[name]} />
    </svg>
  );
}
