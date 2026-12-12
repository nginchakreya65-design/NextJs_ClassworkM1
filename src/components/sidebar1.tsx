import { Package, Settings, Store, Users } from "lucide-react";
import { cn } from "cn";

import { Separator } from "@/components/ui/separator";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import type { ProductResponseType } from "@/lib/products/products-type";
import Link from "next/link";

type SidebarData = {
  logo: {
    title: string;
    description: string;
  };
};
const sidebarData: SidebarData = {
  logo: {
    title: "Shadcnblocks",
    description: "Build your app",
  },
};

const SidebarLogo = ({ logo }: { logo: SidebarData["logo"] }) => {
  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <SidebarMenuButton size="lg">
          <div className="flex aspect-square size-8 items-center justify-center rounded-sm bg-primary">
            <Store className="size-4 text-primary-foreground" />
          </div>
          <div className="flex flex-col gap-0.5 leading-none">
            <span className="font-medium">{logo.title}</span>
            <span className="text-xs text-muted-foreground">
              {logo.description}
            </span>
          </div>
        </SidebarMenuButton>
      </SidebarMenuItem>
    </SidebarMenu>
  );
};



const AppSidebar = ({
  products = [],
  currentProductId,
  ...props
}: React.ComponentProps<typeof Sidebar> & {
  products?: ProductResponseType[];
  currentProductId: string;
}) => {
  return (
    <Sidebar {...props}>
      <SidebarHeader>
        <SidebarLogo logo={sidebarData.logo} />
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Products</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {products.map((product) => (
                <SidebarMenuItem key={product.id}>
                  <SidebarMenuButton
                    isActive={String(product.id) === currentProductId}
                    render={<Link href={`/product/${product.id}`} />}
                  >
                    {product.title}
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  );
};

const dashboardItems = [
  { href: "/Dashboard/user", label: "User", icon: Users },
  { href: "/Dashboard/product", label: "Product", icon: Package },
  { href: "/Dashboard/setting", label: "Setting", icon: Settings },
];

const DashboardSidebar = ({ pathname }: { pathname: string }) => {
  return (
    <Sidebar>
      <SidebarHeader>
        <SidebarLogo
          logo={{ title: "Dashboard", description: "Manage your store" }}
        />
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Manage</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {dashboardItems.map(({ href, label, icon: Icon }) => (
                <SidebarMenuItem key={href}>
                  <SidebarMenuButton
                    isActive={pathname === href}
                    render={<Link href={href} />}
                  >
                    <Icon />
                    <span>{label}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  );
};

type Sidebar1Props = {
  className?: string;
  products: ProductResponseType[];
  currentProductId: string;
  children: React.ReactNode;
};

const Sidebar1 = ({
  className,
  products,
  currentProductId,
  children,
}: Sidebar1Props) => {
  return (
    <SidebarProvider className={cn(className)}>
      <AppSidebar products={products} currentProductId={currentProductId} />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4">
          <SidebarTrigger className="-ml-1" />
          <Separator
            orientation="vertical"
            className="mr-2 data-[orientation=vertical]:h-4"
          />
          <h1 className="font-medium">Product details</h1>
        </header>
        <div className="min-w-0 flex-1">
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
};

export { DashboardSidebar, Sidebar1 };
