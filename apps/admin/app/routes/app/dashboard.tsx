import { Outlet, redirect, useMatches } from "react-router";
import type { Route } from "./+types/dashboard";

import { sessionStorage } from "~/services/sessions.server";
import { AppSidebar } from "~/components/app-sidebar";
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from "~/components/ui/breadcrumb";
import { Separator } from "~/components/ui/separator";
import {
    SidebarInset,
    SidebarProvider,
    SidebarTrigger,
} from "~/components/ui/sidebar";
import { findUserById } from "~/services/user.server";
import { Fragment } from "react/jsx-runtime";

export async function loader({ request }: Route.LoaderArgs) {
    const cookie = request.headers.get("Cookie");
    const session = await sessionStorage.getSession(cookie);

    if (!session.has("user")) {
        throw redirect("/login");
    }

    const sessionUser = session.get("user");
    if (!sessionUser || !sessionUser.id) {
        throw redirect("/login");
    }
    const dbUser = await findUserById(sessionUser.id);
    if (!dbUser) {
        throw redirect("/login");
    }

    return { user: dbUser };
}

export default function Page({ loaderData }: Route.ComponentProps) {
    const matches = useMatches();

    const history = matches.filter(
        (match) =>
            match.handle &&
            typeof match.handle === "object" &&
            "breadcrumb" in match.handle
    ) as unknown as Array<
        {
            handle: { breadcrumb: string };
        } & (typeof matches)[number]
    >;

    return (
        <SidebarProvider>
            <AppSidebar
                user={{
                    name: loaderData.user.name ?? "Unknown",
                    email: loaderData.user.email,
                    avatar: loaderData.user.icon ?? "/avatars/default.png",
                }}
            />
            <SidebarInset>
                <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
                    <div className="flex items-center gap-2 px-4">
                        <SidebarTrigger className="-ml-1" />
                        <Separator
                            orientation="vertical"
                            className="mr-2 data-[orientation=vertical]:h-4"
                        />
                        <Breadcrumb>
                            <BreadcrumbList>
                                {history.map((match, index, array) => {
                                    const isLast = index === array.length - 1;
                                    return (
                                        <Fragment key={match.id}>
                                            <BreadcrumbItem>
                                                {isLast ? (
                                                    <BreadcrumbPage>
                                                        {
                                                            match.handle!
                                                                .breadcrumb
                                                        }
                                                    </BreadcrumbPage>
                                                ) : (
                                                    <BreadcrumbLink
                                                        href={match.pathname}
                                                    >
                                                        {
                                                            match.handle!
                                                                .breadcrumb
                                                        }
                                                    </BreadcrumbLink>
                                                )}
                                            </BreadcrumbItem>
                                            {!isLast && (
                                                <BreadcrumbSeparator>
                                                    /
                                                </BreadcrumbSeparator>
                                            )}
                                        </Fragment>
                                    );
                                })}
                            </BreadcrumbList>
                        </Breadcrumb>
                    </div>
                </header>
                <Outlet />
            </SidebarInset>
        </SidebarProvider>
    );
}
