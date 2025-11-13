import { Link } from "react-router";

export const handle = {
    breadcrumb: "ホーム",
};

export default function HomePage() {
    return (
        <main className="p-4">
            <h1 className="text-3xl font-bold underline">
                Welcome to the Admin Dashboard!
            </h1>
        </main>
    );
}
