import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
    return [{ title: "holoyotei Admin" }];
}

export default function Home() {
    return (
        <main>
            <h1 className="text-3xl font-bold underline">Hello, Admin!</h1>
        </main>
    );
}
