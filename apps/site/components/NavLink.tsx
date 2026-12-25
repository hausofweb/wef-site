import Link from "next/link";

interface Props {
  active: string;
  title: string;
  route: string;
  classes?: string;
}

export const navLinkClasses =
  "block py-2 px-4 no-underline transition-colors hover:text-inherit focus:text-inherit focus-visible:outline-0 focus-visible:shadow-focus";

const NavLink: React.FunctionComponent<Props> = ({
  title,
  route,
  active,
  classes = "",
}) => {
  if (active === route) {
    return (
      <Link
        aria-current="page"
        href={route}
        className={`${navLinkClasses} text-primary ${classes}`}
      >
        {title}
      </Link>
    );
  }

  return (
    <Link
      href={route}
      className={`${navLinkClasses} text-secondary ${classes}`}
    >
      {title}
    </Link>
  );
};

export default NavLink;
