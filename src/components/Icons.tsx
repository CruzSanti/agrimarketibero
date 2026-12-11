import type { SVGProps } from "react";
type Props = SVGProps<SVGSVGElement> & { size?: number };
const paths: Record<string, string> = {
  ArrowLeft: "M19 12H5m7 7-7-7 7-7",
  Ellipsis: "M5 12h.01M12 12h.01M19 12h.01",
  House: "m3 10 9-7 9 7v11H3z M9 21v-7h6v7",
  Search: "M21 21l-4.4-4.4 M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0",
  ShoppingBag: "M5 8h14l1 13H4L5 8z M9 9V6a3 3 0 0 1 6 0v3",
  UserRound: "M20 21a8 8 0 0 0-16 0 M12 13a5 5 0 1 0 0-10 5 5 0 0 0 0 10",
  MapPin: "M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0z M12 10h.01",
};
function icon(name: string) {
  return function Icon({ size = 24, ...props }: Props) {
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
        aria-hidden="true"
        {...props}
      >
        <path d={paths[name]} />
      </svg>
    );
  };
}
export const ArrowLeft = icon("ArrowLeft");
export const Ellipsis = icon("Ellipsis");
export const House = icon("House");
export const Search = icon("Search");
export const ShoppingBag = icon("ShoppingBag");
export const UserRound = icon("UserRound");
export const MapPin = icon("MapPin");
