import Link from "next/link";

interface Props {
  active: string;
  title: string;
  route: string;
}

export const navLinkClasses =
  "block rounded-md py-2 px-4 font-medium transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/25";

const NavLink: React.FunctionComponent<Props> = ({ title, route, active }) => {
  if (active === route) {
    return (
      <Link
        aria-current="page"
        href={route}
        className={`${navLinkClasses} text-primary`}
      >
        {title}
      </Link>
    );
  }

  return (
    <Link href={route} className={`${navLinkClasses} text-secondary`}>
      {title}
    </Link>
  );
};

export default NavLink;
