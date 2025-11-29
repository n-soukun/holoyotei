import { Input } from "@/components/ui/input";

interface SearchFormProps {
    onSearch: (e: React.FormEvent<HTMLFormElement>) => void;
}

export function SearchForm({ onSearch }: SearchFormProps) {
    return (
        <form onSubmit={onSearch} action="https://www.google.com/search" method="get" className="w-full">
            <div className=" rounded-full bg-card">
                <Input
                    type="text"
                    name="q"
                    placeholder="検索またはURLを入力"
                    className="w-full px-6 h-12 text-base shadow rounded-full"
                    autoComplete="off"
                    autoFocus
                />
            </div>
        </form>
    );
}
