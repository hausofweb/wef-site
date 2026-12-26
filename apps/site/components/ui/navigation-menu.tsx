import { cva } from "class-variance-authority";
import { cn } from "cn";
import { NavigationMenu as NavigationMenuPrimitive } from "radix-ui";
import * as React from "react";

// No viewport: content renders under its own item, so it can sit inline in the mobile menu.
function NavigationMenu({
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Root>) {
  return (
    <NavigationMenuPrimitive.Root
      data-slot="navigation-menu"
      className={cn(
        "group/navigation-menu relative flex max-w-max flex-1 items-center justify-center",
        className
      )}
      {...props}
    />
  );
}

function NavigationMenuList({
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.List>) {
  return (
    <NavigationMenuPrimitive.List
      data-slot="navigation-menu-list"
      className={cn(
        "group flex flex-1 list-none items-center justify-center gap-0",
        className
      )}
      {...props}
    />
  );
}

function NavigationMenuItem({
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Item>) {
  return (
    <NavigationMenuPrimitive.Item
      data-slot="navigation-menu-item"
      className={cn("relative", className)}
      {...props}
    />
  );
}

const navigationMenuTriggerStyle = cva(
  "group/navigation-menu-trigger text-secondary hover:text-primary focus-visible:ring-ring/25 inline-flex w-max items-center rounded-md px-4 py-2 font-medium whitespace-nowrap transition-colors outline-none focus-visible:ring-4 disabled:pointer-events-none disabled:opacity-50"
);

function NavigationMenuTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Trigger>) {
  return (
    <NavigationMenuPrimitive.Trigger
      data-slot="navigation-menu-trigger"
      className={cn(navigationMenuTriggerStyle(), "group", className)}
      {...props}
    >
      {children}{" "}
      <i
        className="bi bi-chevron-down ml-1.5 text-xs transition-transform group-data-open/navigation-menu-trigger:rotate-180"
        aria-hidden="true"
      />
    </NavigationMenuPrimitive.Trigger>
  );
}

function NavigationMenuContent({
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Content>) {
  return (
    <NavigationMenuPrimitive.Content
      data-slot="navigation-menu-content"
      className={cn(
        "lg:bg-popover lg:text-popover-foreground lg:data-open:animate-in lg:data-open:fade-in-0 lg:data-open:zoom-in-95 lg:data-closed:animate-out lg:data-closed:fade-out-0 lg:data-closed:zoom-out-95 min-w-48 py-1 pl-4 lg:absolute lg:top-full lg:left-0 lg:z-10 lg:mt-1 lg:rounded-lg lg:py-2 lg:pl-0 lg:shadow-lg lg:ring-1 lg:ring-black/5 lg:duration-150",
        className
      )}
      {...props}
    />
  );
}

function NavigationMenuLink({
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Link>) {
  return (
    <NavigationMenuPrimitive.Link
      data-slot="navigation-menu-link"
      className={cn(
        "text-secondary hover:text-primary focus-visible:ring-ring/25 data-active:text-primary block rounded-md px-4 py-2 font-medium transition-colors outline-none focus-visible:ring-4",
        className
      )}
      {...props}
    />
  );
}

export {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuContent,
  NavigationMenuTrigger,
  NavigationMenuLink,
  navigationMenuTriggerStyle,
};
